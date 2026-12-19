/**
 * Vercel Serverless Function: /api/lead-webhook
 *
 * - GET: Fetches anonymous booked ISO timestamps from Google Apps Script
 *        so ScheduleMeetingModal disables already-booked slots in real time.
 * - POST: Validates and forwards website leads/bookings to N8N_WEBHOOK_URL
 *         (Google Apps Script or n8n) and relays status + meetLink back.
 *
 * Abuse protection (the upstream sends emails & calendar invites, so this matters):
 *  - Origin allow-list (same site + VITE_SITE_URL / ALLOWED_ORIGINS)
 *  - Honeypot field `company_website` (bots fill it, humans never see it)
 *  - Per-IP and per-email rate limits (best-effort, per warm instance)
 *  - Strict field allow-list, type checks and length caps
 *  - Upstream failures are reported as failures (no silent "success")
 *
 * Visitor replies: when SMTP_HOST, SMTP_USER and SMTP_PASS are set (Hostinger:
 * smtp.hostinger.com, port 465, hello@c2bstudio.in), the Apps Script hands back the reply it
 * built and this function sends it through the studio's own mail server, after answering the
 * visitor. Gmail's sending limits then no longer decide whether visitors get their reply.
 * Without those variables, the Apps Script sends the reply from Gmail as before.
 */

const MAX_BODY_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_IP = 5;
const MAX_PER_EMAIL = 3;
const MAX_NOTIFY_PER_IP = 10;

// Best-effort in-memory limiter. Survives only while the function instance is warm;
// for stronger guarantees back this with Vercel KV / Upstash Redis.
const hits = new Map();

function rateLimited(key, max) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
    }
  }
  return false;
}

function allowedOrigins(req) {
  const list = new Set();
  const host = req.headers['x-forwarded-host'] || req.headers.host;
  if (host) {
    list.add(`https://${host}`);
    list.add(`http://${host}`);
  }
  for (const value of [process.env.VITE_SITE_URL, ...(process.env.ALLOWED_ORIGINS || '').split(',')]) {
    if (value && value.trim()) list.add(value.trim().replace(/\/$/, ''));
  }
  return list;
}

function originOk(req) {
  const origin = req.headers.origin;
  // Browsers always send Origin on cross-site POSTs; a missing Origin means same-origin
  // navigation or a non-browser client, which the secret upstream still protects.
  if (!origin) return true;
  return allowedOrigins(req).has(origin.replace(/\/$/, ''));
}

const str = (value, max) =>
  typeof value === 'string' ? value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim().slice(0, max) : '';
const text = (value, max) =>
  typeof value === 'string' ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '';

import nodemailer from 'nodemailer';
import { waitUntil } from '@vercel/functions';

const smtpConfigured = () => Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

let transporter = null;
function smtpTransport() {
  if (!transporter) {
    const port = Number(process.env.SMTP_PORT) || 465;
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });
  }
  return transporter;
}

// Sends the visitor's reply through SMTP. The address is the one this function validated,
// never one from the upstream answer.
async function sendReplyBySmtp(to, reply) {
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  await smtpTransport().sendMail({
    from: { name: process.env.SMTP_FROM_NAME || 'C2B Studio', address: from },
    to,
    replyTo: from,
    subject: reply.subject,
    text: reply.text,
    html: reply.html,
  });
}

// Asks the Apps Script to send the emails it held for a lead (the studio alert, and the
// visitor's reply unless smtpSent says it already went out)
async function forwardNotify(webhookUrl, notifyId, smtpSent) {
  const secret = process.env.N8N_WEBHOOK_SECRET;
  const headers = { 'Content-Type': 'application/json' };
  if (secret) headers['x-c2b-secret'] = secret;
  const upstream = await fetch(webhookUrl, {
    method: 'POST',
    headers,
    redirect: 'follow',
    body: JSON.stringify({
      action: 'notify',
      notifyId,
      ...(smtpSent ? { smtpSent: true } : {}),
      ...(secret ? { secret } : {}),
    }),
    signal: AbortSignal.timeout(25000),
  });
  const data = await upstream.json().catch(() => null);
  return upstream.ok && data && data.ok !== false;
}

const validReply = (r) =>
  r &&
  typeof r.subject === 'string' && r.subject.length > 0 && r.subject.length <= 300 &&
  typeof r.html === 'string' && r.html.length <= 20000 &&
  typeof r.text === 'string' && r.text.length <= 20000;

async function replyThenNotify(webhookUrl, to, notifyId, reply) {
  let smtpSent = false;
  try {
    await sendReplyBySmtp(to, reply);
    smtpSent = true;
  } catch (err) {
    console.error('lead-webhook SMTP reply failed; the Apps Script will send it from Gmail', err);
  }
  try {
    if (!(await forwardNotify(webhookUrl, notifyId, smtpSent))) {
      console.error('lead-webhook notify after SMTP was not accepted');
    }
  } catch (err) {
    console.error('lead-webhook notify after SMTP failed', err);
  }
}

const NOTIFY_ID_RE = /^[0-9a-f-]{36}$/i;
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;

function sanitizeLead(payload) {
  const attribution = payload.attribution && typeof payload.attribution === 'object' ? payload.attribution : {};
  return {
    name: str(payload.name, 80),
    email: str(payload.email, 254).toLowerCase(),
    phone: str(payload.phone, 40),
    service: str(payload.service, 100),
    budget: str(payload.budget, 60),
    timeline: str(payload.timeline, 60),
    scheduledSlot: str(payload.scheduledSlot, 160),
    scheduledStartIso: str(payload.scheduledStartIso, 40),
    websiteUrl: str(payload.websiteUrl, 300),
    leadScore: ['Hot', 'Warm', 'Nurture'].includes(payload.leadScore) ? payload.leadScore : 'Warm',
    source: str(payload.source, 60),
    message: text(payload.message, 3000),
    deferEmails: payload.deferEmails === true,
    attribution: {
      utm_source: str(attribution.utm_source, 60),
      utm_medium: str(attribution.utm_medium, 60),
      utm_campaign: str(attribution.utm_campaign, 60),
      utm_term: str(attribution.utm_term, 60),
      referrer: str(attribution.referrer, 300),
      landingPage: str(attribution.landingPage, 300),
    },
  };
}

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd) return fwd.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

export default async function handler(req, res) {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'GET') {
    if (!webhookUrl) {
      return res.status(200).json({ ok: true, bookedSlots: [] });
    }

    try {
      const separator = webhookUrl.includes('?') ? '&' : '?';
      const upstream = await fetch(`${webhookUrl}${separator}action=availability`, {
        method: 'GET',
        redirect: 'follow',
        signal: AbortSignal.timeout(8000),
      });
      const data = await upstream.json().catch(() => ({}));
      const bookedSlots = Array.isArray(data.bookedSlots)
        ? data.bookedSlots.filter((s) => typeof s === 'string' && !Number.isNaN(Date.parse(s))).slice(0, 500)
        : [];
      return res.status(200).json({ ok: true, bookedSlots });
    } catch {
      return res.status(200).json({ ok: true, bookedSlots: [] });
    }
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  if (!originOk(req)) {
    return res.status(403).json({ ok: false, error: 'Forbidden' });
  }

  let payload;
  try {
    const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {});
    if (raw.length > MAX_BODY_BYTES) {
      return res.status(413).json({ ok: false, error: 'Payload too large' });
    }
    payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid JSON' });
  }

  // Honeypot: pretend success so bots learn nothing, but forward nothing.
  if (payload.company_website) {
    return res.status(200).json({ ok: true });
  }

  // Second step of a booking: ask the Apps Script to send the emails it held back so the
  // visitor could see the confirmation sooner. Only a valid id from a real booking does anything.
  if (payload.action === 'notify') {
    const notifyId = str(payload.notifyId, 40);
    if (!NOTIFY_ID_RE.test(notifyId)) {
      return res.status(400).json({ ok: false, error: 'Invalid notifyId' });
    }
    // Its own limit, so guessing ids can't keep the Apps Script busy, and a real notify
    // never counts against the visitor's booking limit
    if (rateLimited(`notify:${clientIp(req)}`, MAX_NOTIFY_PER_IP)) {
      return res.status(429).json({ ok: false, error: 'Too many requests' });
    }
    if (!webhookUrl) return res.status(200).json({ ok: true, forwarded: false });
    try {
      const ok = await forwardNotify(webhookUrl, notifyId, false);
      return res.status(ok ? 200 : 502).json({ ok });
    } catch (err) {
      console.error('lead-webhook notify failed', err);
      return res.status(500).json({ ok: false });
    }
  }

  const lead = sanitizeLead(payload);
  if (!EMAIL_RE.test(lead.email)) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
  }
  if (lead.scheduledStartIso && Number.isNaN(Date.parse(lead.scheduledStartIso))) {
    return res.status(400).json({ ok: false, error: 'Invalid time slot.' });
  }

  if (rateLimited(`ip:${clientIp(req)}`, MAX_PER_IP) || rateLimited(`email:${lead.email}`, MAX_PER_EMAIL)) {
    res.setHeader('Retry-After', String(Math.ceil(WINDOW_MS / 1000)));
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error: 'Too many submissions. Please try again in a few minutes or email us directly.',
    });
  }

  if (!webhookUrl) {
    // Nothing to forward to (e.g. local dev). Email delivery via Web3Forms still happens client-side.
    return res.status(200).json({ ok: true, forwarded: false });
  }

  try {
    const secret = process.env.N8N_WEBHOOK_SECRET;
    const enrichedPayload = {
      ...lead,
      ...(smtpConfigured() ? { replyBySmtp: true } : {}),
      ...(secret ? { secret } : {}),
      receivedAt: new Date().toISOString(),
      userAgent: str(req.headers['user-agent'] || '', 300),
      origin: str(req.headers.origin || '', 200),
    };

    const headers = { 'Content-Type': 'application/json' };
    if (secret) headers['x-c2b-secret'] = secret;

    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      redirect: 'follow',
      body: JSON.stringify(enrichedPayload),
      signal: AbortSignal.timeout(25000),
    });

    const upstreamData = await upstream.json().catch(() => null);

    if (!upstream.ok || !upstreamData) {
      console.error('lead-webhook upstream error', upstream.status);
      return res.status(502).json({ ok: false, error: 'Upstream webhook error' });
    }

    // Apps Script always answers HTTP 200, so trust the body's ok flag.
    if (upstreamData.ok === false) {
      const status = upstreamData.code === 'SLOT_TAKEN' ? 409 : upstreamData.code === 'INVALID_SLOT' ? 400 : 502;
      return res.status(status).json({
        ok: false,
        code: upstreamData.code || 'UPSTREAM_REJECTED',
        message: typeof upstreamData.message === 'string' ? upstreamData.message : undefined,
      });
    }

    const notifyId =
      typeof upstreamData.notifyId === 'string' && NOTIFY_ID_RE.test(upstreamData.notifyId) ? upstreamData.notifyId : '';
    const meetLink = typeof upstreamData.meetLink === 'string' ? upstreamData.meetLink : '';

    // The Apps Script handed back the visitor's reply: send it from here after answering, so
    // the visitor never waits for it. The browser gets no notifyId, so the emails can't be
    // asked for twice.
    if (notifyId && validReply(upstreamData.reply)) {
      waitUntil(replyThenNotify(webhookUrl, lead.email, notifyId, upstreamData.reply));
      return res.status(200).json({ ok: true, forwarded: true, meetLink });
    }

    return res.status(200).json({
      ok: true,
      forwarded: true,
      meetLink,
      ...(notifyId ? { notifyId } : {}),
    });
  } catch (err) {
    console.error('lead-webhook failed', err);
    return res.status(500).json({ ok: false, error: 'Failed to forward lead' });
  }
}
