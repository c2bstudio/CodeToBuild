import React, { useEffect, useRef, useState } from 'react';

const servicesData = [
  {
    id: 'design',
    title: 'Design',
    category: 'UI/UX · Branding',
    bg: '#FA4501', // Vibrant signature Coral
    description:
      'Creating thoughtful identities and digital experiences that make every interaction count.',
    deliverables: [
      'UI/UX Design',
      'Branding',
      'Creative Direction',
      'Digital Experiences',
    ],
  },
  {
    id: 'development',
    title: 'Development',
    category: 'Web · Apps · SaaS',
    bg: '#FB5E25', // Slightly reduced contrast, softer warm tone
    description:
      'Turning concepts into powerful websites, applications, and scalable digital products.',
    deliverables: [
      'Website Development',
      'Web Applications',
      'Mobile Apps',
      'SaaS',
      'Custom Software',
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    category: 'Systems · Workflows',
    bg: '#FC7A4B', // Further faded, gentle warm coral
    description:
      'Simplifying complex operations through intelligent systems and connected workflows.',
    deliverables: [
      'AI Automation',
      'CRM',
      'ERP',
      'Business Workflows',
      'API Integrations',
    ],
  },
  {
    id: 'digital-growth',
    title: 'Digital Growth',
    category: 'Marketing · Positioning',
    bg: '#FD9671', // Softest faded coral tone
    description:
      'Building stronger digital presence and creating meaningful opportunities for growth.',
    deliverables: [
      'Digital Marketing',
      'SEO',
      'Landing Pages',
      'Digital Positioning',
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

  // Sequential bottom-to-top card entry:
  // Card 0: resting below headline from the start
  // Card 1: rises from off-screen bottom during progress 0.00 -> 0.38
  // Card 2: begins rising smoothly as Card 1 settles during progress 0.24 -> 0.64 (no empty dead space)
  // Card 3: begins rising smoothly as Card 2 settles during progress 0.50 -> 0.88 (no empty dead space)
  const getCardTransform = (index) => {
    if (index === 0) return 'translate3d(0, 0, 0)';

    let p = 0;
    if (index === 1) {
      p = Math.min(1, Math.max(0, progress / 0.38));
    } else if (index === 2) {
      p = Math.min(1, Math.max(0, (progress - 0.24) / 0.40));
    } else if (index === 3) {
      p = Math.min(1, Math.max(0, (progress - 0.50) / 0.38));
    }

    if (p >= 1) return 'translate3d(0, 0, 0)';
    // Rises from 100vh below up to 0
    const yVh = (1 - p) * 100;
    return `translate3d(0, ${yVh}vh, 0)`;
  };

  return (
    <section
      id="services"
      className="relative w-full bg-transparent text-white pt-8 sm:pt-16 lg:pt-20 pb-16 sm:pb-28 px-4 sm:px-8 lg:px-16 transition-colors duration-500 overflow-visible"
    >
      <div className="w-full max-w-7xl mx-auto relative z-10">
        {/* Scroll Stage Container: 185vh height drives clean sequential stacking */}
        <div
          ref={containerRef}
          className="relative w-full h-[180vh] sm:h-[195vh]"
        >
          {/* Sticky Stage: Contains the Heading AND the Cards so the Heading stays pinned in the viewport */}
          <div className="services-stage sticky top-[60px] sm:top-[76px] w-full">
            {/* Sticky Section Header: Stays locked in viewport above cards */}
            <div className="flex flex-col mb-4 sm:mb-6">
              <span className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-coral select-none mb-[44px] xs:mb-[48px] lg:mb-3.5">
                SERVICES
              </span>

              <h2 className="text-lg xs:text-xl sm:text-3xl lg:text-[34px] font-medium tracking-tight text-white uppercase leading-[1.14] max-w-4xl">
                Transforming visions into captivating digital experiences.
              </h2>
            </div>

            {/* Cards Stage Container: Positioned directly below the headline */}
            <div className="relative w-full h-[530px] xs:h-[540px] sm:h-[510px] lg:h-[575px]">
              {servicesData.map((service, index) => {
                return (
                  <div
                    key={service.id}
                    className="absolute left-0 right-0 lg:max-w-[1040px] xl:max-w-[1060px] lg:mx-auto rounded-2xl sm:rounded-3xl border border-black/10 shadow-[0_-12px_28px_rgba(0,0,0,0.18)] px-4 xs:px-6 sm:px-10 lg:px-12 pt-3 sm:pt-4 lg:pt-6 pb-3.5 sm:pb-6 lg:pb-8 lg:min-h-[250px] transition-transform duration-75 ease-out will-change-transform"
                    style={{
                      backgroundColor: service.bg,
                      top: `calc(var(--card-top, ${index * 42}px))`,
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
                        <a
                          href="#contact"
                          className="hidden lg:inline-flex items-center gap-1.5 text-xs text-[#111111] hover:text-black transition-colors group/cta uppercase tracking-wider select-none font-normal"
                        >
                          <span>Inquire about {service.title}</span>
                          <span className="transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-0.5">
                            ↗
                          </span>
                        </a>
                      </div>

                      {/* Right Column: Sub-Services as clean rows + Mobile Action Link */}
                      <div className="lg:col-span-6 flex flex-col">
                        <div className="mb-1 hidden xs:block">
                          <span className="text-[10px] sm:text-[11px] font-normal tracking-[0.18em] uppercase text-[#111111]/55">
                            Capabilities & Deliverables
                          </span>
                        </div>

                        {/* Clean rows without any pill, border, or background container */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 sm:gap-y-1.5">
                          {service.deliverables.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-2 text-[11px] sm:text-xs text-[#111111]/75 font-normal"
                            >
                              <span className="w-1 h-1 rounded-full bg-[#111111]/35 flex-shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>

                        {/* Mobile Action Link: Placed AFTER the services deliverables with generous spacing */}
                        <div className="mt-3 xs:mt-3.5 sm:mt-4 pt-1 lg:hidden">
                          <a
                            href="#contact"
                            className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs text-[#111111] hover:text-black transition-colors group/cta uppercase tracking-wider select-none font-medium"
                          >
                            <span>Inquire about {service.title}</span>
                            <span className="transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-0.5">
                              ↗
                            </span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Collaboration Prompt: Appears in place right after the final card docks, below Card 4 with clean, generous spacing and zero overlap */}
              <div
                className={`absolute left-0 right-0 lg:max-w-[1040px] xl:max-w-[1060px] lg:mx-auto transition-all duration-500 ease-out ${
                  progress >= 0.88
                    ? 'opacity-100 translate-y-0 pointer-events-auto'
                    : 'opacity-0 translate-y-2 pointer-events-none'
                }`}
                style={{
                  top: 'calc(var(--prompt-top, 415px))',
                  zIndex: 25,
                }}
              >
                <div className="w-full pt-3 sm:pt-3.5 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 sm:gap-6">
                  <div className="flex flex-col">
                    <span className="text-[10px] sm:text-[11px] font-normal uppercase tracking-[0.2em] text-white/60 mb-0.5">
                      HAVE A VISION IN MIND?
                    </span>
                    <p className="text-sm sm:text-base lg:text-lg font-normal text-white leading-snug">
                      Let&apos;s build something extraordinary together.
                    </p>
                  </div>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-2 sm:py-2.5 rounded-lg bg-white text-[#0B0B0B] hover:bg-coral hover:text-white font-medium text-xs sm:text-sm tracking-wide shadow-md hover:shadow-coral-glow transition-all duration-300 active:scale-[0.98] select-none flex-shrink-0"
                  >
                    <span>Discuss Your Project</span>
                    <span className="text-sm">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded CSS for responsive card top tab offsets & prompt placement */}
        <style>{`
          .services-stage {
            --prompt-top: 415px;
          }
          .services-stage > div:nth-child(2) > div:nth-child(1) { --card-top: 0px; }
          .services-stage > div:nth-child(2) > div:nth-child(2) { --card-top: 42px; }
          .services-stage > div:nth-child(2) > div:nth-child(3) { --card-top: 84px; }
          .services-stage > div:nth-child(2) > div:nth-child(4) { --card-top: 126px; }

          @media (min-width: 640px) {
            .services-stage {
              --prompt-top: 410px;
            }
            .services-stage > div:nth-child(2) > div:nth-child(1) { --card-top: 0px; }
            .services-stage > div:nth-child(2) > div:nth-child(2) { --card-top: 60px; }
            .services-stage > div:nth-child(2) > div:nth-child(3) { --card-top: 120px; }
            .services-stage > div:nth-child(2) > div:nth-child(4) { --card-top: 180px; }
          }

          @media (min-width: 1024px) {
            .services-stage {
              --prompt-top: 475px;
            }
            .services-stage > div:nth-child(2) > div:nth-child(1) { --card-top: 0px; }
            .services-stage > div:nth-child(2) > div:nth-child(2) { --card-top: 65px; }
            .services-stage > div:nth-child(2) > div:nth-child(3) { --card-top: 130px; }
            .services-stage > div:nth-child(2) > div:nth-child(4) { --card-top: 195px; }
          }
        `}</style>
      </div>
    </section>
  );
}
