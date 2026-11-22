/**
 * C2B Studio Client-Side Application Cache
 * Provides high-speed in-memory & persistent cache with TTL (Time-To-Live).
 */

class AppCache {
  constructor(prefix = 'c2b_cache_') {
    this.prefix = prefix;
    this.memoryCache = new Map();
  }

  /**
   * Set cache entry with optional TTL in seconds (default: 30 minutes)
   */
  set(key, value, ttlSeconds = 1800) {
    const expiresAt = ttlSeconds ? Date.now() + ttlSeconds * 1000 : null;
    const entry = { value, expiresAt };

    // 1. Fast in-memory cache
    this.memoryCache.set(key, entry);

    // 2. Persistent localStorage backup
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(this.prefix + key, JSON.stringify(entry));
      }
    } catch {
      // quota exceeded or private mode fallback
    }
  }

  /**
   * Retrieve cached value if valid and not expired
   */
  get(key) {
    // 1. Check in-memory first
    if (this.memoryCache.has(key)) {
      const entry = this.memoryCache.get(key);
      if (!entry.expiresAt || entry.expiresAt > Date.now()) {
        return entry.value;
      }
      this.memoryCache.delete(key);
    }

    // 2. Check localStorage
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(this.prefix + key);
        if (raw) {
          const entry = JSON.parse(raw);
          if (!entry.expiresAt || entry.expiresAt > Date.now()) {
            this.memoryCache.set(key, entry);
            return entry.value;
          }
          this.remove(key);
        }
      }
    } catch {
      // ignore
    }

    return null;
  }

  /**
   * Remove a specific key
   */
  remove(key) {
    this.memoryCache.delete(key);
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.removeItem(this.prefix + key);
      }
    } catch {
      // ignore
    }
  }

  /**
   * Clear all cached items under this namespace
   */
  clear() {
    this.memoryCache.clear();
    try {
      if (typeof localStorage !== 'undefined') {
        Object.keys(localStorage)
          .filter((k) => k.startsWith(this.prefix))
          .forEach((k) => localStorage.removeItem(k));
      }
    } catch {
      // ignore
    }
  }
}

export const appCache = new AppCache();
export default appCache;
