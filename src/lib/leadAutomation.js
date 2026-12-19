import { getConsentPreferences } from './cookies';

const UTM_STORAGE_KEY = 'c2b_utm_attribution';
const LEGACY_LEADS_STORAGE_KEY = 'c2b_studio_leads';
const CONVERTED_FLAG_KEY = 'c2b_lead_converted';

/**
 * Capture and persist UTM / referral attribution on first landing.
 */
export function captureAttribution() {
  if (typeof window === 'undefined') return {};

  try {
    // Older builds kept every submitted lead (name, email, phone…) in localStorage. Purge it.
    localStorage.removeItem(LEGACY_LEADS_STORAGE_KEY);
  } catch {
    // ignore
  }

  try {
    const existing = sessionStorage.getItem(UTM_STORAGE_KEY);
    if (existing) {
      return JSON.parse(existing);
    }

    const params = new URLSearchParams(window.location.search);
    const attribution = {
      utm_source: params.get('utm_source') || '',
      utm_medium: params.get('utm_medium') || '',
      utm_campaign: params.get('utm_campaign') || '',
      utm_term: params.get('utm_term') || '',
      referrer: document.referrer || 'direct',
      landingPage: window.location.pathname + window.location.search,
      capturedAt: new Date().toISOString(),
    };

    sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(attribution));
    return attribution;
  } catch {
    return {};
  }
}

/**
 * Compute lead qualification tier based on intent, budget, and timeline.
 */
export function scoreLead({ source = '', budget = '', timeline = '', scheduledSlot = '' }) {
  let points = 10;

  if (scheduledSlot) points += 50;
  if (source.toLowerCase().includes('estimator')) points += 25;
  if (source.toLowerCase().includes('contact')) points += 20;
  if (source.toLowerCase().includes('audit')) points += 15;

  if (budget.includes('35k') || budget.includes('15k')) points += 30;
  else if (budget.includes('5k')) points += 15;

  if (timeline.includes('ASAP') || timeline.includes('2–4')) points += 25;
  else if (timeline.includes('1–2')) points += 15;

  if (points >= 60) return 'Hot';
  if (points >= 35) return 'Warm';
  return 'Nurture';
}

/**
 * Consent-aware conversion tracking (GA4 / Meta Pixel / LinkedIn / Custom listeners).
 */
export function trackConversionEvent(eventName, details = {}) {
  if (typeof window === 'undefined') return;

  try {
    const consent = getConsentPreferences();
    if (!consent?.analytics) return;

    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, details);
    }
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', details);
    }
    if (typeof window.lintrk === 'function') {
      window.lintrk('track', details);
    }

    window.dispatchEvent(
      new CustomEvent('c2b-conversion', {
        detail: { eventName, ...details, timestamp: new Date().toISOString() },
      })
    );
  } catch {
    // Ignore tracking errors
  }
}

/**
 * Fetch anonymous booked ISO timestamps from /api/lead-webhook for dynamic slot disabling.
 */
export async function fetchBookedSlots() {
  if (typeof window === 'undefined') return [];
  try {
    const res = await fetch('/api/lead-webhook', { method: 'GET', cache: 'no-store' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.bookedSlots) ? data.bookedSlots : [];
  } catch {
    return [];
  }
}

/**
 * Unified lead dispatcher:
 * 1. Attaches UTM attribution & lead score
 * 2. For scheduled calls, checks & reserves slot atomically via /api/lead-webhook first
 * 3. Marks the session converted (no personal data is stored in the browser)
 * 4. Optionally copies the lead to Web3Forms (only when VITE_WEB3FORMS_KEY is set); the Apps Script
 *    behind /api/lead-webhook already emails the studio about every lead
 *
 * Returns { ok: true, meetLink } on success, or { ok: false, code, message } when a
 * booking could not be confirmed, so the UI never shows a false confirmation.
 */
export async function dispatchLead(rawPayload) {
  // Honeypot: real users never fill this hidden field. Pretend success, send nothing.
  if (rawPayload.company_website) {
    return { ok: true, meetLink: '' };
  }

  const attribution = captureAttribution();
  const leadScore = scoreLead(rawPayload);

  const leadPayload = {
    ...rawPayload,
    leadScore,
    attribution,
    timestamp: new Date().toISOString(),
    recipient: 'hello.c2bstudio@gmail.com',
  };

  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL || '/api/lead-webhook';
  // Web3Forms is optional: the Apps Script already emails the studio about every lead.
  // It only runs when VITE_WEB3FORMS_KEY is set to a key registered to the studio's own inbox.
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || '';
  const isBooking = Boolean(rawPayload.scheduledStartIso);

  const sendWeb3Forms = (meetLinkValue = '') => {
    if (!accessKey) return Promise.resolve();
    const subjectPrefix = rawPayload.scheduledSlot
      ? `[${leadScore} · Call Booked]`
      : `[${leadScore} Lead]`;

    return fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      keepalive: true,
      body: JSON.stringify({
        access_key: accessKey,
        subject: `${subjectPrefix} ${rawPayload.name || rawPayload.email} — ${rawPayload.service || rawPayload.source || 'Inquiry'}`,
        from_name: 'C2B Studio Growth Engine',
        name: rawPayload.name || 'Website Visitor',
        email: rawPayload.email,
        phone: rawPayload.phone || 'Not provided',
        service: rawPayload.service || 'General',
        budget: rawPayload.budget || 'Not specified',
        timeline: rawPayload.timeline || 'Not specified',
        scheduled_slot: rawPayload.scheduledSlot || 'None',
        meet_link: meetLinkValue || 'Sent via Calendar Invite',
        website_url: rawPayload.websiteUrl || 'None',
        lead_score: leadScore,
        source: rawPayload.source || 'Website',
        utm_source: attribution.utm_source || 'direct',
        utm_campaign: attribution.utm_campaign || 'none',
        message: rawPayload.message || '',
      }),
    }).catch(() => null);
  };

  let webhookResult = { ok: true };

  if (isBooking) {
    // Bookings must await the server: it reserves the slot and creates the Meet link.
    // Fail closed — any error means the call is NOT booked and the user is told so.
    const bookingFailed = {
      ok: false,
      code: 'BOOKING_FAILED',
      message:
        "We couldn't confirm this booking. Please try again, or email hello@c2bstudio.in and we'll schedule it manually.",
    };

    let res;
    try {
      res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Ask the server to answer as soon as the slot and Meet link are saved;
        // the emails follow in the "notify" request below
        body: JSON.stringify({ ...leadPayload, deferEmails: true }),
      });
    } catch {
      return bookingFailed;
    }

    const data = await res.json().catch(() => null);

    if (data?.code === 'SLOT_TAKEN') {
      return {
        ok: false,
        code: 'SLOT_TAKEN',
        message: data.message || 'This time slot was just booked. Please select another available slot.',
      };
    }
    if (data?.code === 'RATE_LIMITED' || data?.code === 'INVALID_SLOT') {
      return { ok: false, code: data.code, message: data.message || data.error || bookingFailed.message };
    }
    if (!res.ok || !data || data.ok === false || data.forwarded === false) {
      return bookingFailed;
    }

    webhookResult = data;

    // Send the booking's emails now, without making the visitor wait for them.
    // keepalive lets the request finish even if the visitor closes the page.
    // If it fails while the page is still open, try once more; the Apps Script sends any
    // emails still held after a few minutes anyway, so this only makes them arrive sooner.
    if (data.notifyId) {
      const notify = () =>
        fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify({ action: 'notify', notifyId: data.notifyId }),
        }).then((r) => {
          if (!r.ok) throw new Error(`notify ${r.status}`);
        });
      notify().catch(() => {
        setTimeout(() => notify().catch(() => null), 3000);
      });
    }

    // Fire Web3Forms in background so confirmation appears immediately once slot is reserved
    sendWeb3Forms(webhookResult.meetLink || '');
  } else {
    // Non-booking forms (Start a Project, Contact, ChatBot, Audit):
    // Fire both in parallel with keepalive and cap UI wait at 900ms for snappy mobile UX
    const webhookPromise = webhookUrl
      ? fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          keepalive: true,
          body: JSON.stringify(leadPayload),
        }).catch(() => null)
      : Promise.resolve();

    const web3Promise = sendWeb3Forms('');
    await Promise.race([
      Promise.allSettled([webhookPromise, web3Promise]),
      new Promise((resolve) => setTimeout(resolve, 900)),
    ]);
  }

  // Conversion flag only (prevents exit-intent from nagging converted leads).
  // Also purge personal data that older versions of the site stored in localStorage.
  try {
    sessionStorage.setItem(CONVERTED_FLAG_KEY, 'true');
    localStorage.removeItem(LEGACY_LEADS_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }

  trackConversionEvent('generate_lead', {
    source: rawPayload.source || 'Website',
    service: rawPayload.service || 'General',
    leadScore,
  });

  return {
    ...leadPayload,
    ok: true,
    meetLink: webhookResult.meetLink || '',
  };
}

export function hasConvertedThisSession() {
  if (typeof window === 'undefined') return false;
  try {
    return sessionStorage.getItem(CONVERTED_FLAG_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Helper to trigger global conversion modals from anywhere in the app.
 */
export function openScheduleModal(defaultService = 'Web Applications') {
  window.dispatchEvent(new CustomEvent('c2b-open-schedule-modal', { detail: { service: defaultService } }));
}

export function openEstimatorModal(defaultService = 'Web Applications') {
  window.dispatchEvent(new CustomEvent('c2b-open-estimator-modal', { detail: { service: defaultService } }));
}
