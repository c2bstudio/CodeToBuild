/**
 * Vercel Serverless Function: /api/lead-webhook
 *
 * - GET: Fetches anonymous booked ISO timestamps from Google Apps Script
 *        so ScheduleMeetingModal disables already-booked slots in real time.
 * - POST: Validates and forwards website leads/bookings to N8N_WEBHOOK_URL
 *         (Google Apps Script or n8n) and relays status + meetLink back.
 */
export default async function handler(req, res) {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (req.method === 'GET') {
    res.setHeader('Cache-Control', 'no-store');
    if (!webhookUrl) {
      return res.status(200).json({ ok: true, bookedSlots: [] });
    }

    try {
      const separator = webhookUrl.includes('?') ? '&' : '?';
      const upstream = await fetch(`${webhookUrl}${separator}action=availability`, {
        method: 'GET',
        redirect: 'follow',
      });
      const data = await upstream.json().catch(() => ({ ok: true, bookedSlots: [] }));
      return res.status(200).json({
        ok: true,
        bookedSlots: Array.isArray(data.bookedSlots) ? data.bookedSlots : [],
      });
    } catch {
      return res.status(200).json({ ok: true, bookedSlots: [] });
    }
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!webhookUrl) {
    return res.status(200).json({ ok: true, forwarded: false, reason: 'N8N_WEBHOOK_URL not configured' });
  }

  try {
    const payload = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};

    if (!payload.email || typeof payload.email !== 'string') {
      return res.status(400).json({ error: 'Valid email is required' });
    }

    const enrichedPayload = {
      ...payload,
      ...(process.env.N8N_WEBHOOK_SECRET ? { secret: process.env.N8N_WEBHOOK_SECRET } : {}),
      receivedAt: new Date().toISOString(),
      userAgent: req.headers['user-agent'] || '',
      origin: req.headers.origin || '',
    };

    const headers = { 'Content-Type': 'application/json' };
    if (process.env.N8N_WEBHOOK_SECRET) {
      headers['x-c2b-secret'] = process.env.N8N_WEBHOOK_SECRET;
    }

    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      redirect: 'follow',
      body: JSON.stringify(enrichedPayload),
    });

    const upstreamData = await upstream.json().catch(() => ({ ok: upstream.ok }));

    if (!upstream.ok) {
      return res.status(502).json({ error: 'Upstream webhook error', status: upstream.status });
    }

    return res.status(200).json({
      forwarded: true,
      ...upstreamData,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to forward lead', details: err.message });
  }
}
