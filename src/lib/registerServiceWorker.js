/**
 * Register Service Worker for Asset Caching & Offline Reliability
 */
export function registerServiceWorker() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    return;
  }

  // Register after window loads so initial page load performance is not impacted
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then((reg) => {
        // Optional update check
        reg.onupdatefound = () => {
          const installingWorker = reg.installing;
          if (installingWorker) {
            installingWorker.onstatechange = () => {
              if (installingWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New content is available; will take effect on next reload
              }
            };
          }
        };
      })
      .catch(() => {
        // SW registration failed (e.g. unsupported in some private/file contexts)
      });
  });
}
