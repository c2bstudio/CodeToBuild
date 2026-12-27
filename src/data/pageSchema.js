/**
 * Route-level JSON-LD (WebPage type, BreadcrumbList and, for services, Service + FAQPage).
 * Plain data only: used by the pages at runtime and by build/seoPages.js to write the same markup
 * into each prerendered HTML file, so crawlers that skip JavaScript still see it.
 */
import { SEO_PAGES, SERVICE_META_DESCRIPTIONS } from './seoPages.js';
import { SERVICES_CATALOG } from './servicesCatalog.js';
import { getServiceFaqs } from './serviceFaqs.js';
import { HOSUR_PAGE } from './hosurPage.js';

// Where the studio works: based in Hosur, serving nearby cities, India and remote clients.
export const AREA_SERVED = [
  { '@type': 'City', name: 'Hosur' },
  { '@type': 'AdministrativeArea', name: 'Krishnagiri district' },
  { '@type': 'City', name: 'Bengaluru' },
  { '@type': 'State', name: 'Tamil Nadu' },
  { '@type': 'Country', name: 'India' },
];

const faqPage = (id, faqs) => ({
  '@type': 'FAQPage',
  '@id': id,
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

const PAGE_TYPES = { about: 'AboutPage', contact: 'ContactPage', services: 'CollectionPage', projects: 'CollectionPage' };

export function routeSchema(path, siteUrl) {
  const service = SERVICES_CATALOG[path.replace(/^\/services\//, '')];
  const key = Object.keys(SEO_PAGES).find((k) => SEO_PAGES[k].path === path);
  if (!service && !key) return null;

  const url = `${siteUrl}${path}`;
  const name = service ? service.heading : SEO_PAGES[key].heading;
  const crumbs = [['Home', `${siteUrl}/`]];
  if (service) crumbs.push(['Services', `${siteUrl}/services`]);
  if (path !== '/') crumbs.push([service ? service.title : SEO_PAGES[key].breadcrumb ?? key, url]);

  const graph = [
    {
      '@type': service ? 'WebPage' : PAGE_TYPES[key] ?? 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: service ? `${service.heading} | C2B Studio` : SEO_PAGES[key].title,
      description: service ? SERVICE_META_DESCRIPTIONS[service.id] ?? service.headline : SEO_PAGES[key].description,
      isPartOf: { '@id': `${siteUrl}/#website` },
      about: { '@id': `${siteUrl}/#organization` },
      inLanguage: 'en',
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })),
    },
  ];

  if (key === 'services') {
    graph.push({
      '@type': 'ItemList',
      itemListElement: Object.values(SERVICES_CATALOG).map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.title,
        url: `${siteUrl}/services/${s.id}`,
      })),
    });
  }

  if (service) {
    graph.push(
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: service.heading,
        serviceType: service.title,
        description: service.description,
        url,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: AREA_SERVED,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${service.title} engagements`,
          itemListElement: service.solutions.map((s) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: s.name, description: s.description },
          })),
        },
      },
      faqPage(`${url}#faq`, getServiceFaqs(service))
    );
  }

  if (key === 'hosur') {
    graph.push(
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: 'Software development in Hosur',
        serviceType: 'Software development',
        description: HOSUR_PAGE.intro,
        url,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: AREA_SERVED,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Software development services in Hosur',
          itemListElement: HOSUR_PAGE.builds.map((b) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name: b.title, description: b.text, url: `${siteUrl}/services/${b.service}` },
          })),
        },
      },
      faqPage(`${url}#faq`, HOSUR_PAGE.faqs)
    );
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** JSON-LD for /projects/<slug>: the page, its breadcrumb and the work itself. */
export function caseStudySchema(study, siteUrl) {
  const url = `${siteUrl}/projects/${study.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: study.metaTitle,
        description: study.metaDescription,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${url}#work` },
        primaryImageOfPage: `${siteUrl}${study.cover}`,
        inLanguage: 'en',
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          ['Home', `${siteUrl}/`],
          ['Projects', `${siteUrl}/projects`],
          [study.title, url],
        ].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        name: study.title,
        description: `${study.kind}. ${study.summary}`,
        url: study.link,
        image: `${siteUrl}${study.cover}`,
        dateCreated: study.year,
        keywords: study.stack.join(', '),
        creator: { '@id': `${siteUrl}/#organization` },
      },
    ],
  };
}
