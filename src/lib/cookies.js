/**
 * C2B Studio Cookie & Consent Management Utility
 * Compliant with GDPR, CCPA, and modern privacy standards.
 */

const CONSENT_COOKIE_NAME = 'c2b_cookie_consent';
const CONSENT_STORAGE_KEY = 'c2b_cookie_preferences';

export const COOKIE_CATEGORIES = {
  NECESSARY: 'necessary',
  ANALYTICS: 'analytics',
  FUNCTIONAL: 'functional',
};

export const DEFAULT_PREFERENCES = {
  necessary: true, // Always required
  analytics: false,
  functional: false,
  timestamp: null,
  version: '1.0',
};

/**
 * Standard cookie setter with security flags
 */
export function setCookie(name, value, days = 365) {
  if (typeof document === 'undefined') return;
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires}; path=/; SameSite=Lax${secure}`;
}

/**
 * Standard cookie getter
 */
export function getCookie(name) {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(^|;\\s*)(${name})=([^;]*)`));
  return match ? decodeURIComponent(match[3]) : null;
}

/**
 * Erase a cookie by name
 */
export function deleteCookie(name) {
  if (typeof document === 'undefined') return;
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; SameSite=Lax`;
}

/**
 * Check if the user has already chosen their cookie preferences
 */
export function hasUserConsented() {
  const fromCookie = getCookie(CONSENT_COOKIE_NAME);
  if (fromCookie) return true;
  if (typeof localStorage !== 'undefined') {
    return localStorage.getItem(CONSENT_STORAGE_KEY) !== null;
  }
  return false;
}

/**
 * Retrieve current consent preferences
 */
export function getConsentPreferences() {
  try {
    const fromCookie = getCookie(CONSENT_COOKIE_NAME);
    if (fromCookie) {
      return JSON.parse(fromCookie);
    }
    if (typeof localStorage !== 'undefined') {
      const fromStorage = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (fromStorage) {
        return JSON.parse(fromStorage);
      }
    }
  } catch {
    // fallback on parse error
  }
  return DEFAULT_PREFERENCES;
}

/**
 * Save cookie consent preferences and dispatch update event
 */
export function saveConsentPreferences(preferences) {
  const payload = {
    ...DEFAULT_PREFERENCES,
    ...preferences,
    necessary: true, // Cannot be turned off
    timestamp: new Date().toISOString(),
  };

  const json = JSON.stringify(payload);
  setCookie(CONSENT_COOKIE_NAME, json, 365);

  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(CONSENT_STORAGE_KEY, json);
  }

  // Handle purging non-consented cookies
  if (!payload.analytics) {
    purgeAnalyticsCookies();
  }

  // Notify active listeners across the application
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('c2b-cookie-consent-updated', { detail: payload })
    );
  }

  return payload;
}

/**
 * Purge analytics tracking cookies if user revokes or rejects consent
 */
function purgeAnalyticsCookies() {
  const analyticsCookies = ['_ga', '_gid', '_gat', '_gat_gtag', '_posthog'];
  analyticsCookies.forEach((name) => {
    deleteCookie(name);
    // Also try clearing domain-level cookies
    if (typeof document !== 'undefined') {
      const hostname = window.location.hostname;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.${hostname}; SameSite=Lax`;
    }
  });
}
