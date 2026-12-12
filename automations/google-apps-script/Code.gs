/**
 * C2B Studio (Code2Build) — $0/Month Automated Lead, Calendar & Audit Engine
 *
 * Setup in Google Apps Script (Extensions -> Apps Script):
 *  1. Paste this file into Code.gs and Save
 *  2. In left sidebar -> Services (+) -> Add "Google Calendar API" (for real Meet links)
 *  3. Run setupSheet() once
 *  4. Deploy -> New deployment -> Web app (Execute as: Me, Who has access: Anyone)
 *  5. (C2B CRM sync) Project Settings -> Script Properties: add CRM_SYNC_SECRET
 *     (a long random value, different from WEBHOOK_SECRET), then in the CRM open
 *     Settings -> Google Sheet and paste the Web app URL and that secret.
 *     After pasting a new version of this file: Deploy -> Manage deployments ->
 *     edit -> Version: New version -> Deploy (the URL stays the same).
 */

const SHEET_NAME = 'Leads';
const STUDIO_NAME = 'C2B Studio (Code2Build)';
const STUDIO_URL = 'https://code-to-build-dun.vercel.app';
const CALL_DURATION_MIN = 30;

// Optional: Add Telegram Bot Token & Chat ID for instant phone alerts (leave blank to skip)
const TELEGRAM_BOT_TOKEN = '';
const TELEGRAM_CHAT_ID = '';

// REQUIRED: Shared secret matching N8N_WEBHOOK_SECRET in Vercel.
// Preferred: set it under Project Settings -> Script Properties as WEBHOOK_SECRET
// (keeps it out of the code). The constant below is only a fallback.
// If no secret is configured, every POST is rejected (fail closed).
const WEBHOOK_SECRET = '';

/** The C2B CRM's own secret (Script Property CRM_SYNC_SECRET). No secret, no CRM access. */
function getCrmSecret() {
  try {
    return PropertiesService.getScriptProperties().getProperty('CRM_SYNC_SECRET') || '';
  } catch (_err) {
    return '';
  }
}

/** Compares secrets without stopping at the first different character. */
function sameSecret(given, expected) {
  const a = String(given == null ? '' : given);
  const b = String(expected == null ? '' : expected);
  if (!b || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

function getWebhookSecret() {
  try {
    const fromProps = PropertiesService.getScriptProperties().getProperty('WEBHOOK_SECRET');
    if (fromProps) return fromProps;
  } catch (_err) {}
  return WEBHOOK_SECRET;
}

// ---------- Input safety helpers ----------

/** Escapes text for safe interpolation into HTML email bodies. */
function esc(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Trims, strips control characters and caps length of a client-supplied value. */
function clean(value, maxLen) {
  return String(value == null ? '' : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen || 200);
}

/** Single-line variant (names, subjects): also removes newlines. */
function cleanLine(value, maxLen) {
  return clean(value, maxLen).replace(/[\r\n]+/g, ' ');
}

/** Prevents spreadsheet formula injection (=, +, -, @ prefixes). */
function sheetSafe(value) {
  const str = String(value == null ? '' : value);
  return /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
}

function isValidEmail(email) {
  return /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i.test(email) && email.length <= 254;
}

/** Only http(s) URLs with a real hostname, no credentials, no private/loopback hosts. */
function normalizeAuditUrl(raw) {
  let url = clean(raw, 300);
  if (!url) return '';
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  const m = url.match(/^https?:\/\/([^\/?#@\s]+)(?:[\/?#]|$)/i);
  if (!m) return '';
  const host = m[1].toLowerCase().replace(/:\d+$/, '');
  if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host)) return '';
  if (/^(localhost|.*\.local|.*\.internal)$/.test(host)) return '';
  return url;
}

/**
 * A booking must be in the future (>= 15 min), within 60 days, and on a :00/:30 boundary.
 */
function isValidBookingStart(startIso) {
  const ts = new Date(startIso).getTime();
  if (Number.isNaN(ts)) return false;
  const now = Date.now();
  if (ts < now + 15 * 60 * 1000) return false;
  if (ts > now + 60 * 24 * 60 * 60 * 1000) return false;
  const d = new Date(ts);
  return d.getUTCSeconds() === 0 && d.getUTCMinutes() % 30 === 0;
}

function jsonOut(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

const HEADERS = [
  'createdAt',
  'name',
  'email',
  'phone',
  'service',
  'timeline',
  'scheduledSlot',
  'scheduledStartIso',
  'meetLink',
  'websiteUrl',
  'leadScore',
  'source',
  'utmSource',
  'utmCampaign',
  'status',
  'message',
  // The row's own id, so the C2B CRM brings each row in once and can update its status.
  'crmRef',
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
  } else {
    // Sheets made before a column was added get it at the end, never in the middle.
    const header = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
    const missing = HEADERS.filter(function (h) { return header.indexOf(h) === -1; });
    if (missing.length) {
      sheet.getRange(1, header.length + 1, 1, missing.length).setValues([missing]).setFontWeight('bold');
    }
  }
  return sheet;
}

/** The header row, as text. */
function getHeader(sheet) {
  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
}

/**
 * Run once manually from the Apps Script editor to initialize the "Leads" tab.
 */
function setupSheet() {
  getOrCreateLeadsSheet();
}

/**
 * Collects anonymous booked ISO start timestamps from:
 *  1. Leads sheet (scheduledStartIso column)
 *  2. Your default Google Calendar (next 30 days)
 * Returns ONLY ISO timestamps—zero client names, emails, or PII.
 */
function getBookedStartIsos() {
  const booked = [];
  const nowMs = Date.now();
  const windowEnd = new Date(nowMs + 30 * 24 * 60 * 60 * 1000);

  // 1. Check Leads sheet
  const sheet = getOrCreateLeadsSheet();
  const data = sheet.getDataRange().getValues();
  if (data.length > 1) {
    const startCol = data[0].indexOf('scheduledStartIso');
    if (startCol !== -1) {
      for (let i = 1; i < data.length; i++) {
        const iso = data[i][startCol];
        if (iso) {
          const ts = new Date(iso).getTime();
          if (!Number.isNaN(ts) && ts >= nowMs - 60 * 60 * 1000) {
            booked.push(new Date(ts).toISOString());
          }
        }
      }
    }
  }

  // 2. Check Google Calendar events (blocks manual events on your calendar too)
  try {
    const events = CalendarApp.getDefaultCalendar().getEvents(new Date(nowMs), windowEnd);
    for (let i = 0; i < events.length; i++) {
      if (!events[i].isAllDayEvent()) {
        booked.push(events[i].getStartTime().toISOString());
      }
    }
  } catch (_err) {
    // Ignore if calendar scope is not yet authorized
  }

  return booked;
}

function isSlotAlreadyBooked(startIso) {
  const targetStart = new Date(startIso).getTime();
  if (Number.isNaN(targetStart)) return false;
  const targetEnd = targetStart + CALL_DURATION_MIN * 60 * 1000;

  const existing = getBookedStartIsos();
  for (let i = 0; i < existing.length; i++) {
    const bookedStart = new Date(existing[i]).getTime();
    const bookedEnd = bookedStart + CALL_DURATION_MIN * 60 * 1000;
    if (targetStart < bookedEnd && targetEnd > bookedStart) {
      return true;
    }
  }
  return false;
}

/**
 * Creates a Google Calendar event + real Google Meet link and invites the client.
 * Requires Advanced Service "Google Calendar API" (Calendar) for Meet link;
 * falls back to CalendarApp invite if Advanced Service is not yet enabled.
 */
function createCalendarMeetEvent(name, email, topic, startIso) {
  const startDate = new Date(startIso);
  const endDate = new Date(startDate.getTime() + CALL_DURATION_MIN * 60 * 1000);
  const summary = cleanLine(`C2B Studio Strategy Call — ${name} (${topic})`, 200);
  const description = `30-minute Discovery & Architecture Call with ${STUDIO_NAME}.\nTopic: ${topic}\nClient: ${name} (${email})`;

  // 1. Try Advanced Google Calendar API (generates real meet.google.com link)
  try {
    if (typeof Calendar !== 'undefined' && Calendar.Events) {
      const event = Calendar.Events.insert(
        {
          summary: summary,
          description: description,
          start: { dateTime: startDate.toISOString() },
          end: { dateTime: endDate.toISOString() },
          attendees: [{ email: email, displayName: name }],
          conferenceData: {
            createRequest: {
              requestId: 'c2b-' + Date.now() + '-' + Math.floor(Math.random() * 10000),
              conferenceSolutionKey: { type: 'hangoutsMeet' },
            },
          },
        },
        'primary',
        { conferenceDataVersion: 1, sendUpdates: 'all' }
      );

      return event.hangoutLink || '';
    }
  } catch (_err) {
    // Fall back to CalendarApp below
  }

  // 2. Fallback: standard CalendarApp event + email invite
  try {
    CalendarApp.getDefaultCalendar().createEvent(summary, startDate, endDate, {
      description: description,
      guests: email,
      sendInvites: true,
    });
  } catch (_err) {
    // Ignore if calendar permission not granted
  }

  return '';
}

/**
 * GET endpoint: returns ONLY anonymous booked ISO timestamps for dynamic slot disabling.
 */
function doGet() {
  try {
    const bookedSlots = getBookedStartIsos();
    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, bookedSlots: bookedSlots })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, bookedSlots: [] })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * POST endpoint: called by Vercel's /api/lead-webhook
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const raw = (e && e.postData && e.postData.contents) || '{}';
    if (raw.length > 20000) {
      return jsonOut({ ok: false, error: 'Payload too large' });
    }
    const body = JSON.parse(raw);

    // The C2B CRM reads rows and writes statuses with its own secret; it never sends emails.
    if (typeof body.action === 'string' && body.action.indexOf('crm.') === 0) {
      if (!sameSecret(body.secret, getCrmSecret())) {
        return jsonOut({ ok: false, error: 'Unauthorized' });
      }
      return jsonOut(handleCrmAction(body));
    }

    // Fail closed: without a configured secret, nobody can trigger emails/invites.
    const secret = getWebhookSecret();
    if (!secret || body.secret !== secret) {
      return jsonOut({ ok: false, error: 'Unauthorized' });
    }

    const email = clean(body.email, 254).toLowerCase();
    if (!isValidEmail(email)) {
      return jsonOut({ ok: false, error: 'Invalid email' });
    }

    const name = cleanLine(body.name, 80) || 'there';
    const phone = cleanLine(body.phone, 40) || 'Not provided';
    const service = cleanLine(body.service, 100) || 'General Inquiry';
    const timeline = cleanLine(body.timeline, 60) || 'Flexible';
    const scheduledSlot = cleanLine(body.scheduledSlot, 160);
    const scheduledStartIso = cleanLine(body.scheduledStartIso, 40);
    const websiteUrl = body.websiteUrl ? normalizeAuditUrl(body.websiteUrl) : '';
    const leadScore = ['Hot', 'Warm', 'Nurture'].indexOf(body.leadScore) !== -1 ? body.leadScore : 'Warm';
    const source = cleanLine(body.source, 60) || 'Website';
    const utm = body.attribution && typeof body.attribution === 'object' ? body.attribution : {};
    const utmSource = cleanLine(utm.utm_source, 60) || 'direct';
    const utmCampaign = cleanLine(utm.utm_campaign, 60) || 'none';
    const status = scheduledStartIso ? 'Call Booked' : 'New';
    const createdAt = new Date().toISOString();
    const message = clean(body.message, 3000);

    if (body.websiteUrl && !websiteUrl) {
      return jsonOut({ ok: false, error: 'Invalid website URL' });
    }

    // 1. Atomic double-booking check if this is a calendar slot booking
    let meetLink = '';
    if (scheduledStartIso) {
      if (!isValidBookingStart(scheduledStartIso)) {
        return jsonOut({ ok: false, code: 'INVALID_SLOT', message: 'Please choose an upcoming time slot.' });
      }
      if (isSlotAlreadyBooked(scheduledStartIso)) {
        return jsonOut({
          ok: false,
          code: 'SLOT_TAKEN',
          message: 'This time slot was just booked. Please select another available slot.',
        });
      }

      // Reserve slot on Google Calendar & generate Google Meet link
      meetLink = createCalendarMeetEvent(name, email, service, scheduledStartIso);
    }

    // 2. Append lead to Google Sheets CRM
    const sheet = getOrCreateLeadsSheet();
    const lead = {
      createdAt: createdAt,
      name: name,
      email: email,
      phone: phone,
      service: service,
      timeline: timeline,
      scheduledSlot: scheduledSlot,
      scheduledStartIso: scheduledStartIso,
      meetLink: meetLink,
      websiteUrl: websiteUrl,
      leadScore: leadScore,
      source: source,
      utmSource: utmSource,
      utmCampaign: utmCampaign,
      status: status,
      message: message,
      crmRef: Utilities.getUuid(),
    };
    // By header name, so the row lines up even if columns were moved or added.
    sheet.appendRow(getHeader(sheet).map(function (h) { return sheetSafe(lead[h] == null ? '' : lead[h]); }));

    // 3. Send instant client auto-reply or automated PageSpeed audit
    if (websiteUrl) {
      runAndEmailSiteAudit(email, name, websiteUrl);
    } else {
      sendInstantAutoReply(email, name, service, timeline, scheduledSlot, meetLink);
    }

    // 4. Optional Telegram instant alert
    sendTelegramAlert({
      leadScore,
      name,
      email,
      phone,
      service,
      timeline,
      scheduledSlot,
      meetLink,
      websiteUrl,
      source,
      utmSource,
      utmCampaign,
      message,
    });

    return jsonOut({ ok: true, status: 'processed', meetLink: meetLink });
  } catch (err) {
    console.error(err);
    return jsonOut({ ok: false, error: 'Processing failed' });
  } finally {
    try {
      lock.releaseLock();
    } catch (_err) {}
  }
}

// ---------- C2B CRM sync ----------

/** Cells as the CRM reads them: dates as ISO times, everything else as text. */
function cellOut(v) {
  if (v instanceof Date) return isNaN(v.getTime()) ? '' : v.toISOString();
  return v == null ? '' : String(v);
}

/** Gives every data row a crmRef id, writing only the cells that were empty. Returns the column index. */
function ensureCrmRefs(sheet, header, data) {
  const col = header.indexOf('crmRef');
  if (col === -1) return -1;
  const refs = [];
  let changed = false;
  for (let i = 1; i < data.length; i++) {
    let ref = String(data[i][col] || '').trim();
    if (!ref && data[i].some(function (v) { return String(v).trim() !== ''; })) {
      ref = Utilities.getUuid();
      data[i][col] = ref;
      changed = true;
    }
    refs.push([ref]);
  }
  if (changed) sheet.getRange(2, col + 1, refs.length, 1).setValues(refs);
  return col;
}

/** crm.ping, crm.export and crm.setStatuses. The caller has checked the secret. */
function handleCrmAction(body) {
  const sheet = getOrCreateLeadsSheet();
  const header = getHeader(sheet);
  const data = sheet.getDataRange().getValues();

  if (body.action === 'crm.ping') {
    return { ok: true, rows: Math.max(data.length - 1, 0) };
  }

  if (body.action === 'crm.export') {
    ensureCrmRefs(sheet, header, data);
    const rows = [];
    for (let i = 1; i < data.length; i++) {
      if (!data[i].some(function (v) { return String(v).trim() !== ''; })) continue;
      const values = {};
      for (let c = 0; c < header.length; c++) {
        if (header[c]) values[header[c]] = cellOut(data[i][c]);
      }
      rows.push({ row: i + 1, values: values });
    }
    return { ok: true, rows: rows };
  }

  if (body.action === 'crm.setStatuses') {
    const updates = Array.isArray(body.updates) ? body.updates.slice(0, 1000) : [];
    const refCol = header.indexOf('crmRef');
    const statusCol = header.indexOf('status');
    if (refCol === -1 || statusCol === -1) return { ok: false, error: 'The sheet has no crmRef or status column' };
    const rowOf = {};
    for (let i = 1; i < data.length; i++) {
      const ref = String(data[i][refCol] || '').trim();
      if (ref) rowOf[ref] = i;
    }
    const allowed = ['New', 'Contacted', 'Qualified', 'Unqualified', 'Converted'];
    const updated = [];
    const missing = [];
    for (let u = 0; u < updates.length; u++) {
      const ref = cleanLine(updates[u] && updates[u].ref, 40);
      const status = updates[u] && updates[u].status;
      if (allowed.indexOf(status) === -1) continue;
      const i = rowOf[ref];
      if (i === undefined) { missing.push(ref); continue; }
      data[i][statusCol] = status;
      updated.push(ref);
    }
    if (updated.length) {
      const column = data.slice(1).map(function (r) { return [r[statusCol]]; });
      sheet.getRange(2, statusCol + 1, column.length, 1).setValues(column);
    }
    return { ok: true, updated: updated, missing: missing };
  }

  return { ok: false, error: 'Unknown action' };
}

function sendInstantAutoReply(email, rawName, rawService, rawTimeline, rawScheduledSlot, rawMeetLink) {
  // Escape everything that came from the visitor before it touches HTML.
  const name = esc(rawName);
  const service = esc(rawService);
  const timeline = esc(rawTimeline);
  const scheduledSlot = esc(rawScheduledSlot);
  const meetLink = /^https:\/\/meet\.google\.com\//.test(rawMeetLink || '') ? esc(rawMeetLink) : '';
  let subject = `We received your inquiry — ${STUDIO_NAME}`;
  let htmlBody = '';

  if (scheduledSlot) {
    subject = `Confirmed: Strategy Call on ${rawScheduledSlot} — ${STUDIO_NAME}`;
    const meetSection = meetLink
      ? `<p><a href="${meetLink}" style="display:inline-block;padding:10px 18px;background:#FA4501;color:#ffffff;text-decoration:none;border-radius:999px;font-weight:600;">Join Google Meet</a></p><p style="font-size:12px;color:#52525b;">Meeting link: <a href="${meetLink}">${meetLink}</a></p>`
      : `<p>Your Google Calendar invitation has been sent to this email address.</p>`;

    htmlBody = `
      <div style="font-family:sans-serif;max-width:580px;color:#18181b;line-height:1.6;">
        <p>Hi ${name},</p>
        <p>Your <strong>30-minute Strategy &amp; Architecture Call</strong> with <strong>${STUDIO_NAME}</strong> is confirmed for <strong>${scheduledSlot}</strong> regarding <strong>${service}</strong>.</p>
        ${meetSection}
        <p>Feel free to reply with any links or context ahead of our call.</p>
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
  const targetUrl = normalizeAuditUrl(websiteUrl);
  if (!targetUrl) return;
  const safeName = esc(name);
  const safeUrl = esc(targetUrl);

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
        return '<li><strong>' + esc(a.title) + '</strong> (' + Math.round((a.details && a.details.overallSavingsMs) || 0) + ' ms potential savings)</li>';
      })
      .join('');

    const htmlReport = `
      <div style="font-family:sans-serif;max-width:600px;color:#18181b;line-height:1.55;">
        <h2 style="color:#FA4501;margin-bottom:4px;">Your 5-Point Site &amp; Speed Audit</h2>
        <p style="margin-top:0;color:#52525b;">Prepared for ${safeName} · Site audited: <strong>${safeUrl}</strong></p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0;">
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>Mobile Performance</strong></td><td style="padding:8px;border:1px solid #e4e4e7;"><strong>${perf}/100</strong></td></tr>
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>SEO Score</strong></td><td style="padding:8px;border:1px solid #e4e4e7;">${seo}/100</td></tr>
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>Accessibility</strong></td><td style="padding:8px;border:1px solid #e4e4e7;">${a11y}/100</td></tr>
          <tr><td style="padding:8px;border:1px solid #e4e4e7;"><strong>Core Web Vitals (LCP / FCP / TBT / CLS)</strong></td><td style="padding:8px;border:1px solid #e4e4e7;">${lcp} · ${fcp} · ${tbt} · ${cls}</td></tr>
        </table>
        <h3 style="margin-bottom:6px;">Top Optimization Opportunities</h3>
        <ul>${opportunities || '<li>No major render-blocking opportunities detected.</li>'}</ul>
        <p style="margin-top:18px;">Want <strong>${STUDIO_NAME}</strong> to engineer these fixes to 90+ Core Web Vitals? Reply to this email or book a 30-min call at <a href="${STUDIO_URL}/contact">${STUDIO_URL}/contact</a>.</p>
      </div>`;

    MailApp.sendEmail({
      to: email,
      subject: `Your 5-Point Speed & SEO Audit for ${targetUrl} (${perf}/100)`,
      htmlBody: htmlReport,
    });
  } catch (_err) {
    sendInstantAutoReply(email, name, 'Free 5-Point Site & Speed Audit (' + targetUrl + ')', '24h Turnaround', '', '');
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
    lead.meetLink ? 'Google Meet: ' + lead.meetLink : null,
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
  const headerRow = data[0];
  const nameCol = headerRow.indexOf('name');
  const emailCol = headerRow.indexOf('email');
  const serviceCol = headerRow.indexOf('service');
  const statusCol = headerRow.indexOf('status');

  if (emailCol === -1 || statusCol === -1) return;

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    const createdAt = new Date(row[0]).getTime();
    const name = (nameCol !== -1 && row[nameCol]) || 'there';
    const email = row[emailCol];
    const service = (serviceCol !== -1 && row[serviceCol]) || 'your project';
    const status = row[statusCol];

    if (status === 'New' && email && createdAt > 0 && now - createdAt >= fortyEightHoursMs) {
      MailApp.sendEmail({
        to: email,
        subject: `Quick follow-up on your ${service} — ${STUDIO_NAME}`,
        htmlBody: `
          <div style="font-family:sans-serif;max-width:580px;color:#18181b;line-height:1.6;">
            <p>Hi ${esc(name)},</p>
            <p>Just checking in on your recent inquiry regarding <strong>${esc(service)}</strong>.</p>
            <p>If you'd like to discuss architecture options, timeline, or review recent builds, you can pick a 30-min Google Meet slot anytime at <a href="${STUDIO_URL}">${STUDIO_URL}</a> or simply reply to this email.</p>
            <p>Best regards,<br/><strong>${STUDIO_NAME}</strong></p>
          </div>`,
      });

      sheet.getRange(i + 1, statusCol + 1).setValue('Followed Up');
    }
  }
}
