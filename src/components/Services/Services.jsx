import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    id: 'web-applications',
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
    tag: 'AI · Workflows',
    image: '/assets/images/services/automations.webp',
    imageAlt: 'Glowing optical fibre cables on a dark surface',
    title: 'Automations',
    category: 'AI Agents · Workflows · Systems',
    description:
      'Building autonomous AI workflows, intelligent bridges between software tools, and automated operational pipelines that eliminate repetitive work.',
    deliverables: [
      'Autonomous AI Agents & Decision Pipelines',
      'Multi-Tool API & Webhook Integrations',
      'Automated Document & Lead Routing',
      'CRM, ERP & Database Synchronization',
      'Custom Background Bots & Event Triggers',
    ],
  },
];
const PHOTO_CREDITS = [
  { by: 'Zuko.io', licence: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Interpreting_Ecommerce_Website_Analytics.jpg' },
  { by: 'Hustvedt', licence: 'CC BY-SA 3.0', url: 'https://commons.wikimedia.org/wiki/File:Fiber_optic_illuminated.jpg' },
];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Scroll-driven 3D cylinder carousel.
 * The section pins for a few screens of scrolling; scroll progress turns the
 * cylinder, so the front card faces the viewer and its neighbours curve away
 * round the ring. Arrows and dots jump the page to the matching scroll point.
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

  // Arrows and dots scroll the page to the card's point in the section.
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
                    className="services-card absolute inset-0 rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#0E0E10] border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] will-change-transform flex flex-col"
                  >
                    <div className="relative h-[56%] sm:h-[60%] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        loading={i < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#0E0E10]" />
                      <span className="absolute top-4 left-5 sm:top-6 sm:left-7 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.22em] text-white">
                        {service.tag}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col px-5 sm:px-8 pt-3 sm:pt-4 pb-5 sm:pb-7">
                      <h3 className="text-xl sm:text-2xl lg:text-[28px] font-semibold tracking-tight text-white leading-tight">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-[13px] sm:text-[15px] leading-relaxed text-white/60 line-clamp-3">
                        {service.description}
                      </p>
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

            {/* Arrows */}
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              aria-label="Previous service"
              className="absolute left-3 sm:left-8 lg:left-16 top-1/2 -translate-y-1/2 z-[200] w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/15 bg-[#111113]/80 backdrop-blur text-white flex items-center justify-center hover:border-white/30 hover:bg-[#1a1a1d] active:scale-95 transition disabled:opacity-30 disabled:pointer-events-none"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
            </button>
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              aria-label="Next service"
              className="absolute right-3 sm:right-8 lg:right-16 top-1/2 -translate-y-1/2 z-[200] w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/15 bg-[#111113]/80 backdrop-blur text-white flex items-center justify-center hover:border-white/30 hover:bg-[#1a1a1d] active:scale-95 transition disabled:opacity-30 disabled:pointer-events-none"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>

          {/* Dots + credits */}
          <div className="relative z-[200] mt-4 sm:mt-6 flex flex-col items-center gap-3">
            <div className="flex items-center gap-2">
              {servicesData.map((service, i) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Show ${service.title}`}
                  aria-current={active === i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active === i ? 'w-7 bg-coral' : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>
            <p className="px-4 text-center text-[10px] text-white/30">
              Photos:{' '}
              {PHOTO_CREDITS.map((c, i) => (
                <React.Fragment key={c.url}>
                  {i > 0 && ', '}
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:text-white/60 underline-offset-2 hover:underline">
                    {c.by}
                  </a>{' '}
                  ({c.licence})
                </React.Fragment>
              ))}
              , Wikimedia Commons
            </p>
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
        .services-card { transform-origin: center center; backface-visibility: hidden; }
      `}</style>
    </section>
  );
}
