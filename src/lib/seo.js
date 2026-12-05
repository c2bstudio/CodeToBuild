import { useEffect } from 'react';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://code-to-build-dun.vercel.app').replace(/\/$/, '');
const DEFAULT_TITLE = 'C2B Studio | Next-Gen Tech Innovation';
const DEFAULT_DESCRIPTION =
  'C2B Studio (Code2Build) engineers high-performance web applications, cross-platform mobile apps, scalable SaaS platforms, custom CRM & ERP systems, and AI workflow automations.';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertDynamicJsonLd(schema) {
  const id = 'c2b-dynamic-jsonld';
  let script = document.getElementById(id);
  if (!schema) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schema);
}

/**
 * Updates document title, meta description, canonical URL, OpenGraph tags,
 * and route-specific JSON-LD structured data for Google Indexing, AEO & GEO.
 */
export function usePageMeta({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  schema = null,
}) {
  const schemaKey = schema ? JSON.stringify(schema) : '';

  useEffect(() => {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = title;
    upsertCanonical(canonicalUrl);
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:url', canonicalUrl);

    if (schemaKey) {
      upsertDynamicJsonLd(JSON.parse(schemaKey));
    } else {
      upsertDynamicJsonLd(null);
    }
  }, [title, description, path, schemaKey]);
}
