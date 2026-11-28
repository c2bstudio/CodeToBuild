import { getConsentPreferences } from './cookies';

const WEB3FORMS_DEFAULT_KEY = 'c3bca1c8-600d-4ebf-ab37-576296b040c7';
const UTM_STORAGE_KEY = 'c2b_utm_attribution';
const LEADS_STORAGE_KEY = 'c2b_studio_leads';
const CONVERTED_FLAG_KEY = 'c2b_lead_converted';

/**
 * Capture and persist UTM / referral attribution on first landing.
 */
export function captureAttribution() {
  if (typeof window === 'undefined') return {};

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
 * Unified lead dispatcher:
 * 1. Attaches UTM attribution & lead score
 * 2. Persists locally in localStorage & marks session converted
 * 3. Sends formatted payload via Web3Forms to hello.c2bstudio@gmail.com
 * 4. Forwards JSON payload to optional automation webhook (n8n / Make / Zapier)
 */
export async function dispatchLead(rawPayload) {
  const attribution = captureAttribution();
  const leadScore = scoreLead(rawPayload);

  const leadPayload = {
    ...rawPayload,
    leadScore,
    attribution,
    timestamp: new Date().toISOString(),
    recipient: 'hello.c2bstudio@gmail.com',
  };

  // 1. Local persistence & conversion flag (prevents exit-intent from nagging converted leads)
  try {
    const existing = JSON.parse(localStorage.getItem(LEADS_STORAGE_KEY) || '[]');
    existing.unshift(leadPayload);
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(existing));
    sessionStorage.setItem(CONVERTED_FLAG_KEY, 'true');
  } catch {
    // Ignore storage errors
  }

  // 2. Web3Forms email delivery
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || WEB3FORMS_DEFAULT_KEY;
  const requests = [];

  if (accessKey) {
    const subjectPrefix = rawPayload.scheduledSlot
      ? `[${leadScore} · Call Booked]`
      : `[${leadScore} Lead]`;

    requests.push(
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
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
          website_url: rawPayload.websiteUrl || 'None',
          lead_score: leadScore,
          source: rawPayload.source || 'Website',
          utm_source: attribution.utm_source || 'direct',
          utm_campaign: attribution.utm_campaign || 'none',
          message: rawPayload.message || '',
        }),
      }).catch(() => null)
    );
  }

  // 3. Automation Relay (Vercel /api/lead-webhook -> n8n) or direct VITE_LEAD_WEBHOOK_URL
  const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL || '/api/lead-webhook';
  if (webhookUrl) {
    requests.push(
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify(leadPayload),
      }).catch(() => null)
    );
  }

  await Promise.allSettled(requests);

  trackConversionEvent('generate_lead', {
    source: rawPayload.source || 'Website',
    service: rawPayload.service || 'General',
    leadScore,
  });

  return leadPayload;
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
