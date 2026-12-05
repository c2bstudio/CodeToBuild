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
    title: 'C2B Studio | Next-Gen Tech Innovation',
    description:
      'C2B Studio (Code2Build) engineers high-performance web applications, cross-platform mobile apps, scalable SaaS platforms, custom CRM & ERP systems, and AI workflow automations.',
    heading: 'You think it. We make it real.',
    intro:
      'C2B Studio (Code2Build) is a software engineering studio building web applications, mobile apps, SaaS platforms, CRM & ERP systems, websites and AI workflow automations.',
  },
  about: {
    path: '/about',
    title: 'About C2B Studio (Code2Build) | Engineering Philosophy & Standards',
    description:
      'Learn how C2B Studio engineers 99.9% uptime software, sub-second global web experiences, and 100% client-owned IP across SaaS, mobile apps, and AI automations.',
    heading: 'You think it. We make it real.',
    intro:
      'C2B Studio (Code2Build) builds reliable, fast software with full source-code and IP ownership transferred to every client.',
  },
  services: {
    path: '/services',
    title: 'Services | Web, Mobile, SaaS, CRM & Automation | C2B Studio',
    description:
      'Explore C2B Studio services: custom web applications, cross-platform mobile apps, SaaS platforms, CRM & ERP systems, websites, and AI & workflow automations.',
    heading: 'Services & Solutions',
    intro:
      'Six engineering disciplines, each with clear scopes, turnaround times and deliverables — from a focused MVP to a dedicated engineering squad.',
  },
  projects: {
    path: '/projects',
    title: 'Selected Projects & Case Studies | C2B Studio (Code2Build)',
    description:
      'Explore production web applications, 3D interactive websites, SaaS platforms, and custom software built by C2B Studio.',
    heading: 'Selected Works & Digital Products.',
    intro: 'A selection of websites and digital products designed and engineered by C2B Studio.',
  },
  contact: {
    path: '/contact',
    title: 'Contact C2B Studio | Start a Project or Book a Strategy Call',
    description:
      'Get in touch with C2B Studio (Code2Build) for custom web applications, mobile apps, SaaS MVPs, CRM/ERP systems, and AI workflow automations. 24-hour response guarantee.',
    heading: "Let's build your next digital breakthrough.",
    intro:
      'Fill in your project details or contact us directly. We review every inquiry personally and reply within 24 hours with architectural feedback, timeline estimates and next steps.',
  },
};
