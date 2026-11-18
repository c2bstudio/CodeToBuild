import React, { useEffect, useRef, useState } from 'react';

/**
 * About Section Component
 * - Top Left: Clean "ABOUT" text (dot removed, lowered slightly)
 * - Center: Scroll-driven character-by-character kinetic reveal (moved upwards, slower reveal speed)
 * - Bottom Left: 3-line manifesto (reduced size, animated arriving from left):
 *     WE THINK WITH PURPOSE.
 *     DESIGN WITH CLARITY.
 *     BUILD FOR WHAT'S NEXT.
 * - Bottom Right: Mission statement (reduced size, animated arriving from right):
 *     "Our mission is to make technology more meaningful..."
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
      // and reaches 100% full character reveal once About is cleanly in view
      const start = windowHeight * 0.85;
      const end = Math.max(60, windowHeight * 0.12);
      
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
      className={`relative w-full min-h-[calc(100vh-3.5rem)] min-h-[calc(100dvh-3.5rem)] sm:min-h-[calc(100vh-4rem)] flex flex-col justify-between px-5 sm:px-10 lg:px-16 pt-6 sm:pt-12 lg:pt-16 pb-8 sm:pb-12 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col justify-between py-2 sm:py-0">
        
        {/* Top Header: Clean "ABOUT" tag */}
        <div className="w-full flex items-center justify-start pt-1 pb-1">
          <div className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-coral select-none">
            ABOUT
          </div>
        </div>

        {/* Center Intro: Centered and balanced with controlled vertical margins */}
        <div className="w-full max-w-5xl lg:max-w-6xl mx-auto my-auto py-4 sm:py-6 text-center">
          <p className="text-xl xs:text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-medium leading-[1.32] tracking-[-0.02em] select-none">
            {characters.map((char, index) => {
              const charThreshold = index / characters.length;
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

        {/* Lower Split Area: Left (Arriving from left) & Right (Arriving from right) with reduced text size */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-center pt-2 pb-2 overflow-hidden">
          
          {/* Left Column: 3 Manifesto Statements (Reduced font size, arriving from the left, shifted 2px upwards) */}
          <div 
            className={`lg:col-span-7 flex flex-col space-y-2.5 sm:space-y-4 relative -top-[2px] transition-all duration-1000 ease-out ${
              scrollProgress >= 0.38 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 -translate-x-14 pointer-events-none'
            }`}
          >
            <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-[#111111] leading-[1.2]">
              WE THINK WITH PURPOSE<span className="text-coral">.</span>
            </h3>
            
            <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-[#111111] leading-[1.2]">
              DESIGN WITH CLARITY<span className="text-coral">.</span>
            </h3>
            
            <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl lg:text-[28px] xl:text-[30px] font-normal tracking-[-0.01em] uppercase text-[#111111] leading-[1.2]">
              BUILD FOR WHAT'S NEXT<span className="text-coral">.</span>
            </h3>
          </div>

          {/* Right Column: Mission Statement (Reduced font size, arriving from the right) */}
          <div 
            className={`lg:col-span-5 flex flex-col justify-center transition-all duration-1000 delay-150 ease-out ${
              scrollProgress >= 0.42 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-14 pointer-events-none'
            }`}
          >
            <div className="pl-0 sm:pl-4 py-1">
              <span className="block text-xs sm:text-[13px] font-bold tracking-widest uppercase text-coral mb-1.5 sm:mb-2">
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
