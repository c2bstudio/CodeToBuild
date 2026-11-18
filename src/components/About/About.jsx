import React, { useEffect, useRef, useState } from 'react';

/**
 * About Section Component
 * - Top Left: Clean "ABOUT" tag anchored at top of section
 * - Center: Scroll-driven character-by-character kinetic reveal (finishes before bottom items animate)
 * - Bottom Left: 3-line manifesto (shifted upwards on mobile, animates after kinetic text completes):
 *     WE THINK WITH PURPOSE.
 *     DESIGN WITH CLARITY.
 *     BUILD FOR WHAT'S NEXT.
 * - Bottom Right: Mission statement (raised up from bottom edge, animates after kinetic text completes):
 *     "Our mission is to make technology more meaningful..."
 * - Spaced proportionally, strictly constrained to 1 screen height (100svh).
 */
export default function About({ isVisible = true }) {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const introText = "C2B Studio is an independent creative studio shaping meaningful digital experiences through thoughtful strategy, creative design, and technology.";
  const characters = introText.split('');

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calibrated scroll range: Starts revealing as About enters view,
      // and completes full reveal comfortably while About is centered in view
      const start = windowHeight * 0.88;
      const end = Math.max(50, windowHeight * 0.12);
      
      const current = start - rect.top;
      const total = start - end;
      
      const rawProgress = current / total;
      const clamped = Math.max(0, Math.min(1, rawProgress));
      setScrollProgress(clamped);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className={`relative w-full flex-shrink-0 h-[calc(100svh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100vh-4rem)] max-h-[calc(100svh-3.5rem)] sm:max-h-[calc(100vh-4rem)] flex flex-col justify-between px-5 sm:px-10 lg:px-16 pt-3 sm:pt-6 pb-7 xs:pb-8 sm:pb-8 overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between">
        
        {/* Top Group: ABOUT tag + C2B Studio Intro positioned with reduced, elegant spacing */}
        <div className="w-full flex flex-col pt-1 sm:pt-2">
          {/* Clean "ABOUT" tag */}
          <div className="w-full flex items-center justify-start mb-2.5 xs:mb-3.5 sm:mb-5">
            <div className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-coral select-none">
              ABOUT
            </div>
          </div>

          {/* Intro: Sits directly below the ABOUT tag with tight, balanced spacing */}
          <div className="w-full max-w-5xl lg:max-w-6xl mx-auto text-center py-1 sm:py-2">
            <p className="text-lg xs:text-xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium leading-[1.3] sm:leading-[1.32] tracking-[-0.02em] select-none">
              {characters.map((char, index) => {
                // Complete 100% character reveal within first 65% of scroll range
                const charThreshold = (index / characters.length) * 0.65;
                const isRevealed = scrollProgress >= charThreshold;

                return (
                  <span 
                    key={index}
                    className={`inline transition-opacity duration-150 ${
                      isRevealed 
                        ? 'text-[#111111] opacity-100 font-medium' 
                        : 'text-[#111111] opacity-[0.16] font-normal'
                    }`}
                  >
                    {char}
                  </span>
                );
              })}
            </p>
          </div>
        </div>

        {/* Lower Split Area: 100% visible with overflow-visible so top letters are never clipped */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-6 lg:gap-16 items-start pb-1 sm:pb-2 overflow-visible">
          
          {/* Left Column: 3 Manifesto Statements (Completely unclipped & visible, animates at 0.70) */}
          <div 
            className={`lg:col-span-7 flex flex-col space-y-1.5 xs:space-y-2 sm:space-y-4 relative top-0 sm:-top-[2px] transition-all duration-1000 ease-out ${
              scrollProgress >= 0.70 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-14 pointer-events-none'
            }`}
          >
            <h3 className="text-sm xs:text-base sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-[#111111] leading-[1.2]">
              WE THINK WITH PURPOSE<span className="text-coral">.</span>
            </h3>
            
            <h3 className="text-sm xs:text-base sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-[#111111] leading-[1.2]">
              DESIGN WITH CLARITY<span className="text-coral">.</span>
            </h3>
            
            <h3 className="text-sm xs:text-base sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-[#111111] leading-[1.2]">
              BUILD FOR WHAT'S NEXT<span className="text-coral">.</span>
            </h3>
          </div>

          {/* Right Column: Mission Statement (Staggered lower than Left Column for an asymmetric editorial layout; animates at 0.76) */}
          <div 
            className={`lg:col-span-5 flex flex-col justify-center pt-2 sm:pt-3 lg:pt-8 xl:pt-10 transition-all duration-1000 delay-150 ease-out ${
              scrollProgress >= 0.76 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-14 pointer-events-none'
            }`}
          >
            <div className="pl-0 sm:pl-4 py-0.5 sm:py-1">
              <span className="block text-xs sm:text-[13px] font-bold tracking-widest uppercase text-coral mb-1 sm:mb-2">
                OUR MISSION
              </span>
              <p className="text-xs xs:text-sm sm:text-[15px] md:text-base text-[#2E2E2E] font-normal leading-relaxed">
                Our mission is to make technology more meaningful by creating thoughtful digital products and experiences that connect people, simplify complexity, and inspire progress.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
