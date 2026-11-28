import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Sparkles, Clock, ShieldCheck, Zap, Layers, Code, Bot, TrendingUp, Phone, Mail, Globe, Smartphone, Cloud, Database, Cpu } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import LightStreamBackground from '../components/LightStream/LightStreamBackground';
import { usePageMeta } from '../lib/seo';

const SERVICES_CATALOG = {
  'web-applications': {
    id: 'web-applications',
    title: 'Web Applications',
    category: 'Full-Stack · Scalable Platforms',
    color: '#FA4501',
    headline: 'Engineering resilient, high-performance web applications built to scale effortlessly.',
    description:
      'We design and build bespoke, production-ready web applications that combine snappy, app-like frontend user experiences with rock-solid cloud backends, secure multi-user role access, and high-throughput databases.',
    techStack: ['React', 'Next.js', 'Node.js', 'PostgreSQL', 'Supabase', 'GraphQL', 'Tailwind CSS', 'Docker'],
    deliverables: [
      'Full-Stack Architecture & Reactive Frontends',
      'Custom Admin Dashboards & User Portals',
      'Role-Based Access Control (RBAC) & Secure Auth',
      'High-Throughput REST & GraphQL APIs',
      'Relational Database Modeling & Migration Pipelines',
      'Real-Time WebSockets & Event-Driven Architecture',
      'Automated CI/CD Workflows & Cloud Infrastructure',
      '99.9% Uptime SLA & Performance Hardening',
    ],
    solutions: [
      {
        name: 'Interactive Portals & Dashboards',
        badge: 'High Performance',
        turnaround: '2 — 3 weeks',
        description: 'Responsive, data-intensive web portals with rich charts, data tables, search filters, and smooth micro-interactions.',
        features: [
          'Dynamic multi-role user dashboards',
          'Real-time data visualization & charts',
          'Export to PDF, CSV, and Excel reports',
          'JWT / OAuth authentication integration',
          'Sub-second page transitions & caching',
          'Comprehensive developer handoff & documentation',
        ],
      },
      {
        name: 'Full-Scale Custom Web Systems',
        badge: 'Production Grade',
        popular: true,
        turnaround: '4 — 6 weeks',
        description: 'End-to-end custom web software engineered for heavy operational demands, multi-system synchronization, and high traffic.',
        features: [
          'Complete custom database architecture',
          'Complex business logic & automated workflows',
          'Secure payment gateway integrations',
          'Multi-tenant workspace isolation',
          'Cloudflare CDN & Edge functions deployment',
          'Automated regression testing & security audits',
          '60 days of post-launch hypercare & warranty',
        ],
      },
      {
        name: 'Dedicated Web Engineering Squad',
        badge: 'Ongoing Scaling',
        turnaround: 'Agile 2-week sprints',
        description: 'An embedded senior engineering squad dedicated to continuously architecting, building, and shipping features to your product backlog.',
        features: [
          'Dedicated senior full-stack engineers',
          'Continuous agile sprint shipping & PR reviews',
          'System architecture reviews & database tuning',
          'Proactive uptime monitoring & security patching',
          'Direct Slack / Discord real-time collaboration',
          'Flexible monthly cadence with zero lock-in',
        ],
      },
    ],
  },

  'mobile-apps': {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    category: 'iOS · Android · Cross-Platform',
    color: '#FB581F',
    headline: 'Native-grade iOS & Android applications with fluid gestures and offline resilience.',
    description:
      'We engineer cross-platform mobile apps using React Native and Expo that look, feel, and perform identically to pure native code. From frictionless onboarding to offline synchronization, camera APIs, and store submission.',
    techStack: ['React Native', 'Expo', 'iOS Swift', 'Android Kotlin', 'Redux / Zustand', 'SQLite', 'Firebase', 'App Store / Play Store'],
    deliverables: [
      'Universal iOS and Android Codebase',
      'Silky 60fps Gesture Animations & Interactions',
      'Offline-First Local Storage & Auto-Sync Engine',
      'Push Notifications & Deep Linking Infrastructure',
      'Biometric Authentication (FaceID / Fingerprint)',
      'Hardware Integrations (Camera, GPS, Bluetooth)',
      'App Store & Google Play Store Submission Management',
      'Over-The-Air (OTA) Updates & Analytics Tracking',
    ],
    solutions: [
      {
        name: 'Mobile MVP Launchpad',
        badge: 'Fast-Track Launch',
        turnaround: '3 — 4 weeks',
        description: 'Get your core mobile product into user hands on both iOS and Android stores with high velocity and polished UX.',
        features: [
          'Native iOS & Android builds from unified codebase',
          'Core user flows: Auth, Profiles, and Main Feed',
          'Push notifications setup with Firebase / OneSignal',
          'Responsive layouts optimized for all device sizes',
          'Full App Store and Google Play review preparation',
          'Crash analytics and performance telemetry',
        ],
      },
      {
        name: 'Enterprise Mobile Application',
        badge: 'Flagship Experience',
        popular: true,
        turnaround: '6 — 8 weeks',
        description: 'Full-featured enterprise mobile application with offline-first synchronization, in-app purchases, and device integrations.',
        features: [
          'Offline-first architecture with background sync',
          'In-app purchases & subscription handling',
          'Custom micro-animations and gesture navigation',
          'End-to-end encryption for sensitive data',
          'Biometric security & session management',
          'Deep links, universal links & social sharing',
          '90 days of store compliance & update support',
        ],
      },
      {
        name: 'Mobile Product Evolution',
        badge: 'Continuous Iteration',
        turnaround: 'Sprint cycles',
        description: 'Continuous feature engineering, OS version updates, performance tuning, and store maintenance for existing mobile apps.',
        features: [
          'Fast OTA updates for instant user improvements',
          'New OS feature adoption (iOS widgets, Android tiles)',
          'Battery and memory profiling & optimization',
          'Automated app store build distribution pipelines',
          'Direct sprint planning & backlog execution',
          'Immediate SLA for store review compliance',
        ],
      },
    ],
  },

  saas: {
    id: 'saas',
    title: 'SaaS',
    category: 'Multi-Tenant · Cloud Products',
    color: '#FC6C3C',
    headline: 'Architecting scalable SaaS products from zero to multi-tenant cloud maturity.',
    description:
      'We turn product concepts into commercially viable SaaS engines. We engineer the heavy lifting: tenant data isolation, tier-based billing, webhook dispatchers, team invitations, and audit logging so you can focus on customer acquisition.',
    techStack: ['Next.js', 'TypeScript', 'Stripe Billing', 'PostgreSQL', 'Redis', 'AWS / Cloudflare', 'Docker', 'Webhooks'],
    deliverables: [
      'Multi-Tenant Database Architecture & Row-Level Security',
      'Subscription Management & Metered Stripe Billing',
      'Self-Service Team Workspaces & Member Invites',
      'Public Developer REST API & Webhook Infrastructure',
      'Admin Command Center & Customer Analytics',
      'Automated User Onboarding & Email Notification Flows',
      'Security Hardening, SOC2 Compliance Readiness & Audits',
      'Global Edge CDN & Auto-Scaling Cloud Clusters',
    ],
    solutions: [
      {
        name: 'SaaS MVP Foundation',
        badge: 'Market Ready',
        turnaround: '3 — 5 weeks',
        description: 'Complete SaaS foundation ready to onboard paying customers with authentication, billing, and core value proposition.',
        features: [
          'Multi-tenant workspace architecture',
          'Stripe Checkout, customer portal, & billing tiers',
          'Magic-link, Google & GitHub OAuth sign-in',
          'Core product functionality & clean dashboard UI',
          'Transactional email triggers (Welcome, Invoices)',
          'Automated deployment on Vercel / Cloudflare',
        ],
      },
      {
        name: 'Full Commercial SaaS Suite',
        badge: 'Enterprise Grade',
        popular: true,
        turnaround: '6 — 9 weeks',
        description: 'Enterprise-ready SaaS product equipped for B2B sales with team workspaces, usage metering, audit logs, and integrations.',
        features: [
          'Granular team roles & permissions (RBAC)',
          'Usage-based / metered billing & custom invoicing',
          'Developer API keys & outbound webhook dispatches',
          'Audit trail logging & activity histories',
          'Custom domain routing & white-label capabilities',
          'Automated backup & point-in-time database recovery',
          'Dedicated launch support & architectural sign-off',
        ],
      },
      {
        name: 'SaaS Growth & Scale Retainer',
        badge: 'Scale Partner',
        turnaround: 'Continuous delivery',
        description: 'Dedicated architectural engineering partner to scale your SaaS infrastructure, build integrations, and ship enterprise features.',
        features: [
          'High-throughput database indexing & optimization',
          'Enterprise SSO integration (SAML, Okta, Azure AD)',
          'Third-party app marketplace integrations',
          'Proactive serverless cost & latency optimization',
          'Dedicated senior lead engineer on call',
          'Bi-weekly strategic roadmap alignment',
        ],
      },
    ],
  },

  'crm-erp': {
    id: 'crm-erp',
    title: 'CRM & ERP',
    category: 'Enterprise · Systems · Workflows',
    color: '#FD825B',
    headline: 'Custom business management systems that unify operations and eliminate overhead.',
    description:
      'Off-the-shelf software forces your business to compromise. We engineer custom CRM and ERP systems tailored to your exact operational workflows, inventory models, lead pipelines, supply chains, and reporting requirements.',
    techStack: ['Node.js', 'React', 'PostgreSQL', 'Redis', 'Python', 'Apache Kafka', 'REST APIs', 'Docker'],
    deliverables: [
      'Tailor-Made Sales Pipelines & Lead Management',
      'Enterprise Resource Planning (ERP) & Inventory Tracking',
      'Automated Invoicing, Payment Matching & Ledger Sync',
      'Staff Role Management & Activity Audit Logging',
      'Bi-Directional Sync with Legacy Systems & Third-Party APIs',
      'Executive Dashboards, KPI Reports & Real-Time Analytics',
      'Automated Operational Alerts via WhatsApp, SMS & Email',
      'Strict Data Privacy & On-Premise or Private Cloud Deployment',
    ],
    solutions: [
      {
        name: 'Custom CRM Pipeline Engine',
        badge: 'Sales Acceleration',
        turnaround: '3 — 4 weeks',
        description: 'Centralize leads, track deals through custom stages, automate sales follow-ups, and get total pipeline visibility.',
        features: [
          'Custom visual deal stages & drag-and-drop boards',
          'Lead capture from websites, forms, and ad campaigns',
          'Automated follow-up emails & WhatsApp notifications',
          'Contact timeline history with notes and attachments',
          'Sales rep performance metrics & conversion reports',
          'Data import from Excel, HubSpot, or Salesforce',
        ],
      },
      {
        name: 'Unified ERP & Operations Suite',
        badge: 'Total Control',
        popular: true,
        turnaround: '6 — 10 weeks',
        description: 'Comprehensive business operating system uniting inventory, orders, purchasing, billing, and team tasks into one single source of truth.',
        features: [
          'Real-time inventory levels across multiple warehouses',
          'Purchase order generation & supplier management',
          'Automated invoicing, tax calculations & payment tracking',
          'Granular access controls by department and branch',
          'Barcode / QR scanning integration for warehouse ops',
          'Executive reporting suite with automated PDF schedules',
          'Comprehensive staff onboarding & documentation',
        ],
      },
      {
        name: 'Legacy Migration & System Modernization',
        badge: 'Enterprise Upgrade',
        turnaround: 'Phased rollout',
        description: 'Modernize legacy spreadsheets, desktop software, or outdated databases into high-security modern web systems without operational downtime.',
        features: [
          'Zero-data-loss database migration & verification',
          'Modern responsive UI accessible on desktop and tablet',
          'API bridges connecting legacy backends with modern apps',
          'Automated backups, replication & failover setup',
          'Compliance validation & security penetration testing',
          'Dedicated post-cutover operational monitoring',
        ],
      },
    ],
  },

  websites: {
    id: 'websites',
    title: 'Websites',
    category: 'Brand Experience · High Performance',
    color: '#FE987A',
    headline: 'Editorial, high-impact marketing websites engineered for conversion and speed.',
    description:
      'We treat websites as interactive brand experiences. Built with modern web standards, editorial typography, fluid micro-animations, headless content management, and sub-second global edge delivery that convert visitors into clients.',
    techStack: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Sanity / Contentful', 'Vercel Edge', 'Lighthouse 95+'],
    deliverables: [
      'High-Performance Modern Marketing Websites',
      'Bespoke Visual Typography & Micro-Animations',
      'Headless CMS for Instant Content Updates (No Code Needed)',
      'Sub-Second Global Page Speeds & 95+ Core Web Vitals',
      'Deep Technical SEO & Social OpenGraph Optimization',
      'Conversion-Optimized Landing Page Funnels',
      'Responsive Perfection Across Mobile, Tablet & Desktop',
      'Contact Form Routing & Direct CRM Integration',
    ],
    solutions: [
      {
        name: 'Editorial Brand Website',
        badge: 'Signature Craft',
        turnaround: '10 — 14 days',
        description: 'High-impact marketing site for innovative companies, agencies, and brands demanding exceptional design standards.',
        features: [
          'Up to 6 custom responsive editorial pages',
          'Smooth scroll animations and interactive UI components',
          'Blazing-fast load times targeting 95+ Lighthouse scores',
          'Contact & inquiry form with instant notifications',
          'Complete SEO architecture & meta tags',
          'Full source code handover & deployment to your domain',
        ],
      },
      {
        name: 'Dynamic CMS & Content Suite',
        badge: 'Most Popular',
        popular: true,
        turnaround: '2 — 3 weeks',
        description: 'Comprehensive website paired with an intuitive headless CMS, enabling your team to publish blogs, case studies, and pages independently.',
        features: [
          'Tailored Headless CMS (Sanity, Strapi, or Contentful)',
          'Dynamic blog, case study, and project showcases',
          'Instant preview mode for editorial draft workflows',
          'Global search, filtering, and category navigation',
          'Advanced interactive micro-interactions & motion specs',
          'Google Analytics 4 & conversion tracking setup',
          '30 days of post-launch tuning and content support',
        ],
      },
      {
        name: 'Growth & High-Conversion Funnel',
        badge: 'Conversion Focused',
        turnaround: '2 — 3 weeks',
        description: 'Multi-step campaign landing pages engineered to maximize conversions, capture qualified leads, and accelerate sales.',
        features: [
          'Conversion-optimized layout & persuasive typography',
          'A/B testing architecture & variant deployment',
          'Interactive lead calculators & multi-step forms',
          'Instant CRM lead forwarding & Slack / email alerts',
          'Pixel-perfect social ad tracking (Meta, Google, LinkedIn)',
          'Heatmap analytics & user session recording setup',
        ],
      },
    ],
  },

  automations: {
    id: 'automations',
    title: 'Automations',
    category: 'AI Agents · Workflows · Systems',
    color: '#FFAE97',
    headline: 'Autonomous AI agents and intelligent workflows that eliminate operational bottlenecks.',
    description:
      'We build end-to-end automation infrastructure that connects your software stack, deploys autonomous AI agents for complex business tasks, and automates repetitive data operations with precision and reliability.',
    techStack: ['Python', 'LangChain', 'OpenAI / Claude APIs', 'n8n', 'Zapier', 'PostgreSQL', 'Docker', 'Webhooks'],
    deliverables: [
      'Autonomous AI Agent Architecture & Multi-Agent Pipelines',
      'Multi-Platform API, Webhook & Database Synchronizations',
      'Automated Document Extraction, Parsing & Lead Enrichment',
      'Intelligent Customer Support & Dispatch Automation Bots',
      'CRM, ERP & Billing Workflow Trigger Systems',
      'Automated Error Handling, Fallbacks & Alerting',
      'Custom Python Background Daemons & Scheduled Workers',
      'Self-Hosted or Cloud-Native Secure Execution Environments',
    ],
    solutions: [
      {
        name: 'Intelligent Workflow Automation',
        badge: 'Immediate Efficiency',
        turnaround: '1 — 2 weeks',
        description: 'Connect disparate apps and eliminate manual data entry with robust, fault-tolerant webhook workflows and instant notifications.',
        features: [
          'Multi-app workflow mapping & webhook triggers',
          'Automated lead intake, qualification, and routing',
          'CRM, Slack, and email bi-directional synchronization',
          'Document parsing and invoice data extraction',
          'Automated error notifications and replay queues',
          'Comprehensive workflow documentation & team handover',
        ],
      },
      {
        name: 'Autonomous AI Agent System',
        badge: 'Next-Gen Operations',
        popular: true,
        turnaround: '3 — 5 weeks',
        description: 'Deploy specialized AI agents capable of reasoning, reading internal documents, making decisions, and executing multi-step business tasks.',
        features: [
          'Custom LLM agent architecture with tool-calling capabilities',
          'Internal knowledge base & document retrieval (RAG)',
          'Automated customer support or sales triage agents',
          'Structured JSON extraction from unstructured documents',
          'Human-in-the-loop review and approval guardrails',
          'Full observability, prompt tracking, and safety filters',
          '60 days of continuous model tuning and hypercare',
        ],
      },
      {
        name: 'Enterprise Automation Retainer',
        badge: 'Ongoing Scaling',
        turnaround: 'Continuous delivery',
        description: 'A dedicated automation engineering partner to continuously audit, build, optimize, and maintain automated pipelines across your company.',
        features: [
          'Ongoing business process automation audits',
          'Custom integration bridges for internal software',
          'Proactive webhook uptime and rate limit monitoring',
          'Security hardening and token rotation routines',
          'Dedicated senior automation engineer on call',
          'Flexible monthly cadence with zero long-term lock-in',
        ],
      },
    ],
  },
};

export default function ServicesPage() {
  const { serviceSlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialService = serviceSlug || searchParams.get('service') || 'web-applications';
  const [selectedServiceId, setSelectedServiceId] = useState(
    SERVICES_CATALOG[initialService] ? initialService : 'web-applications'
  );

  const [selectedSolution, setSelectedSolution] = useState(null);

  // Quick form inquiry state
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const serviceFromUrl = serviceSlug || searchParams.get('service');
    if (serviceFromUrl && SERVICES_CATALOG[serviceFromUrl]) {
      setSelectedServiceId(serviceFromUrl);
    }
  }, [serviceSlug, searchParams]);

  const activeService = SERVICES_CATALOG[selectedServiceId] || SERVICES_CATALOG['web-applications'];

  usePageMeta({
    title: `${activeService.title} | C2B Studio (Code2Build)`,
    description: `${activeService.headline} ${activeService.description}`,
    path: `/services/${activeService.id}`,
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: activeService.title,
          serviceType: activeService.category,
          description: activeService.description,
          provider: {
            '@type': 'Organization',
            name: 'C2B Studio',
            url: 'https://c2b-studio.vercel.app/',
          },
          url: `https://c2b-studio.vercel.app/services/${activeService.id}`,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://c2b-studio.vercel.app/' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://c2b-studio.vercel.app/services' },
            { '@type': 'ListItem', position: 3, name: activeService.title, item: `https://c2b-studio.vercel.app/services/${activeService.id}` },
          ],
        },
      ],
    },
  });

  const handleSelectService = (id) => {
    setSelectedServiceId(id);
    setSelectedSolution(null);
    setSearchParams({ service: id });
  };

  const handleInquireSolution = (sol) => {
    setSelectedSolution(sol);
    // Smooth scroll down to inquiry section
    const el = document.getElementById('service-inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const leadPayload = {
      name: formState.name,
      phone: formState.phone,
      email: formState.email,
      service: activeService.title,
      solutionSelected: selectedSolution ? selectedSolution.name : 'General Capabilities Inquiry',
      message: formState.message || `Project inquiry regarding ${activeService.title} - ${selectedSolution ? selectedSolution.name : 'Capabilities review'}`,
      timestamp: new Date().toISOString(),
      recipient: 'hello.c2bstudio@gmail.com',
    };

    // 1. Safeguard: store lead in localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('c2b_studio_leads') || '[]');
      existing.unshift(leadPayload);
      localStorage.setItem('c2b_studio_leads', JSON.stringify(existing));
    } catch {
      // ignore
    }

    // 2. Direct Web3Forms delivery to hello.c2bstudio@gmail.com
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || 'c3bca1c8-600d-4ebf-ab37-576296b040c7';
    if (accessKey) {
      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `Service Inquiry: ${formState.name} - ${activeService.title} (${selectedSolution ? selectedSolution.name : 'Custom Scope'})`,
            from_name: 'C2B Studio Services Portal',
            ...leadPayload,
          }),
        });
      } catch {
        // network fallback
      }
    }

    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', phone: '', email: '', message: '' });
      setSelectedSolution(null);
    }, 6000);
  };

  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] text-white selection:bg-coral selection:text-white relative overflow-x-hidden font-sans">
      
      {/* Background Luminous Light Stream */}
      <LightStreamBackground isVisible={true} />

      {/* =========================================================================
          TOP NAVIGATION BAR
         ========================================================================= */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 px-5 sm:px-10 flex items-center justify-between bg-[#0B0B0B]/75 text-white/90 backdrop-blur-xl border-b border-white/10">
        
        {/* Brand Logo -> Back to Home */}
        <Link to="/" className="flex items-center gap-2 group" title="Return to Home">
          <img
            src="/assets/images/c23-studio-orange-vector-logo.png"
            alt="C2B Studio"
            className="w-[115px] sm:w-[130px] md:w-[140px] h-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 sm:gap-8">
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs lg:text-sm font-medium text-white/80">
            <Link to="/" className="hover:text-coral transition-colors flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <Link to="/projects" className="hover:text-coral transition-colors">
              Selected Works
            </Link>
            <Link to="/" state={{ scrollTo: 'approach' }} className="hover:text-coral transition-colors">
              Our Process
            </Link>
            <Link to="/" state={{ scrollTo: 'about' }} className="hover:text-coral transition-colors">
              About
            </Link>
          </nav>

          <Link
            to="/"
            state={{ scrollTo: 'contact' }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide bg-coral hover:bg-coral-hover text-white transition-all duration-300 shadow-coral-glow hover:shadow-coral-glow-lg active:scale-[0.98] select-none"
          >
            <span>Say Hello</span>
          </Link>
        </div>
      </header>

      {/* =========================================================================
          MAIN PAGE CONTENT
         ========================================================================= */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-20 flex flex-col gap-14 sm:gap-20">
        
        {/* Header Intro */}
        <div className="flex flex-col gap-5 sm:gap-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none">
            <span>OUR DISCIPLINES &amp; ARCHITECTURAL CAPABILITIES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/95 tracking-tight leading-[1.08]">
            Specialized Engineering &amp;<br />
            Digital Solutions.
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl">
            We partner with visionary founders and forward-thinking enterprises to build robust, scalable software. Explore our core service capabilities and specialized solution frameworks below.
          </p>
        </div>

        {/* =========================================================================
            5 SERVICE DISCIPLINE SWITCHER TABS
           ========================================================================= */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-[#141418]/80 border border-white/10 max-w-full overflow-x-auto scrollbar-none">
          {Object.values(SERVICES_CATALOG).map((srv) => {
            const isSelected = srv.id === selectedServiceId;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => handleSelectService(srv.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer select-none whitespace-nowrap ${
                  isSelected
                    ? 'bg-coral text-white shadow-coral-glow font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{srv.title}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            ACTIVE SERVICE DETAIL HERO CARD
           ========================================================================= */}
        <div className="w-full rounded-2xl sm:rounded-3xl bg-[#121214]/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.55)] flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-14">
          
          {/* Left Narrative */}
          <div className="flex flex-col gap-4 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-coral font-medium">
              <span>{activeService.category}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight">
              {activeService.headline}
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
              {activeService.description}
            </p>

            {/* Tech Stack Pills */}
            <div className="pt-2 flex flex-col gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                Technologies &amp; Architecture
              </span>
              <div className="flex flex-wrap gap-2">
                {activeService.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Capabilities Grid */}
          <div className="flex flex-col gap-3 w-full lg:max-w-md pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-10">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              Capabilities &amp; Deliverables
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
              {activeService.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-coral mt-1.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================================
            3 SPECIALIZED SOLUTION FRAMEWORKS FOR ACTIVE SERVICE
           ========================================================================= */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
              {activeService.title} Solutions &amp; Engagement Scopes
            </h3>
            <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
              Tailored scopes designed around your product milestones
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {activeService.solutions.map((solution, idx) => {
              const isSelected = selectedSolution && selectedSolution.name === solution.name;

              return (
                <div
                  key={idx}
                  className={`relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    solution.popular
                      ? 'bg-[#151519] border-2 border-coral shadow-[0_20px_50px_rgba(250,69,1,0.15)] -translate-y-1'
                      : 'bg-[#121214]/80 border border-white/10 hover:border-white/20 shadow-xl'
                  }`}
                >
                  {/* Badge */}
                  {solution.badge && (
                    <div className="absolute -top-3 left-6">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold ${
                          solution.popular
                            ? 'bg-coral text-white shadow-coral-glow'
                            : 'bg-white/10 text-zinc-300 border border-white/10'
                        }`}
                      >
                        {solution.badge}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col gap-4">
                    {/* Solution Title */}
                    <div className="pt-2">
                      <h4 className="text-xl font-medium text-white tracking-tight">
                        {solution.name}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        {solution.description}
                      </p>
                    </div>

                    {/* Turnaround speed */}
                    <div className="py-2.5 border-y border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-coral" />
                        <span>Timeline:</span>
                      </div>
                      <span className="text-white font-medium">{solution.turnaround}</span>
                    </div>

                    {/* Feature Bullets */}
                    <div className="flex flex-col gap-2.5 pt-1">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 font-semibold">
                        Core Inclusions
                      </span>
                      {solution.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300 leading-snug">
                          <Check className="w-3.5 h-3.5 text-coral mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="pt-6 mt-6 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => handleInquireSolution(solution)}
                      className={`w-full py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                        solution.popular || isSelected
                          ? 'bg-coral text-white hover:bg-white hover:text-black shadow-coral-glow'
                          : 'bg-white/10 text-white hover:bg-white hover:text-black border border-white/10'
                      }`}
                    >
                      <span>Inquire About This Solution</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            INQUIRY FORM DIRECTLY ON SERVICES PAGE
           ========================================================================= */}
        <div
          id="service-inquiry-form"
          className="w-full rounded-2xl sm:rounded-3xl bg-[#121214]/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.6)] scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Prompt */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">
                START A CONVERSATION
              </span>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight">
                Discuss your project roadmap with our team.
              </h3>

              <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                Selected Discipline: <strong className="text-white">{activeService.title}</strong>
                {selectedSolution && (
                  <span> — Framework: <strong className="text-coral">{selectedSolution.name}</strong></span>
                )}
                . Send us your requirements and we will reply within 24 hours with architectural recommendations, scope outlines, and delivery schedules.
              </p>

              <div className="pt-2 flex flex-col gap-2 text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-coral" />
                  <span>Call / WhatsApp: +91 93619 06840</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-coral" />
                  <span>Email: hello.c2bstudio@gmail.com</span>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center gap-3 bg-[#18181c] rounded-2xl border border-white/10 p-8">
                  <div className="w-12 h-12 rounded-full bg-coral/10 text-coral flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-normal text-white tracking-tight">
                    Inquiry Received Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
                    Thank you for reaching out. We will review your project requirements for <strong>{activeService.title}</strong> and connect with you shortly at {formState.email || 'your email'}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Work Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Project Goals or Specific Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder={`Tell us about your project, timeline, or any specific requirements for ${activeService.title}...`}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all resize-none min-h-[90px]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-75 disabled:cursor-wait"
                  >
                    <span>{isSubmitting ? 'Sending inquiry...' : `Inquire for ${activeService.title}`}</span>
                    {!isSubmitting && <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
