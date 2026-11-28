import React, { useEffect, useRef, useState } from 'react';

/**
 * About Section Component
 * - Top Left: Clean "ABOUT" tag anchored at top of section
 * - Equal vertical spacing on mobile view between all 3 contents:
 *     1) C2B Studio Kinetic Intro
 *     2) We Think With Purpose Manifesto
 *     3) Our Mission Statement
 * - Increased font sizes for mobile view
 * - Asymmetrical desktop layout with staggered Mission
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
      className={`relative w-full flex-shrink-0 h-[calc(100svh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100vh-4rem)] max-h-[calc(100svh-3.5rem)] sm:max-h-[calc(100vh-4rem)] flex flex-col justify-between px-5 sm:px-10 lg:px-16 pt-[35px] sm:pt-6 pb-6 xs:pb-7 sm:pb-8 overflow-hidden transition-opacity duration-1000 ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between translate-y-[20px]">
        
        {/* Top Header: Clean "ABOUT" tag anchored at top with 35px top spacing on mobile */}
        <div className="w-full flex items-center justify-start pt-0 sm:pt-2 mb-8 xs:mb-10 sm:mb-6">
          <div className="text-xs sm:text-[13px] font-mono font-bold tracking-[0.2em] uppercase text-coral select-none">
            ABOUT
          </div>
        </div>

        {/* Content Area: Well-balanced spacing between C2B text and Manifesto on mobile */}
        <div className="w-full flex-1 flex flex-col justify-start lg:justify-between py-1 sm:py-2">
          
          {/* Content 1: C2B Studio Kinetic Intro */}
          <div className="w-full max-w-5xl lg:max-w-6xl mx-auto text-center pt-2 xs:pt-3 sm:pt-4 lg:pt-0 my-0 lg:my-auto">
            <p className="text-[22px] xs:text-[26px] sm:text-3xl md:text-4xl lg:text-[42px] font-medium leading-[1.28] sm:leading-[1.32] tracking-[-0.02em] select-none">
              {characters.map((char, index) => {
                // Complete 100% character reveal within first 65% of scroll range
                const charThreshold = (index / characters.length) * 0.65;
                const isRevealed = scrollProgress >= charThreshold;

                return (
                  <span 
                    key={index}
                    className={`inline transition-opacity duration-150 ${
                      isRevealed 
                        ? 'text-white opacity-100 font-medium' 
                        : 'text-white opacity-[0.18] font-normal'
                    }`}
                  >
                    {char}
                  </span>
                );
              })}
            </p>
          </div>

          {/* Lower Area (Contents 2 & 3): Exact 44px spacing between C2B & We Think, and between We Think & Our Mission */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-[44px] xs:gap-[48px] sm:gap-[52px] lg:gap-16 items-start mt-[44px] xs:mt-[48px] sm:mt-[52px] lg:mt-0 pb-2 sm:pb-3 overflow-visible">
            
            {/* Content 2: Left Column - 3 Manifesto Statements (Increased font size for mobile, animates at 0.70) */}
            <div 
              className={`lg:col-span-7 flex flex-col space-y-2 xs:space-y-2.5 sm:space-y-4 relative top-0 sm:-top-[2px] transition-all duration-1000 ease-out ${
                scrollProgress >= 0.70 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-14 pointer-events-none'
              }`}
            >
              <h2 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-white leading-[1.2]">
                WE THINK WITH PURPOSE<span className="text-coral">.</span>
              </h2>
              
              <h2 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-white leading-[1.2]">
                DESIGN WITH CLARITY<span className="text-coral">.</span>
              </h2>
              
              <h2 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-white leading-[1.2]">
                BUILD FOR WHAT'S NEXT<span className="text-coral">.</span>
              </h2>
            </div>

            {/* Content 3: Right Column - Mission Statement (Equal vertical gap on mobile; staggered on desktop) */}
            <div 
              className={`lg:col-span-5 flex flex-col justify-center pt-0 lg:pt-8 xl:pt-10 transition-all duration-1000 delay-150 ease-out ${
                scrollProgress >= 0.76 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 translate-x-14 pointer-events-none'
              }`}
            >
              <div className="pl-0 sm:pl-4 py-0.5 sm:py-1">
                <span className="block text-xs sm:text-[13px] font-mono font-bold tracking-[0.2em] uppercase text-coral mb-1.5 sm:mb-2">
                  OUR MISSION
                </span>
                <p className="text-[13px] xs:text-sm sm:text-[15px] md:text-base text-white/80 font-normal leading-relaxed">
                  Our mission is to make technology more meaningful by creating thoughtful digital products and experiences that connect people, simplify complexity, and inspire progress.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
