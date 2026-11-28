import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const servicesData = [
  {
    id: 'web-applications',
    title: 'Web Applications',
    category: 'Full-Stack · Scalable Platforms',
    bg: '#FA4501', // Vibrant signature Coral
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
    title: 'Mobile App Development',
    category: 'iOS · Android · Cross-Platform',
    bg: '#FB581F', // Cohesive warm coral tone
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
    title: 'SaaS',
    category: 'Multi-Tenant · Cloud Products',
    bg: '#FC6C3C', // Balanced warm coral tone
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
    title: 'CRM & ERP',
    category: 'Enterprise · Systems · Workflows',
    bg: '#FD784F', // Warm coral tone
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
    title: 'Websites',
    category: 'Brand Experience · High Performance',
    bg: '#FE8A69', // Gentle warm coral tone
    description:
      'Editorial, high-impact marketing websites engineered with sub-second speeds, bespoke micro-interactions, and 95+ Core Web Vitals.',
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
    title: 'Automations',
    category: 'AI Agents · Workflows · Systems',
    bg: '#FFAE97', // Softest luminous coral tone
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

/**
 * Scroll-Driven Sticky Stacked Cards Services Section
 * - Viewport isolation: Sits cleanly below the About page fold
 * - Sticky Header: "SERVICES" tag and "Transforming visions into captivating digital experiences."
 *   headline remain pinned in the viewport below the navbar throughout the entire sequence.
 * - Cards lock below the headline sequentially from bottom to top one by one.
 * - Collaboration Prompt appears in place after the final card docks, with tight, balanced spacing.
 */
export default function Services() {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) {
            ticking = false;
            return;
          }
          const rect = containerRef.current.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const stickyTop = window.innerWidth >= 640 ? 76 : 60;
          const totalDistance = rect.height - windowHeight;
          const currentDistance = stickyTop - rect.top;
          const p = Math.max(0, Math.min(1, currentDistance / totalDistance));
          setProgress(p);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sequential bottom-to-top card entry for 6 services:
  // Card 0: resting below headline from the start
  // Card 1: rises during progress 0.00 -> 0.22
  // Card 2: begins rising at 0.16 -> 0.38
  // Card 3: begins rising at 0.32 -> 0.54
  // Card 4: begins rising at 0.48 -> 0.70
  // Card 5: begins rising at 0.64 -> 0.86
  // Collaboration prompt appears when progress >= 0.86
  const getCardTransform = (index) => {
    if (index === 0) return 'translate3d(0, 0, 0)';

    let p = 0;
    if (index === 1) {
      p = Math.min(1, Math.max(0, progress / 0.22));
    } else if (index === 2) {
      p = Math.min(1, Math.max(0, (progress - 0.16) / 0.22));
    } else if (index === 3) {
      p = Math.min(1, Math.max(0, (progress - 0.32) / 0.22));
    } else if (index === 4) {
      p = Math.min(1, Math.max(0, (progress - 0.48) / 0.22));
    } else if (index === 5) {
      p = Math.min(1, Math.max(0, (progress - 0.64) / 0.22));
    }

    if (p >= 1) return 'translate3d(0, 0, 0)';
    // Rises from 100vh below up to 0
    const yVh = (1 - p) * 100;
    return `translate3d(0, ${yVh}vh, 0)`;
  };

  return (
    <section
      id="services"
      className="relative w-full bg-transparent text-white pt-2 sm:pt-4 pb-16 sm:pb-28 px-4 sm:px-8 lg:px-16 transition-colors duration-500 overflow-visible"
    >
      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Scroll Stage Container: 250vh-270vh height drives clean sequential stacking across 6 services */}
        <div
          ref={containerRef}
          className="relative w-full h-[250vh] sm:h-[270vh]"
        >
          {/* Sticky Stage: Contains the Heading AND the Cards so the Heading stays pinned in the viewport */}
          <div className="services-stage sticky top-[60px] sm:top-[76px] w-full">
            {/* Sticky Section Header: Stays locked in viewport above cards */}
            <div className="flex flex-col mb-4 sm:mb-6">
              <span className="text-xs sm:text-[13px] font-mono font-bold tracking-[0.2em] uppercase text-coral select-none mb-[44px] xs:mb-[48px] lg:mb-3.5">
                SERVICES
              </span>

              <h2 className="text-lg xs:text-xl sm:text-3xl lg:text-[34px] font-normal tracking-tight text-white uppercase leading-[1.14] max-w-4xl">
                Transforming visions into captivating digital experiences.
              </h2>
            </div>

            {/* Cards Stage Container: Positioned directly below the headline */}
            <div className="relative w-full h-[600px] xs:h-[610px] sm:h-[570px] lg:h-[640px]">
              {servicesData.map((service, index) => {
                return (
                  <div
                    key={service.id}
                    className="absolute left-0 right-0 lg:max-w-[1040px] xl:max-w-[1060px] lg:mx-auto rounded-2xl sm:rounded-3xl border border-black/10 shadow-[0_-12px_28px_rgba(0,0,0,0.18)] px-4 xs:px-6 sm:px-10 lg:px-12 pt-3 sm:pt-4 lg:pt-6 pb-3.5 sm:pb-6 lg:pb-8 lg:min-h-[250px] transition-transform duration-75 ease-out will-change-transform"
                    style={{
                      backgroundColor: service.bg,
                      top: `calc(var(--card-top, ${index * 38}px))`,
                      zIndex: index + 10,
                      transform: getCardTransform(index),
                    }}
                  >
                    {/* Card Top Tab Header: Stays 100% visible and unclipped when stacked */}
                    <div className="w-full flex items-center justify-between pb-2 sm:pb-2.5 border-b border-[#111111]/15">
                      <h3 className="text-base sm:text-xl lg:text-[22px] font-normal tracking-wide uppercase text-[#111111] whitespace-nowrap">
                        {service.title}
                      </h3>

                      <span className="hidden sm:inline-block text-[11px] sm:text-xs font-normal tracking-wider text-[#111111]/65 uppercase">
                        {service.category}
                      </span>
                    </div>

                    {/* Card Body: Narrative & Sub-Services List */}
                    <div className="pt-2.5 sm:pt-3.5 grid grid-cols-1 lg:grid-cols-12 gap-2.5 sm:gap-5 lg:gap-14 items-start">
                      {/* Left Column: Description & Action Link (Desktop) */}
                      <div className="lg:col-span-6 flex flex-col justify-between">
                        <div>
                          <p className="text-xs sm:text-sm text-[#111111]/85 font-normal leading-relaxed mb-2 sm:mb-3.5 max-w-lg">
                            {service.description}
                          </p>
                        </div>

                        {/* Desktop Action Link: Kept in left column */}
                        <Link
                          to={`/services?service=${service.id}`}
                          className="hidden lg:inline-flex items-center gap-1.5 text-xs font-mono text-[#111111] hover:text-black transition-colors group/cta uppercase tracking-[0.18em] select-none font-normal"
                        >
                          <span>Explore {service.title}</span>
                          <span className="transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-0.5">
                            ↗
                          </span>
                        </Link>
                      </div>

                      {/* Right Column: Sub-Services as clean rows + Mobile Action Link */}
                      <div className="lg:col-span-6 flex flex-col">
                        <div className="mb-1 hidden xs:block">
                          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase text-[#0B0B0B]/90">
                            Capabilities &amp; Deliverables
                          </span>
                        </div>

                        {/* Clean rows without any pill, border, or background container */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 sm:gap-y-1.5">
                          {service.deliverables.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 text-[11px] sm:text-xs text-[#0B0B0B] font-medium"
                            >
                              <span className="w-1 h-1 rounded-full bg-[#0B0B0B]/60 flex-shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        {/* Mobile Action Link: Placed AFTER the services deliverables with generous spacing */}
                        <div className="mt-3 xs:mt-3.5 sm:mt-4 pt-1 lg:hidden">
                          <Link
                            to={`/services?service=${service.id}`}
                            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono text-[#111111] hover:text-black transition-colors group/cta uppercase tracking-[0.18em] select-none font-medium"
                          >
                            <span>Explore {service.title}</span>
                            <span className="transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-0.5">
                              ↗
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Collaboration Prompt: Appears in place right after the final card docks, below Card 6 with clean, generous spacing and zero overlap */}
              <div
                className={`absolute left-0 right-0 lg:max-w-[1040px] xl:max-w-[1060px] lg:mx-auto transition-all duration-500 ease-out ${
                  progress >= 0.86
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
                style={{
                  top: 'calc(var(--prompt-top, 485px))',
                  zIndex: 25,
                }}
              >
                <div className="w-full pt-3 sm:pt-3.5 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] sm:text-[11px] font-mono font-normal uppercase tracking-[0.2em] text-white/60 mb-0.5">
                      HAVE A VISION IN MIND?
                    </span>
                    <p className="text-sm sm:text-base lg:text-lg font-normal text-white leading-snug">
                      Let&apos;s build something extraordinary together.
                    </p>
                  </div>

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-lg bg-white text-[#0B0B0B] hover:bg-coral hover:text-white font-medium text-xs sm:text-sm tracking-wide shadow-md hover:shadow-coral-glow transition-all duration-300 active:scale-[0.98] select-none flex-shrink-0"
                  >
                    <span>Explore All Services</span>
                    <span className="text-sm">↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded CSS for responsive card top tab offsets & prompt placement */}
        <style>{`
          .services-stage {
            --prompt-top: 485px;
          }
          .services-stage > div:nth-child(2) > div:nth-child(1) { --card-top: 0px; }
          .services-stage > div:nth-child(2) > div:nth-child(2) { --card-top: 32px; }
          .services-stage > div:nth-child(2) > div:nth-child(3) { --card-top: 64px; }
          .services-stage > div:nth-child(2) > div:nth-child(4) { --card-top: 96px; }
          .services-stage > div:nth-child(2) > div:nth-child(5) { --card-top: 128px; }
          .services-stage > div:nth-child(2) > div:nth-child(6) { --card-top: 160px; }

          @media (min-width: 640px) {
            .services-stage {
              --prompt-top: 495px;
            }
            .services-stage > div:nth-child(2) > div:nth-child(1) { --card-top: 0px; }
            .services-stage > div:nth-child(2) > div:nth-child(2) { --card-top: 44px; }
            .services-stage > div:nth-child(2) > div:nth-child(3) { --card-top: 88px; }
            .services-stage > div:nth-child(2) > div:nth-child(4) { --card-top: 132px; }
            .services-stage > div:nth-child(2) > div:nth-child(5) { --card-top: 176px; }
            .services-stage > div:nth-child(2) > div:nth-child(6) { --card-top: 220px; }
          }

          @media (min-width: 1024px) {
            .services-stage {
              --prompt-top: 550px;
            }
            .services-stage > div:nth-child(2) > div:nth-child(1) { --card-top: 0px; }
            .services-stage > div:nth-child(2) > div:nth-child(2) { --card-top: 48px; }
            .services-stage > div:nth-child(2) > div:nth-child(3) { --card-top: 96px; }
            .services-stage > div:nth-child(2) > div:nth-child(4) { --card-top: 144px; }
            .services-stage > div:nth-child(2) > div:nth-child(5) { --card-top: 192px; }
            .services-stage > div:nth-child(2) > div:nth-child(6) { --card-top: 240px; }
          }
        `}</style>
      </div>
    </section>
  );
}
