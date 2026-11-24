import React, { useEffect, useRef, useState } from 'react';

const STAGES = [
  {
    number: '01',
    title: 'Understand the Why',
    description:
      'Before building anything, we understand the purpose behind it. The people, the problem, the ambition, and what needs to change.',
  },
  {
    number: '02',
    title: 'Explore the Possibilities',
    description:
      'We question the obvious, explore new perspectives, and uncover ideas that create a stronger direction.',
  },
  {
    number: '03',
    title: 'Shape the Vision',
    description:
      'We bring clarity to the ideas, shaping the experience, design, and structure before they become reality.',
  },
  {
    number: '04',
    title: 'Bring It to Life',
    description:
      'Design meets technology. Ideas become products, experiences, and solutions built with intention and precision.',
  },
  {
    number: '05',
    title: 'Make It Better',
    description:
      "We test, refine, and improve beyond the first version. Because meaningful work doesn't stop at launch.",
  },
];

/**
 * Process Component
 * 
 * Editorial, high-fashion storytelling layout for "OUR PROCESS / 01—05".
 * Strictly avoids card templates: pure typography, spacious editorial flow,
 * subtle hairline dividers, and interactive stage illumination.
 */
export default function Process() {
  const [activeStage, setActiveStage] = useState(0);
  const stageRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const triggerY = windowHeight * 0.45;

      stageRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          setActiveStage(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="approach"
      className="relative w-full bg-transparent text-white select-none pt-8 sm:pt-12 lg:pt-16 pb-16 sm:pb-24"
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col gap-24 sm:gap-32 lg:gap-40">
        
        {/* =========================================================================
            MAIN STAGES SECTION (Editorial 2-Column Split: Sticky Left + Stream Right)
           ========================================================================= */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Fixed/Sticky Narrative & Progress Tracker (Stays pinned while right side steps scroll up) */}
          <div className="lg:col-span-5 relative">
            <div className="lg:sticky lg:top-24 flex flex-col gap-6 sm:gap-8 z-10">
              {/* Section Tag */}
              <div className="text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none">
                OUR PROCESS / 01—05
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white/95 leading-[1.14] tracking-tight">
                Good ideas don't happen by accident.
              </h2>

              {/* Narrative Paragraph */}
              <p className="text-sm sm:text-base lg:text-lg text-zinc-400 font-normal leading-relaxed max-w-lg">
                They take curiosity, intention, experimentation, and the right execution. We turn possibilities into purposeful experiences, moving from the first thought to something that makes a difference.
              </p>

              {/* Stage Counter Tracker (Desktop only) */}
              <div className="hidden lg:flex items-center gap-6 pt-6 border-t border-white/10 mt-2">
                <span className="text-xs font-mono tracking-[0.2em] text-coral uppercase">
                  Stage {STAGES[activeStage].number} of 05
                </span>
                <div className="flex-grow h-[2px] bg-white/10 relative overflow-hidden">
                  <div
                    className="absolute top-0 left-0 bottom-0 bg-coral transition-all duration-500 ease-out"
                    style={{
                      width: `${((activeStage + 1) / STAGES.length) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: The 5 Stages (Pure Editorial Flow - Zero Cards) */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Editorial Label */}
            <div className="text-xs font-mono uppercase tracking-[0.25em] text-zinc-400 mb-8 sm:mb-12">
              The five stages
            </div>

            {/* Stages Stream */}
            <div className="flex flex-col">
              {STAGES.map((stage, index) => {
                const isActive = activeStage === index;

                return (
                  <div
                    key={stage.number}
                    ref={(el) => (stageRefs.current[index] = el)}
                    className={`group relative py-12 sm:py-16 lg:py-20 border-t border-white/10 transition-all duration-500 ease-out flex flex-col gap-5 ${
                      isActive ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    {/* Active Accent Indicator */}
                    <div
                      className={`absolute top-0 left-0 h-[2px] bg-coral transition-all duration-500 ease-out ${
                        isActive ? 'w-16 sm:w-24' : 'w-0'
                      }`}
                    />

                    {/* Stage Header: Number & Title */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-8">
                      <span
                        className={`text-sm sm:text-base font-mono font-normal tracking-[0.2em] transition-colors duration-300 ${
                          isActive ? 'text-coral' : 'text-zinc-400 group-hover:text-zinc-200'
                        }`}
                      >
                        {stage.number}
                      </span>

                      <h3
                        className={`text-2xl sm:text-3xl lg:text-4xl font-normal tracking-tight transition-colors duration-300 ${
                          isActive ? 'text-white' : 'text-zinc-300 group-hover:text-white'
                        }`}
                      >
                        {stage.title}
                      </h3>
                    </div>

                    {/* Stage Description */}
                    <div className="sm:pl-16">
                      <p className="text-sm sm:text-base lg:text-[17px] text-zinc-300 font-normal leading-relaxed max-w-xl">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION CLOSING STATEMENT: THE C2B MINDSET
            Architectural, full-width typographic crescendo (No cards, pure editorial)
           ========================================================================= */}
        <div className="relative w-full border-t border-white/10 pt-16 sm:pt-24 lg:pt-32 flex flex-col gap-6 sm:gap-8">
          {/* Subtle Ambient Glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-coral/5 blur-3xl pointer-events-none" />

          {/* Tag */}
          <div className="relative z-10 text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none">
            THE C2B MINDSET
          </div>

          {/* Statement Headline */}
          <h2 className="relative z-10 text-3xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal text-white/95 leading-[1.12] tracking-tight max-w-4xl">
            The first idea is just the beginning.
          </h2>

          {/* Statement Body */}
          <p className="relative z-10 text-base sm:text-lg lg:text-xl text-zinc-400 font-normal leading-relaxed max-w-2xl">
            What matters is what we make of it, how far we take it, and what it becomes along the way.
          </p>
        </div>

      </div>

      {/* =========================================================================
          INFINITE TICKER MARQUEE: IMPACT + INSPIRE + INNOVATE
          Positioned directly below "THE C2B MINDSET / What matters is..."
          Moving smoothly from right to left infinitely (Compact & Refined)
         ========================================================================= */}
      <div className="relative w-full overflow-hidden mt-8 sm:mt-12 lg:mt-14 py-4 sm:py-5 md:py-6 border-y border-white/10 select-none">
        {/* Soft edge fade vignettes */}
        <div className="absolute top-0 bottom-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#0B0B0B] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#0B0B0B] to-transparent z-10 pointer-events-none" />

        <div className="marquee-track flex items-center will-change-transform">
          {/* We render repeating sequence twice for a perfectly seamless, infinite loop */}
          {[0, 1].map((copyIndex) => (
            <div key={copyIndex} className="flex items-center flex-shrink-0">
              {['IMPACT', 'INSPIRE', 'INNOVATE', 'IMPACT', 'INSPIRE', 'INNOVATE'].map((word, wIdx) => (
                <div key={wIdx} className="flex items-center flex-shrink-0">
                  <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-white/95 uppercase hover:text-coral transition-colors duration-300">
                    {word}
                  </span>
                  <span className="text-lg sm:text-xl md:text-2xl font-light text-zinc-500/70 select-none px-3 sm:px-5 lg:px-6">
                    +
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Scoped Marquee Animation Styles */}
      <style>{`
        @keyframes marqueeScroll {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeScroll 22s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
