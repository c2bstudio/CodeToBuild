/**
 * Content for /software-company-hosur, the studio's local landing page.
 * Plain data (no JSX) so the page, the build-time prerender (build/seoPages.js)
 * and the FAQPage JSON-LD (pageSchema.js) all use the same text.
 * Keep every claim true: the studio is based in Hosur and works remotely with clients elsewhere.
 */
export const HOSUR_LOCATION = {
  city: 'Hosur',
  district: 'Krishnagiri district',
  state: 'Tamil Nadu',
  country: 'India',
};

export const HOSUR_PAGE = {
  eyebrow: 'Software company in Hosur',
  intro:
    'C2B Studio is a software development company based in Hosur, Tamil Nadu. We design and build websites, web applications, mobile apps, CRM and ERP systems and AI automations for businesses in Hosur, Bengaluru and across India.',
  // What Hosur businesses most often ask for, mapped to the studio's service pages.
  builds: [
    {
      title: 'Websites for local businesses',
      text: 'Fast, mobile-first websites for shops, clinics, schools, builders and service firms in Hosur, set up so customers can find you on Google and contact you in one tap.',
      service: 'websites',
    },
    {
      title: 'ERP and CRM for manufacturers',
      text: 'Hosur is an industrial town. We build custom ERP and CRM software for SIPCOT and SIDCO units: production tracking, inventory, purchase orders, dispatch and customer follow-ups in one system instead of spreadsheets.',
      service: 'crm-erp',
    },
    {
      title: 'Web applications and portals',
      text: 'Dashboards, customer portals, booking systems and internal tools built for daily use by your team, your vendors or your customers.',
      service: 'web-applications',
    },
    {
      title: 'Mobile apps',
      text: 'Android and iOS apps from one codebase for field staff, delivery, attendance, ordering and customer loyalty.',
      service: 'mobile-apps',
    },
    {
      title: 'SaaS products and MVPs',
      text: 'For founders in Hosur and Bengaluru: a first version you can put in front of paying customers, with sign-up, billing and an admin panel.',
      service: 'saas',
    },
    {
      title: 'AI agents and automations',
      text: 'WhatsApp and email follow-ups, lead routing, reports that write themselves and AI agents that answer customer questions, so your team spends less time on repetitive work.',
      service: 'automations',
    },
  ],
  areas: ['Hosur', 'SIPCOT Hosur', 'Bagalur', 'Krishnagiri', 'Dharmapuri', 'Electronic City', 'Bengaluru', 'Chennai', 'Coimbatore', 'Across India'],
  steps: [
    ['Talk', 'A free call to understand your business, what is slowing it down and what a first version should do.'],
    ['Plan', 'A written scope with screens, timeline and cost, so you know what you get before work starts.'],
    ['Build', 'Regular demos on a live preview link you can click through, until it is right.'],
    ['Launch and support', 'We deploy it, hand over the source code and stay available for fixes and new features.'],
  ],
  faqs: [
    {
      question: 'Is C2B Studio based in Hosur?',
      answer:
        'Yes. C2B Studio is a software development studio based in Hosur, Krishnagiri district, Tamil Nadu. We work with businesses in Hosur and nearby areas, and remotely with clients across India and abroad.',
    },
    {
      question: 'What kind of software do you build for Hosur businesses?',
      answer:
        'Websites, web applications, Android and iOS apps, custom ERP and CRM software for manufacturing units, SaaS products and AI automations such as WhatsApp follow-ups and lead routing.',
    },
    {
      question: 'Do you work with companies in Bengaluru and the rest of India?',
      answer:
        'Yes. Hosur is next to Bengaluru, and many of our conversations happen over video calls, so we work with clients in Bengaluru, Chennai, Coimbatore and across India the same way.',
    },
    {
      question: 'How much does a website or app cost?',
      answer:
        'It depends on what it needs to do. After a free call we send a written scope with the cost and timeline before any work starts. A focused first version is usually the most affordable way to start.',
    },
    {
      question: 'Who owns the code?',
      answer: 'You do. We hand over the full source code and all accounts when the project is delivered.',
    },
    {
      question: 'How do I start?',
      answer:
        'Book a free call or send your requirements through the contact form. We reply within 24 hours with questions, an approach and next steps.',
    },
  ],
};
