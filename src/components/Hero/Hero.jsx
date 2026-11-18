import React, { useState, useEffect } from 'react';
import ParticleLogo from '../ParticleLogo/ParticleLogo';

/**
 * StartProjectButton: CTA button with dual Desktop Hover & Mobile Touch support
 * Default text: "Start a Project" -> Hover / Tap text: "Let's build together"
 */
function StartProjectButton() {
  const [isTapped, setIsTapped] = useState(false);

  const handleTouch = () => {
    setIsTapped(true);
    setTimeout(() => setIsTapped(false), 2000);
  };

  return (
    <a
      href="#contact"
      onMouseEnter={() => setIsTapped(true)}
      onMouseLeave={() => setIsTapped(false)}
      onPointerDown={handleTouch}
      onTouchStart={handleTouch}
      className="group inline-flex items-center gap-2 px-4 sm:px-7 py-2.5 sm:py-3 rounded-lg bg-coral hover:bg-coral-hover active:bg-coral-hover text-white font-semibold text-xs sm:text-[13px] tracking-wide transition-all duration-200 shadow-coral-glow hover:shadow-coral-glow-lg active:scale-[0.98] select-none pointer-events-auto"
    >
      <svg 
        className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-active:-translate-y-0.5 group-active:translate-x-0.5" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
      </svg>
      <span className={isTapped ? "hidden" : "inline-block group-hover:hidden group-active:hidden"}>
        Start a Project
      </span>
      <span className={isTapped ? "inline-block" : "hidden group-hover:inline-block group-active:inline-block"}>
        Let's build together
      </span>
    </a>
  );
}

/**
 * ExploreButton: Secondary action button with vector micro-arrow
 */
function ExploreButton() {
  return (
    <a
      href="#solutions"
      className="group inline-flex items-center gap-1.5 px-4 sm:px-7 py-2.5 sm:py-3 rounded-lg border border-[#111111]/30 hover:border-[#111111]/70 active:border-[#111111]/70 text-[#111111] hover:bg-black/5 active:bg-black/10 font-semibold text-xs sm:text-[13px] tracking-wide transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] select-none pointer-events-auto"
    >
      <span>Explore</span>
      <svg 
        className="w-3.5 h-3.5 text-current transition-transform duration-200 group-hover:translate-x-0.5 group-active:translate-x-0.5" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2.2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </a>
  );
}

export default function Hero({ isVisible = true }) {
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth >= 1024;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section 
      id="home"
      className={`relative w-full flex-shrink-0 h-[calc(100vh-3.5rem)] h-[calc(100dvh-3.5rem)] min-h-[calc(100vh-3.5rem)] min-h-[calc(100dvh-3.5rem)] sm:h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4rem)] flex flex-col justify-between px-5 sm:px-10 lg:px-16 pt-1 sm:pt-4 pb-2 sm:pb-4 overflow-hidden transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
    >
      {/* =========================================================================
          MOBILE / TABLET VIEW (< lg screens):
          Unified vertical stack with 3D logo nestled between headline and buttons.
          Zero excessive dead space, all content fully visible within the viewport!
         ========================================================================= */}
      {!isDesktop ? (
        <div className="flex flex-col h-full w-full justify-between pt-1 pb-1 relative z-10 flex-1">
          
          {/* Top: Intro + Headline */}
          <div className="w-full flex flex-col flex-shrink-0 pt-1">
            <p className="text-xs sm:text-sm text-[#333333] font-normal leading-relaxed max-w-xl mb-2 xs:mb-3 font-sans select-none">
              We transform ideas into powerful digital experiences that help<br className="hidden sm:inline" />
              {' '}brands stand out, scale faster, and move forward.
            </p>

            <h1 className="text-[28px] xs:text-[32px] sm:text-5xl font-black text-[#111111] tracking-[-0.035em] uppercase leading-[1.08] font-sans select-none">
              <span className="whitespace-nowrap">YOU THINK IT<span className="text-coral">/ .</span></span><br />
              <span className="whitespace-nowrap">WE MAKE IT</span><br />
              <span className="whitespace-nowrap">REAL<span className="text-coral">// .</span></span>
            </h1>
          </div>

          {/* Middle: 3D Particle Logo Canvas directly in the flow */}
          <div className="w-full flex-1 min-h-[200px] max-h-[360px] relative my-1 xs:my-2 flex items-center justify-center">
            <ParticleLogo className="w-full h-full max-w-[360px]" />
          </div>

          {/* Bottom Group: Action Buttons + Scroll Hint */}
          <div className="w-full flex flex-col gap-2.5 flex-shrink-0 pb-1">
            <div className="w-full flex flex-row flex-wrap items-center gap-2.5">
              <StartProjectButton />
              <ExploreButton />
            </div>

            <div className="w-full flex items-center justify-between pt-2 border-t border-[#111111]/10">
              <a href="#about" className="group flex items-center gap-2 text-xs font-medium text-[#555555] hover:text-[#111111] transition-colors cursor-pointer select-none">
                <span>Scroll to explore</span>
                <svg className="w-3.5 h-3.5 text-coral animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>

              <span className="text-[11px] text-[#111111]/35 font-normal tracking-wider uppercase select-none">
                Drag to rotate
              </span>
            </div>
          </div>

        </div>
      ) : (
        /* =========================================================================
            DESKTOP VIEW (lg screens and above - 100% UNTOUCHED):
            Left side monumental text and buttons, right side 3D Particle Logo canvas.
           ========================================================================= */
        <div className="contents">
          {/* Background 3D Canvas */}
          <div className="absolute inset-0 z-0 flex items-center justify-end pr-8 pointer-events-auto">
            <ParticleLogo className="w-full h-full max-w-[880px] max-h-full" />
          </div>

      {/* DESKTOP OVERLAY (lg screens and above - 100% UNTOUCHED) */}
      <div className="hidden lg:flex w-full max-w-7xl mx-auto flex-1 flex-col justify-center relative z-10 py-4 pointer-events-none">
        <div className="max-w-3xl flex flex-col justify-center">
          
          {/* Top Subtitle Description */}
          <p className="text-base md:text-lg text-[#333333] font-normal leading-relaxed max-w-xl mb-7 font-sans pointer-events-auto select-none">
            We transform ideas into powerful digital experiences that help<br className="hidden sm:inline" />
            {' '}brands stand out, scale faster, and move forward.
          </p>

          {/* Monumental Headline */}
          <h1 className="text-7xl lg:text-[84px] xl:text-[96px] font-black text-[#111111] tracking-[-0.035em] uppercase leading-[0.93] font-sans select-none">
            <span className="whitespace-nowrap">YOU THINK IT<span className="text-coral">/ .</span></span><br />
            <span className="whitespace-nowrap">WE MAKE IT</span><br />
            <span className="whitespace-nowrap">REAL<span className="text-coral">// .</span></span>
          </h1>

          {/* Action Buttons */}
          <div className="mt-8 mb-4 flex flex-row items-center gap-4 pointer-events-auto">
            <StartProjectButton />
            <ExploreButton />
          </div>

        </div>
      </div>

      {/* Bottom Area: Left "Scroll to explore" + Right "Drag to rotate" below particle object */}
      <div className="w-full max-w-7xl mx-auto relative z-10 pt-3 sm:pt-6 pb-2 flex-shrink-0 pointer-events-auto">
        <div className="flex items-center justify-between">
          {/* Left: Scroll to explore */}
          <a href="#about" className="group flex items-center gap-2 text-xs sm:text-sm font-medium text-[#555555] hover:text-[#111111] transition-colors cursor-pointer select-none">
            <span>Scroll to explore</span>
            <svg className="w-3.5 h-3.5 text-coral animate-bounce transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>

          {/* Right: Drag to rotate (Light visibility, no symbols) */}
          <span className="text-[11px] sm:text-xs md:text-[13px] text-[#111111]/35 font-normal tracking-wider uppercase select-none">
            Drag to rotate
          </span>
        </div>
      </div>
    </div>
  )}

    </section>
  );
}
