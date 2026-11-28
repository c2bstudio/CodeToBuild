/**
 * C2B Studio (Code2Build) — $0/Month Automated Lead & Audit Engine
 *
 * Attach this script directly to your Google Sheet:
 *   Extensions -> Apps Script -> Paste this file -> Save -> Deploy -> Web app
 *
 * Features:
 *  1. Auto-creates the "Leads" tab & header row if missing
 *  2. Logs every website lead from /api/lead-webhook with UTM & Lead Score
 *  3. Sends instant (< 1 min) personalized HTML auto-replies from your Gmail
 *  4. Runs automated 5-Point Google PageSpeed Audits & emails the report
 *  5. Optional Telegram instant alerts
 *  6. 48-hour follow-up drip via send48HourFollowUps() time trigger
 */

const SHEET_NAME = 'Leads';
const STUDIO_NAME = 'C2B Studio (Code2Build)';
const STUDIO_URL = 'https://c2b-studio.vercel.app';

// Optional: Add Telegram Bot Token & Chat ID for instant phone alerts (leave blank to skip)
const TELEGRAM_BOT_TOKEN = '';
const TELEGRAM_CHAT_ID = '';

// Optional: Shared secret matching N8N_WEBHOOK_SECRET in Vercel (leave blank if unused)
const WEBHOOK_SECRET = '';

const HEADERS = [
  'createdAt',
  'name',
  'email',
  'phone',
  'service',
  'timeline',
  'scheduledSlot',
  'websiteUrl',
  'leadScore',
  'source',
  'utmSource',
  'utmCampaign',
  'status',
  'message',
];

function getOrCreateLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/**
 * Run once manually from the Apps Script editor to initialize the "Leads" tab.
 */
function setupSheet() {
  getOrCreateLeadsSheet();
}

/**
 * Webhook endpoint called by Vercel's /api/lead-webhook
 */
function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(raw);

    if (WEBHOOK_SECRET && body.secret !== WEBHOOK_SECRET) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Unauthorized' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const email = String(body.email || '').trim().toLowerCase();
    if (!email) {
      return ContentService.createTextOutput(
        JSON.stringify({ ok: false, error: 'Missing email' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    const name = String(body.name || 'there').trim();
    const phone = String(body.phone || 'Not provided');
    const service = String(body.service || 'General Inquiry');
    const timeline = String(body.timeline || 'Flexible');
    const scheduledSlot = String(body.scheduledSlot || '');
    const websiteUrl = String(body.websiteUrl || '');
    const leadScore = String(body.leadScore || 'Warm');
    const source = String(body.source || 'Website');
    const utm = body.attribution || {};
    const utmSource = String(utm.utm_source || 'direct');
    const utmCampaign = String(utm.utm_campaign || 'none');
    const status = scheduledSlot ? 'Call Booked' : 'New';
    const createdAt = String(body.timestamp || new Date().toISOString());
    const message = String(body.message || '');

    // 1. Append lead to Google Sheets CRM
    const sheet = getOrCreateLeadsSheet();
    sheet.appendRow([
      createdAt,
      name,
      email,
      phone,
      service,
      timeline,
      scheduledSlot,
      websiteUrl,
      leadScore,
      source,
      utmSource,
      utmCampaign,
      status,
      message,
    ]);

    // 2. Send instant client auto-reply or automated PageSpeed audit
    if (websiteUrl) {
      runAndEmailSiteAudit(email, name, websiteUrl);
    } else {
      sendInstantAutoReply(email, name, service, timeline, scheduledSlot);
    }

    // 3. Optional Telegram instant alert
    sendTelegramAlert({
      leadScore,
      name,
      email,
      phone,
      service,
      timeline,
      scheduledSlot,
      websiteUrl,
      source,
      utmSource,
      utmCampaign,
      message,
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, status: 'processed' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function sendInstantAutoReply(email, name, service, timeline, scheduledSlot) {
  let subject = `We received your inquiry — ${STUDIO_NAME}`;
  let htmlBody = '';

  if (scheduledSlot) {
    subject = `Confirmed: Strategy Call on ${scheduledSlot} — ${STUDIO_NAME}`;
    htmlBody = `
      <div style="font-family:sans-serif;max-width:580px;color:#18181b;line-height:1.6;">
        <p>Hi ${name},</p>
        <p>Thanks for scheduling a <strong>30-minute Google Meet strategy call</strong> for <strong>${scheduledSlot}</strong> regarding <strong>${service}</strong>.</p>
        <p>We will send your calendar invite &amp; meeting link shortly. Feel free to reply with any links or context ahead of our call.</p>
        <p>Best regards,<br/><strong>${STUDIO_NAME}</strong><br/><a href="${STUDIO_URL}">${STUDIO_URL}</a></p>
      </div>`;
  } else {
    htmlBody = `
      <div style="font-family:sans-serif;max-width:580px;color:#18181b;line-height:1.6;">
        <p>Hi ${name},</p>
        <p>Thank you for reaching out to <strong>${STUDIO_NAME}</strong> regarding <strong>${service}</strong> (${timeline}).</p>
        <p>An engineering lead is reviewing your details and will reply shortly. If you'd like to fast-track, you can book a 30-minute call directly at <a href="${STUDIO_URL}">${STUDIO_URL}</a>.</p>
        <p>Best regards,<br/><strong>${STUDIO_NAME}</strong></p>
      </div>`;
  }

  MailApp.sendEmail({
    to: email,
    subject: subject,
    htmlBody: htmlBody,
  });
}

function runAndEmailSiteAudit(email, name, websiteUrl) {
  let targetUrl = websiteUrl.trim();
  if (!/^https?:\/\//i.test(targetUrl)) {
    targetUrl = 'https://' + targetUrl;
  }

  try {
    const apiUrl =
      'https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=' +
      encodeURIComponent(targetUrl) +
      '&strategy=mobile&category=performance&category=seo&category=accessibility';

    const res = UrlFetchApp.fetch(apiUrl, { muteHttpExceptions: true });
    const psi = JSON.parse(res.getContentText());
    const cats = (psi.lighthouseResult && psi.lighthouseResult.categories) || {};
    const audits = (psi.lighthouseResult && psi.lighthouseResult.audits) || {};

    const perf = Math.round(((cats.performance && cats.performance.score) || 0) * 100);
    const seo = Math.round(((cats.seo && cats.seo.score) || 0) * 100);
    const a11y = Math.round(((cats.accessibility && cats.accessibility.score) || 0) * 100);

    const lcp = (audits['largest-contentful-paint'] && audits['largest-contentful-paint'].displayValue) || 'N/A';
    const fcp = (audits['first-contentful-paint'] && audits['first-contentful-paint'].displayValue) || 'N/A';
    const cls = (audits['cumulative-layout-shift'] && audits['cumulative-layout-shift'].displayValue) || 'N/A';
    const tbt = (audits['total-blocking-time'] && audits['total-blocking-time'].displayValue) || 'N/A';

    const opportunities = Object.keys(audits)
      .map(function (k) { return audits[k]; })
      .filter(function (a) { return a && a.details && a.details.type === 'opportunity' && (a.score === null || a.score < 0.9); })
      .sort(function (a, b) { return ((b.details && b.details.overallSavingsMs) || 0) - ((a.details && a.details.overallSavingsMs) || 0); })
      .slice(0, 3)
      .map(function (a) {
        return '<li><strong>' + a.title + '</strong> (' + Math.round((a.details && a.details.overallSavingsMs) || 0) + ' ms potential savings)</li>';
      })
      .join('');

    const htmlReport = `
      <div style="font-family:sans-serif;max-width:600px;color:#18181b;line-height:1.55;">
        <h2 style="color:#FA4501;margin-bottom:4px;">Your 5-Point Site &amp; Speed Audit</h2>
        <p style="margin-top:0;color:#52525b;">Prepared for ${name} · Site audited: <strong>${targetUrl}</strong></p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;">
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>Mobile Performance</strong></td><td style="padding:8px;border:1px solid #e4e4e7;"><strong>${perf}/100</strong></td></tr>
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>SEO Score</strong></td><td style="padding:8px;border:1px solid #e4e4e7;">${seo}/100</td></tr>
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>Accessibility</strong></td><td style="padding:8px;border:1px solid #e4e4e7;">${a11y}/100</td></tr>
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>Core Web Vitals (LCP / FCP / TBT / CLS)</strong></td><td style="padding:8px;border:1px solid #e4e4e7;">${lcp} · ${fcp} · ${tbt} · ${cls}</td></tr>
        </table>
        <h3 style="margin-bottom:6px;">Top Optimization Opportunities</h3>
        <ul>${opportunities || '<li>No major render-blocking opportunities detected.</li>'}</ul>
        <p style="margin-top:18px;">Want <strong>${STUDIO_NAME}</strong> to engineer these fixes to 95+ Core Web Vitals? Reply to this email or book a 30-min call at <a href="${STUDIO_URL}/contact">${STUDIO_URL}/contact</a>.</p>
      </div>`;

    MailApp.sendEmail({
      to: email,
      subject: `Your 5-Point Speed & SEO Audit for ${targetUrl} (${perf}/100)`,
      htmlBody: htmlReport,
    });
  } catch (_err) {
    // Fallback confirmation if PageSpeed times out on a slow target site
    sendInstantAutoReply(email, name, 'Free 5-Point Site & Speed Audit (' + targetUrl + ')', '24h Turnaround', '');
  }
}

function sendTelegramAlert(lead) {
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;

  const lines = [
    (lead.leadScore === 'Hot' ? '🔥 HOT LEAD' : '📩 NEW LEAD') + ' — C2B Studio',
    'Name: ' + lead.name,
    'Email: ' + lead.email,
    'Phone: ' + lead.phone,
    'Service: ' + lead.service,
    'Timeline: ' + lead.timeline,
    lead.scheduledSlot ? 'Call Slot: ' + lead.scheduledSlot : null,
    lead.websiteUrl ? 'Audit URL: ' + lead.websiteUrl : null,
    'Source: ' + lead.source,
    'UTM: ' + lead.utmSource + ' / ' + lead.utmCampaign,
    lead.message ? 'Message: ' + lead.message : null,
  ].filter(Boolean).join('\n');

  UrlFetchApp.fetch('https://api.telegram.org/bot' + TELEGRAM_BOT_TOKEN + '/sendMessage', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text: lines,
    }),
    muteHttpExceptions: true,
  });
}

/**
 * Time-driven trigger function (set to run every 6 hours in Apps Script Triggers).
 * Sends a polite 48-hour follow-up to leads still marked "New".
 */
function send48HourFollowUps() {
  const sheet = getOrCreateLeadsSheet();
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return;

  const now = Date.now();
  const fortyEightHoursMs = 48 * 60 * 60 * 1000;
  const statusColIndex = HEADERS.indexOf('status') + 1;

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const createdAt = new Date(row[0]).getTime();
    const name = row[1] || 'there';
    const email = row[2];
    const service = row[4] || 'your project';
    const status = row[12];

    if (status === 'New' && email && createdAt > 0 && now - createdAt >= fortyEightHoursMs) {
      MailApp.sendEmail({
        to: email,
        subject: `Quick follow-up on your ${service} — ${STUDIO_NAME}`,
        htmlBody: `
          <div style="font-family:sans-serif;max-width:580px;color:#18181b;line-height:1.6;">
            <p>Hi ${name},</p>
            <p>Just checking in on your recent inquiry regarding <strong>${service}</strong>.</p>
            <p>If you'd like to discuss architecture options, timeline, or review recent builds, you can pick a 30-min Google Meet slot anytime at <a href="${STUDIO_URL}">${STUDIO_URL}</a> or simply reply to this email.</p>
            <p>Best regards,<br/><strong>${STUDIO_NAME}</strong></p>
          </div>`,
      });

      sheet.getRange(i + 1, statusColIndex).setValue('Followed Up');
    }
  }
}
