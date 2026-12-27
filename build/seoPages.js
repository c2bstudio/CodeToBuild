/**
 * Vite build plugin: writes a real HTML file for every public route.
 *
 * Why: the site is a single-page app, so without this every URL is served the same
 * index.html — same <title>, same description and a canonical pointing at "/".
 * Google then treats /about, /services/* etc. as duplicates of the homepage and
 * leaves them out of the index ("Alternate page with proper canonical tag" /
 * "Duplicate, Google chose different canonical").
 *
 * For each route this copies the built index.html and:
 *  - sets <title>, meta description, canonical, og:* and twitter:* tags
 *  - places a short, crawlable text summary of the page inside #root
 *    (React replaces it as soon as the app mounts)
 *
 * Output: dist/index.html (home) and dist/<route>.html for everything else.
 * With "cleanUrls": true in vercel.json, Vercel serves dist/about.html at /about
 * before the SPA rewrite applies.
 */
import fs from 'node:fs';
import path from 'node:path';
import { SEO_PAGES, SERVICE_META_DESCRIPTIONS } from '../src/data/seoPages.js';
import { SERVICES_CATALOG } from '../src/data/servicesCatalog.js';
import { routeSchema, caseStudySchema } from '../src/data/pageSchema.js';
import { CASE_STUDIES } from '../src/data/caseStudies.js';
import { getServiceFaqs } from '../src/data/serviceFaqs.js';
import { HOSUR_PAGE } from '../src/data/hosurPage.js';

const esc = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const NAV = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/projects', 'Projects'],
  ['/software-company-hosur', 'Software Company in Hosur'],
  ['/contact', 'Contact'],
];

function buildRoutes() {
  const services = Object.values(SERVICES_CATALOG);
  const serviceLinks = services.map((s) => [`/services/${s.id}`, s.title]);

  const routes = [
    { ...SEO_PAGES.home, links: serviceLinks },
    { ...SEO_PAGES.about },
    { ...SEO_PAGES.services, links: serviceLinks },
    { ...SEO_PAGES.projects, links: CASE_STUDIES.map((c) => [`/projects/${c.slug}`, `${c.title} case study`]), linksHeading: 'Case studies' },
    { ...SEO_PAGES.contact },
    {
      ...SEO_PAGES.hosur,
      sub: HOSUR_PAGE.builds.map((b) => ({ name: b.title, text: b.text })),
      subHeading: 'What we build for businesses in Hosur',
      points: HOSUR_PAGE.areas,
      pointsHeading: 'Areas we serve',
      faqs: HOSUR_PAGE.faqs,
      links: serviceLinks,
    },
  ];

  for (const c of CASE_STUDIES) {
    routes.push({
      path: `/projects/${c.slug}`,
      title: c.metaTitle,
      description: c.metaDescription,
      heading: c.title,
      intro: `${c.kind}. ${c.summary}`,
      body: `The brief: ${c.brief}`,
      paragraphs: [...c.approach, `The result: ${c.outcome}`, `Built with ${c.stack.join(', ')}. Live site: ${c.link}`],
      points: c.features,
      pointsHeading: 'Key features',
      image: c.cover,
      caseStudy: c,
      links: CASE_STUDIES.filter((o) => o.slug !== c.slug).map((o) => [`/projects/${o.slug}`, `${o.title} case study`]),
      linksHeading: 'More case studies',
    });
  }

  for (const s of services) {
    routes.push({
      path: `/services/${s.id}`,
      title: `${s.heading} | C2B Studio`,
      description: SERVICE_META_DESCRIPTIONS[s.id] ?? s.headline,
      heading: s.heading,
      intro: s.headline,
      body: s.description,
      points: s.deliverables,
      sub: (s.solutions || []).map((sol) => ({ name: sol.name, text: sol.description })),
      faqs: getServiceFaqs(s),
      links: [...serviceLinks.filter(([href]) => href !== `/services/${s.id}`), ['/software-company-hosur', 'Software company in Hosur']],
    });
  }
  return routes;
}

function renderContent(route) {
  const parts = [];
  parts.push(`<h1>${esc(route.heading)}</h1>`);
  if (route.intro) parts.push(`<p>${esc(route.intro)}</p>`);
  if (route.body) parts.push(`<p>${esc(route.body)}</p>`);
  if (route.paragraphs?.length) parts.push(route.paragraphs.map((p) => `<p>${esc(p)}</p>`).join(''));
  if (route.points?.length) {
    parts.push(`<h2>${esc(route.pointsHeading || 'What you get')}</h2><ul>${route.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`);
  }
  if (route.sub?.length) {
    parts.push(
      `<h2>${esc(route.subHeading || 'Engagement options')}</h2>${route.sub
        .map((s) => `<h3>${esc(s.name)}</h3><p>${esc(s.text)}</p>`)
        .join('')}`
    );
  }
  if (route.faqs?.length) {
    parts.push(`<h2>Common questions</h2>${route.faqs.map((f) => `<h3>${esc(f.question)}</h3><p>${esc(f.answer)}</p>`).join('')}`);
  }
  if (route.links?.length) {
    parts.push(
      `<h2>${esc(route.linksHeading || 'Services')}</h2><ul>${route.links
        .map(([href, label]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`)
        .join('')}</ul>`
    );
  }
  parts.push(
    `<nav aria-label="Site">${NAV.map(([href, label]) => `<a href="${href}">${label}</a>`).join(' · ')}</nav>`
  );

  // Styled to match the site so the split second before React mounts looks intentional.
  return `<div id="root"><main data-prerender style="min-height:100vh;background:#0B0B0B;color:#e4e4e7;font-family:Montserrat,system-ui,sans-serif;padding:96px 24px;max-width:860px;margin:0 auto;line-height:1.6">${parts.join('')}</main></div>`;
}

function setTag(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`[seo-pages] could not find ${label} in index.html`);
  }
  return html.replace(pattern, replacement);
}

function renderPage(template, route, siteUrl) {
  const url = `${siteUrl}${route.path === '/' ? '/' : route.path}`;
  const title = esc(route.title);
  const desc = esc(route.description);
  let html = template;

  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`, '<title>');
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${desc}" />`, 'meta description');
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${esc(url)}" />`, 'canonical');
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${esc(url)}" />`, 'og:url');
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`, 'og:title');
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${desc}" />`, 'og:description');
  html = setTag(html, /<meta name="twitter:url" content="[^"]*"\s*\/?>/, `<meta name="twitter:url" content="${esc(url)}" />`, 'twitter:url');
  html = setTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${title}" />`, 'twitter:title');
  html = setTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${desc}" />`, 'twitter:description');
  // One 1200x630 social image per route, generated into public/assets/og/ (build/og-images.mjs).
  const slug = route.path === '/' ? 'home' : route.path.split('/').pop();
  // Case studies use their cover screenshot; every other route has a generated card.
  const image = route.image ? `${siteUrl}${route.image}` : `${siteUrl}/assets/og/${slug}.png`;
  html = setTag(html, /<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${image}" />`, 'og:image');
  html = setTag(html, /<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${title}" />`, 'og:image:alt');
  html = setTag(html, /<meta name="twitter:image" content="[^"]*"\s*\/?>/, `<meta name="twitter:image" content="${image}" />`, 'twitter:image');
  html = setTag(html, /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/, `<meta name="twitter:image:alt" content="${title}" />`, 'twitter:image:alt');

  // The template's site-wide graph carries the homepage FAQPage; other routes must not claim it.
  // Each route gets its own graph under the id the runtime hook updates, so there is never a duplicate.
  if (route.path !== '/') {
    html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (m, open, json, close) => {
      const site = JSON.parse(json);
      site['@graph'] = site['@graph'].filter((n) => n['@type'] !== 'FAQPage');
      return `${open}${JSON.stringify(site)}${close}`;
    });
    const schema = route.caseStudy ? caseStudySchema(route.caseStudy, siteUrl) : routeSchema(route.path, siteUrl);
    if (schema) {
      html = html.replace('</head>', `  <script type="application/ld+json" id="c2b-dynamic-jsonld">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>\n  </head>`);
    }
  }

  html = setTag(html, /<div id="root"><\/div>/, renderContent(route), '#root');
  return html;
}

export function seoPages() {
  let outDir = 'dist';
  return {
    name: 'c2b-seo-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const siteUrl = (process.env.VITE_SITE_URL || 'https://c2bstudio.in').replace(/\/$/, '');
      const templatePath = path.join(outDir, 'index.html');
      const template = fs.readFileSync(templatePath, 'utf8');

      const routes = buildRoutes();
      for (const route of routes) {
        const html = renderPage(template, route, siteUrl);
        // /about -> about.html, /services/saas -> services/saas.html.
        // Vercel's "cleanUrls" serves these at the extension-less URL (and 308-redirects *.html).
        const file = route.path === '/' ? templatePath : path.join(outDir, `${route.path.replace(/^\//, '')}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, html);
      }
      // GEO: append per-service engagements, stacks and Q&A (from the same catalogue) to llms-full.txt.
      const llmsPath = path.join(outDir, 'llms-full.txt');
      if (fs.existsSync(llmsPath)) {
        const detail = Object.values(SERVICES_CATALOG).map((svc) =>
          [
            `### ${svc.heading} (${siteUrl}/services/${svc.id})`,
            `- Technologies: ${svc.techStack.join(', ')}.`,
            ...svc.solutions.map((sol) => `- Engagement: ${sol.name} (${String(sol.turnaround).replace(/\s+/g, ' ')}): ${sol.description}`),
            ...getServiceFaqs(svc).flatMap((f) => [`**Q: ${f.question}**`, `A: ${f.answer}`]),
          ].join('\n')
        );
        fs.appendFileSync(llmsPath, `\n\n---\n\n## Service Details: Engagements, Technologies and FAQs\n\n${detail.join('\n\n')}\n`);
      }
      console.log(`\n[seo-pages] wrote ${routes.length} route HTML files`);
    },
  };
}
