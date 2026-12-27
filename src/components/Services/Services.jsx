import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

// Tech logos (Simple Icons, CC0). Dark brand colours are shown light so they read on the dark card.
const TECH = {
  react: ['React', '#61DAFB'],
  reactnative: ['React Native', '#61DAFB', 'react'],
  nextdotjs: ['Next.js', '#FFFFFF'],
  nodedotjs: ['Node.js', '#5FA04E'],
  typescript: ['TypeScript', '#3178C6'],
  postgresql: ['PostgreSQL', '#4169E1'],
  docker: ['Docker', '#2496ED'],
  expo: ['Expo', '#FFFFFF'],
  firebase: ['Firebase', '#FFCA28'],
  apple: ['App Store', '#FFFFFF'],
  googleplay: ['Google Play', '#34A853'],
  stripe: ['Stripe', '#635BFF'],
  supabase: ['Supabase', '#3FCF8E'],
  vercel: ['Vercel', '#FFFFFF'],
  prisma: ['Prisma', '#FFFFFF'],
  redis: ['Redis', '#FF4438'],
  mongodb: ['MongoDB', '#47A248'],
  googlesheets: ['Google Sheets', '#34A853'],
  vite: ['Vite', '#A855F7'],
  tailwindcss: ['Tailwind CSS', '#06B6D4'],
  threedotjs: ['Three.js', '#FFFFFF'],
  framer: ['Framer Motion', '#0099FF'],
  n8n: ['n8n', '#EA4B71'],
  anthropic: ['Claude AI', '#D97757'],
  zapier: ['Zapier', '#FF4F00'],
  make: ['Make', '#A855F7'],
  whatsapp: ['WhatsApp', '#25D366'],
  googleappsscript: ['Apps Script', '#4285F4'],
};

function TechLogo({ id, compact }) {
  const [name, color, file = id] = TECH[id];
  const mask = `url(/assets/tech/${file}.svg) center / contain no-repeat`;
  return (
    <li className="flex items-center gap-2.5 min-w-0" title={name}>
      <span
        aria-hidden="true"
        className="block flex-shrink-0 w-[18px] h-[18px] lg:w-5 lg:h-5"
        style={{ background: color, WebkitMask: mask, mask }}
      />
      <span className={compact ? 'sr-only' : 'text-[13px] text-white/65 truncate'}>{name}</span>
    </li>
  );
}

const servicesData = [
  {
    id: 'web-applications',
    stack: ['react', 'nextdotjs', 'nodedotjs', 'typescript', 'postgresql', 'docker'],
    tag: 'Popular',
    image: '/assets/images/services/web-applications.webp',
    imageAlt: 'A laptop showing source code on a desk',
    title: 'Web Applications',
    category: 'Full-Stack · Scalable Platforms',
    description:
      'Engineering resilient, high-speed web applications with cloud-native backends and fluid, interactive user experiences.',
    deliverables: [
      'Full-Stack Architecture (React / Next.js)',
      'Custom Dashboards & Client Portals',
      'Secure Auth & Role-Based Access',
      'High-Throughput REST & GraphQL APIs',
      'Database Modeling & Cloud Infrastructure',
    ],
  },
  {
    id: 'mobile-apps',
    stack: ['reactnative', 'expo', 'firebase', 'typescript', 'apple', 'googleplay'],
    tag: 'iOS · Android',
    image: '/assets/images/services/mobile-apps.webp',
    imageAlt: 'A hand holding a smartphone beside a coffee cup',
    title: 'Mobile App Development',
    category: 'iOS · Android · Cross-Platform',
    description:
      'Crafting fluid cross-platform mobile apps with native feel, 60fps animations, offline resilience, and hardware integrations.',
    deliverables: [
      'React Native & Expo Ecosystem',
      'iOS & Android Cross-Platform Apps',
      'Offline-First Data Synchronization',
      'Push Notifications & Device APIs',
      'App Store & Google Play Launch',
    ],
  },
  {
    id: 'saas',
    stack: ['nextdotjs', 'stripe', 'supabase', 'postgresql', 'redis', 'vercel'],
    tag: 'Cloud',
    image: '/assets/images/services/saas.webp',
    imageAlt: 'A laptop showing an analytics dashboard',
    title: 'SaaS',
    category: 'Multi-Tenant · Cloud Products',
    description:
      'Architecting complete software-as-a-service products built for scale, automated billing, team workspaces, and high retention.',
    deliverables: [
      'Multi-Tenant Data Architecture',
      'Subscription Billing & Stripe Gateways',
      'Workspace & Team Management',
      'Webhook Engines & Developer APIs',
      'High-Availability Cloud Hosting',
    ],
  },
  {
    id: 'crm-erp',
    stack: ['react', 'nodedotjs', 'prisma', 'postgresql', 'mongodb', 'googlesheets'],
    tag: 'Enterprise',
    image: '/assets/images/services/crm-erp.webp',
    imageAlt: 'A team working together on laptops at a shared table',
    title: 'CRM & ERP',
    category: 'Enterprise · Systems · Workflows',
    description:
      'Custom management software and unified business operating systems that eliminate manual overhead and streamline execution.',
    deliverables: [
      'Custom CRM & Pipeline Tracking',
      'ERP & Inventory Management Systems',
      'Automated Invoicing & Audit Trails',
      'Internal Operations Dashboards',
      'Bi-Directional Third-Party Sync',
    ],
  },
  {
    id: 'websites',
    stack: ['react', 'vite', 'tailwindcss', 'threedotjs', 'framer', 'vercel'],
    tag: 'Brand',
    image: '/assets/images/services/websites.webp',
    imageAlt: 'A desktop computer on a dark desk',
    title: 'Websites',
    category: 'Brand Experience · High Performance',
    description:
      'Editorial, high-impact marketing websites engineered with sub-second speeds, bespoke micro-interactions, and 90+ Core Web Vitals.',
    deliverables: [
      'High-Performance Brand Websites',
      'Interactive 3D & Micro-Animations',
      'Headless CMS & Dynamic Content',
      'Technical SEO & OpenGraph Architecture',
      'Sub-Second Global Edge Delivery',
    ],
  },
  {
    id: 'automations',
    stack: ['n8n', 'anthropic', 'zapier', 'make', 'whatsapp', 'googleappsscript'],
    tag: 'AI Agents · Workflows',
    image: '/assets/images/services/automations.webp',
    imageAlt: 'Glowing optical fibre cables on a dark surface',
    title: 'AI Agents & Automations',
    category: 'AI Agents · Workflows · Systems',
    description:
      'AI agents that answer, qualify and act for your business, and workflows that connect your tools and take repetitive work off your team.',
    deliverables: [
      'Autonomous AI Agents & Decision Pipelines',
      'Multi-Tool API & Webhook Integrations',
      'Automated Document & Lead Routing',
      'CRM, ERP & Database Synchronization',
      'Custom Background Bots & Event Triggers',
    ],
  },
];
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Scroll-driven 3D cylinder carousel.
 * The section pins for a few screens of scrolling; scroll progress turns the
 * cylinder, so the front card faces the viewer and its neighbours curve away
 * round the ring. Dots jump the page to the matching scroll point.
 */
export default function Services() {
  const containerRef = useRef(null);
  const cardRefs = useRef([]);
  const targetRef = useRef(0);
  const currentRef = useRef(0);
  const [active, setActive] = useState(0);
  const ringRef = useRef(null);
  const [radius, setRadius] = useState(500);
  const count = servicesData.length;
  const step = 360 / count;

  // Cylinder radius from the card width, so neighbouring cards sit edge to edge with a small gap.
  useEffect(() => {
    const onResize = () => {
      const w = ringRef.current ? ringRef.current.offsetWidth : 420;
      const gap = window.innerWidth < 640 ? 14 : 28;
      setRadius(Math.round((w / 2 + gap) / Math.tan(Math.PI / count)));
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [count]);

  // Scroll position -> carousel position (0 .. count-1), eased each frame.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;

    const readScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
      targetRef.current = p * (count - 1);
    };

    const paint = () => {
      const pos = currentRef.current;
      if (ringRef.current) {
        ringRef.current.style.transform = `translateZ(${-radius}px) rotateY(${-pos * step}deg)`;
      }
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        // Signed distance from the front, wrapped round the cylinder (-count/2 .. count/2).
        let d = (((i - pos) % count) + count) % count;
        if (d > count / 2) d -= count;
        const ad = Math.abs(d);
        card.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`;
        card.style.opacity = String(clamp(2.2 - ad, 0, 1));
        card.style.setProperty('--dim', String(clamp(ad, 0, 1)));
        card.style.pointerEvents = ad < 0.5 ? 'auto' : 'none';
      });
      const idx = ((Math.round(pos) % count) + count) % count;
      setActive((prev) => (prev === idx ? prev : idx));
    };

    const tick = () => {
      const diff = targetRef.current - currentRef.current;
      currentRef.current = reduce || Math.abs(diff) < 0.001 ? targetRef.current : currentRef.current + diff * 0.14;
      paint();
      frame = Math.abs(targetRef.current - currentRef.current) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };

    const onScroll = () => {
      readScroll();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    readScroll();
    currentRef.current = targetRef.current;
    paint();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [count, radius, step]);

  // Dots scroll the page to the card's point in the section.
  const goTo = (index) => {
    const el = containerRef.current;
    if (!el) return;
    const i = ((index % count) + count) % count;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const total = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (total * i) / (count - 1) + 1, behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative w-full bg-transparent text-white">
      <div ref={containerRef} className="relative w-full" style={{ height: `${100 + (count - 1) * 55}vh` }}>
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col pt-[76px] sm:pt-[92px] pb-6 sm:pb-8">
          {/* Header */}
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <span className="block text-xs sm:text-[13px] font-mono font-bold tracking-[0.2em] uppercase text-coral select-none mb-2 sm:mb-3">
                SERVICES
              </span>
              <h2 className="text-lg xs:text-xl sm:text-3xl lg:text-[34px] font-normal tracking-tight text-white uppercase leading-[1.14] max-w-3xl">
                Transforming visions into captivating digital experiences.
              </h2>
            </div>
            <Link
              to="/services"
              className="hidden sm:inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-white/70 hover:text-white transition-colors group/all flex-shrink-0"
            >
              <span>All services</span>
              <span className="transition-transform duration-300 group-hover/all:translate-x-1">→</span>
            </Link>
          </div>

          {/* Carousel stage */}
          <div className="relative flex-1 min-h-0 w-full mt-4 sm:mt-6">
            <div className="absolute inset-0 flex items-center justify-center [perspective:1400px]">
              <div ref={ringRef} className="services-card-size relative [transform-style:preserve-3d] will-change-transform">
                {servicesData.map((service, i) => (
                  <article
                    key={service.id}
                    ref={(node) => (cardRefs.current[i] = node)}
                    aria-hidden={active !== i}
                    className="services-card absolute inset-0 rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#0E0E10] border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] will-change-transform flex flex-col lg:flex-row"
                  >
                    <div className="relative h-[50%] sm:h-[54%] lg:h-full lg:w-[46%] flex-shrink-0 overflow-hidden">
                      <img
                        src={service.image}
                        srcSet={`${service.image.replace('.webp', '-640.webp')} 640w, ${service.image} 1280w`}
                        sizes="(min-width: 768px) 420px, 78vw"
                        alt={service.imageAlt}
                        loading={i < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-black/45 via-transparent to-[#0E0E10]" />
                      <span className="absolute top-4 left-5 sm:top-6 sm:left-7 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.22em] text-white">
                        {service.tag}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col px-5 sm:px-8 lg:pl-8 lg:pr-10 xl:pr-12 pt-3 sm:pt-4 lg:pt-10 xl:pt-12 pb-5 sm:pb-7 lg:pb-10 xl:pb-12">
                      <h3 className="text-xl sm:text-2xl lg:text-[30px] xl:text-[34px] font-semibold tracking-tight text-white leading-tight">
                        {service.title}
                      </h3>
                      <p
                        className={`mt-2 lg:mt-3 text-[13px] sm:text-[15px] xl:text-base leading-relaxed text-white/60 line-clamp-3 ${
                          // A long title can wrap to two lines on desktop: its card shows three lines of text and three deliverables, so nothing is cut off
                          service.title.length > 18 ? '' : 'lg:line-clamp-4'
                        }`}
                      >
                        {service.description}
                      </p>
                      {/* Tech stack: logos only below lg, logos with names on desktop */}
                      <div className="mt-3 lg:mt-6">
                        <span className="hidden lg:block text-[11px] font-mono uppercase tracking-[0.2em] text-white/40 mb-3">
                          Tech stack
                        </span>
                        <ul aria-label={`${service.title} tech stack`} className="flex flex-wrap gap-x-4 gap-y-2 lg:hidden">
                          {service.stack.map((t) => (
                            <TechLogo key={t} id={t} compact />
                          ))}
                        </ul>
                        <ul aria-label={`${service.title} tech stack`} className="hidden lg:grid grid-cols-2 2xl:grid-cols-3 gap-x-5 gap-y-3.5">
                          {service.stack.map((t) => (
                            <TechLogo key={t} id={t} />
                          ))}
                        </ul>
                      </div>
                      {/* What's included: only on large, tall desktop screens where the card has room */}
                      <div className="services-includes hidden mt-7">
                        <span className="block text-[11px] font-mono uppercase tracking-[0.2em] text-white/40 mb-3">
                          What you get
                        </span>
                        <ul className="space-y-2">
                          {service.deliverables.slice(0, service.title.length > 18 ? 3 : 4).map((d) => (
                            <li key={d} className="flex items-baseline gap-3 text-[14px] text-white/65">
                              <span aria-hidden="true" className="w-3 h-px bg-coral translate-y-[-4px] flex-shrink-0" />
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <Link
                        to={`/services?service=${service.id}`}
                        tabIndex={active === i ? 0 : -1}
                        className="mt-auto pt-3 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-coral hover:text-white transition-colors group/cta self-start"
                      >
                        <span>Learn more</span>
                        <span className="transition-transform duration-300 group-hover/cta:translate-x-1">→</span>
                      </Link>
                    </div>
                    {/* Dims the cards to the side */}
                    <div
                      className="absolute inset-0 bg-[#060607] pointer-events-none"
                      style={{ opacity: 'calc(var(--dim, 0) * 0.45)' }}
                    />
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="relative z-[200] mt-4 sm:mt-6 flex flex-col items-center gap-3">
            <div className="flex items-center">
              {servicesData.map((service, i) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${service.title}`}
                  aria-current={active === i}
                  className="group relative h-6 min-w-6 flex items-center justify-center"
                >
                  {/* 24px tap area around the visible dot */}
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      active === i ? 'w-7 bg-coral' : 'w-2 bg-white/25 group-hover:bg-white/50'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .services-card-size {
          height: min(560px, calc(100svh - 300px));
          width: min(78vw, calc(min(560px, calc(100svh - 300px)) * 0.74));
        }
        @media (min-width: 640px) {
          .services-card-size {
            height: min(600px, calc(100svh - 330px));
            width: min(52vw, calc(min(600px, calc(100svh - 330px)) * 0.78));
          }
        }
        @media (min-width: 1024px) {
          .services-card-size {
            width: min(66vw, calc(min(600px, calc(100svh - 330px)) * 1.6));
          }
        }
        @media (min-width: 1280px) and (min-height: 860px) {
          .services-includes { display: block; }
        }
        .services-card { transform-origin: center center; backface-visibility: hidden; }
      `}</style>
    </section>
  );
}
