/**
 * Per-route SEO metadata — the single source for:
 *  - usePageMeta() in each page (runtime <head> updates), and
 *  - the build-time page generator (build/seoPages.js), which writes a real
 *    dist/<route>/index.html for every route so crawlers get the right title,
 *    description, canonical and a text summary without running JavaScript.
 *
 * Plain data only (no JSX) so Node can import it during the build.
 * `heading` / `intro` / `points` must reflect content that is actually on the page.
 */
export const SEO_PAGES = {
  home: {
    path: '/',
    title: 'C2B Studio | Software Development Company in Hosur, India',
    description:
      'Software development company in Hosur, Tamil Nadu: websites, web and mobile apps, CRM & ERP software and AI automations for businesses across India.',
    heading: 'You think it. We make it real.',
    intro:
      'C2B Studio (Code2Build) is a software development company based in Hosur, Tamil Nadu, building web applications, mobile apps, SaaS platforms, CRM & ERP systems, websites and AI agents and workflow automations for businesses across India.',
  },
  hosur: {
    path: '/software-company-hosur',
    breadcrumb: 'Software Company in Hosur',
    title: 'Software Development Company in Hosur | C2B Studio',
    description:
      'Software development company in Hosur: websites, web and mobile apps, ERP & CRM for manufacturers and AI automations. Book a free call with C2B Studio.',
    heading: 'Software Development Company in Hosur',
    intro:
      'C2B Studio is a software development company based in Hosur, Tamil Nadu. We design and build websites, web applications, mobile apps, CRM and ERP systems and AI automations for businesses in Hosur, Bengaluru and across India.',
  },
  about: {
    path: '/about',
    breadcrumb: 'About',
    title: 'About C2B Studio | Engineering Philosophy & Standards',
    description:
      'How C2B Studio builds reliable, fast software: 99.9% uptime standards, sub-second web experiences and full client ownership of source code and IP.',
    heading: 'You think it. We make it real.',
    intro:
      'C2B Studio (Code2Build) builds reliable, fast software with full source-code and IP ownership transferred to every client.',
  },
  services: {
    path: '/services',
    breadcrumb: 'Services',
    title: 'Services: Web, Mobile, SaaS, CRM & AI | C2B Studio',
    description:
      'C2B Studio services: custom web apps, cross-platform mobile apps, SaaS platforms, CRM & ERP systems, websites and AI agents and workflow automations.',
    heading: 'Services & Solutions',
    intro:
      'Six engineering disciplines, each with clear scopes, turnaround times and deliverables — from a focused MVP to a dedicated engineering squad.',
  },
  projects: {
    path: '/projects',
    breadcrumb: 'Projects',
    title: 'Projects & Case Studies | C2B Studio',
    description:
      'Explore production web applications, 3D interactive websites, SaaS platforms and custom software built by C2B Studio. See what we have shipped.',
    heading: 'Selected Works & Digital Products.',
    intro: 'A selection of websites and digital products designed and engineered by C2B Studio.',
  },
  contact: {
    path: '/contact',
    breadcrumb: 'Contact',
    title: 'Contact C2B Studio | Start a Project or Book a Strategy Call',
    description:
      'Get in touch with C2B Studio (Code2Build) for custom web applications, mobile apps, SaaS MVPs, CRM/ERP systems, and AI agents and workflow automations. 24-hour response guarantee.',
    heading: "Let's build your next digital breakthrough.",
    intro:
      'Fill in your project details or contact us directly. We review every inquiry personally and reply within 24 hours with architectural feedback, timeline estimates and next steps.',
  },
};

// Search-snippet descriptions (about 150 chars) for /services/<id>; the catalog text is too long for a snippet.
export const SERVICE_META_DESCRIPTIONS = {
  'web-applications': 'Custom web application development: fast, scalable dashboards, portals and full-stack software built for heavy use. Talk to C2B Studio.',
  'mobile-apps': 'Cross-platform iOS and Android app development with native-grade feel and offline support. Launch faster with C2B Studio.',
  saas: 'SaaS platform and MVP development: multi-tenant architecture, billing and auth, built to onboard paying customers. Start with C2B Studio.',
  'crm-erp': 'Custom CRM and ERP software that unifies sales, inventory and operations in one system. Replace spreadsheets with C2B Studio.',
  websites: 'High-performance website design and development: editorial design, fast load times and conversion focus. Book a call with C2B Studio.',
  automations: 'AI agents and workflow automations that remove manual work: support and lead agents, follow-ups and integrations. Talk to C2B Studio.',
};
