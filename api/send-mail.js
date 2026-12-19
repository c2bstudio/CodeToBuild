/**
 * Vercel Serverless Function: /api/send-mail
 *
 * A mail relay for the studio's Google Apps Script, so every email the studio sends goes out
 * from hello@c2bstudio.in through Hostinger SMTP instead of Gmail: new-lead alerts, 48-hour
 * follow-ups and site audits. (Visitor replies to bookings and forms are sent by
 * /api/lead-webhook itself.)
 *
 * Only callers with the shared secret (N8N_WEBHOOK_SECRET, the same one the Apps Script
 * already holds) can use it, the sender is always the studio mailbox, and each call sends
 * one email to one address.
 */
import { timingSafeEqual } from 'node:crypto';
import { smtpConfigured, sendStudioMail } from './_lib/mail.js';

const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 200;
let sent = [];

function secretOk(given) {
  const expected = process.env.N8N_WEBHOOK_SECRET || '';
  if (!expected || typeof given !== 'string') return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const str = (v, max) => (typeof v === 'string' ? v.slice(0, max) : '');
const oneLine = (v, max) => str(v, max).replace(/[\r\n]+/g, ' ').trim();

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  try {
    if (typeof body === 'string') body = JSON.parse(body);
  } catch {
    return res.status(400).json({ ok: false, error: 'Invalid JSON' });
  }
  body = body || {};

  if (!secretOk(req.headers['x-c2b-secret'] || body.secret)) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }
  if (!smtpConfigured()) {
    return res.status(503).json({ ok: false, error: 'SMTP is not configured' });
  }

  const to = oneLine(body.to, 254).toLowerCase();
  const replyTo = oneLine(body.replyTo, 254);
  const subject = oneLine(body.subject, 300);
  const text = str(body.text, 50000);
  const html = str(body.html, 100000);
  const fromName = oneLine(body.fromName, 80);
  if (!EMAIL_RE.test(to) || !subject || (!text && !html) || (replyTo && !EMAIL_RE.test(replyTo))) {
    return res.status(400).json({ ok: false, error: 'Invalid email fields' });
  }

  // A cap per warm instance, so a leaked secret can't turn this into a bulk sender
  const now = Date.now();
  sent = sent.filter((t) => now - t < WINDOW_MS);
  if (sent.length >= MAX_PER_WINDOW) {
    return res.status(429).json({ ok: false, error: 'Too many emails' });
  }
  sent.push(now);

  try {
    await sendStudioMail({ to, subject, text, html, replyTo: replyTo || undefined, fromName: fromName || undefined });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('send-mail failed', err);
    return res.status(502).json({ ok: false, error: 'Send failed' });
  }
}
