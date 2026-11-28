/**
 * Vercel Serverless Function: /api/lead-webhook
 *
 * Securely validates and forwards website leads from C2B Studio
 * to your private n8n Webhook without exposing n8n URLs or secrets in client JS.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const n8nWebhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!n8nWebhookUrl) {
    // Gracefully acknowledge when n8n is not yet connected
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

    const upstream = await fetch(n8nWebhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(enrichedPayload),
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: 'Upstream n8n webhook error', status: upstream.status });
    }

    return res.status(200).json({ ok: true, forwarded: true });
  } catch (err) {
    return res.status(500).json({ error: 'Failed to forward lead', details: err.message });
  }
}
