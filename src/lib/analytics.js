import { getConsentPreferences } from './cookies';

/**
 * Google Analytics 4, loaded only once a visitor has accepted analytics cookies.
 *
 * Set VITE_GA_MEASUREMENT_ID (G-XXXXXXXXXX) in Vercel to turn it on. Without it nothing loads.
 * Page views follow the router through GA4's enhanced measurement ("page changes based on
 * browser history events", on by default), and trackConversionEvent() in leadAutomation.js
 * sends a "generate_lead" event for every form submission.
 */
const MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim();
let loaded = false;

function loadGoogleAnalytics() {
  if (!/^G-[A-Z0-9]+$/i.test(MEASUREMENT_ID)) return;
  window[`ga-disable-${MEASUREMENT_ID}`] = false;
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (typeof window === 'undefined' || !MEASUREMENT_ID) return;

  if (getConsentPreferences()?.analytics) loadGoogleAnalytics();

  window.addEventListener('c2b-cookie-consent-updated', (event) => {
    if (event.detail?.analytics) {
      loadGoogleAnalytics();
    } else if (loaded) {
      // Consent withdrawn: stop sending for the rest of this visit (cookies are purged in cookies.js)
      window[`ga-disable-${MEASUREMENT_ID}`] = true;
    }
  });
}
