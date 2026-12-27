import React, { Suspense } from 'react';
import { openEstimatorModal, openScheduleModal } from '../../lib/leadAutomation';
const Logo3D = React.lazy(() => import('../Logo3D/Logo3D'));

/**
 * StartProjectButton: Primary CTA button (Opens interactive 4-step Project Estimator)
 */
function StartProjectButton() {
  return (
    <button
      type="button"
      onClick={() => openEstimatorModal()}
      className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 xs:px-4.5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-coral hover:bg-coral-hover active:bg-coral-hover text-white font-semibold text-xs xs:text-[13px] sm:text-[13px] tracking-wide transition-all duration-200 shadow-coral-glow hover:shadow-coral-glow-lg active:scale-[0.98] select-none pointer-events-auto cursor-pointer whitespace-nowrap"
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
      <span>Start a Project</span>
    </button>
  );
}

/**
 * ScheduleMeetingButton: Opens live 15-min Discovery Call Scheduler
 */
function ScheduleMeetingButton() {
  return (
    <button
      type="button"
      onClick={() => openScheduleModal('Web Applications')}
      className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 xs:px-4.5 sm:px-7 py-2.5 sm:py-3 rounded-full border border-transparent border-b-white/60 hover:border-white/80 active:border-white/80 text-white hover:bg-white/10 active:bg-white/20 font-semibold text-xs xs:text-[13px] sm:text-[13px] tracking-wide transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] select-none pointer-events-auto cursor-pointer whitespace-nowrap"
    >
      <svg
        className="w-3.5 h-3.5 text-coral transition-transform duration-200 group-hover:scale-110"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
      <span>Schedule Meeting</span>
    </button>
  );
}

export default function Hero({ isVisible = true }) {
  // Sequential entrance: text element `step` rises in step * 130 ms after the intro hands over
  const R = (step, classes) => ({
    className: `${classes} ${isVisible ? 'hero-rise' : 'hero-wait'}`,
    style: { '--rise-delay': `${step * 130}ms` },
  });
  return (
    <section
      id="home"
      className={`relative w-full flex-shrink-0 h-[calc(100svh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[calc(100svh-3.5rem)] sm:min-h-[calc(100vh-4rem)] max-h-[calc(100svh-3.5rem)] sm:max-h-[calc(100vh-4rem)] flex flex-col justify-between px-5 sm:px-10 lg:px-16 pt-3 sm:pt-4 pb-3 sm:pb-4 overflow-hidden transition-opacity duration-500 ease-out ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* =========================================================================
          LAYER 0 (UNDERNEATH / BACKGROUND):
          360° 3D Beveled Logo canvas overlay (shifted downwards by 10px).
          - On mobile (< lg): Centered in the middle of the viewport.
          - On desktop (>= lg): Positioned on the right side.
         ========================================================================= */}
      <div className="absolute inset-0 z-0 flex items-center justify-center lg:justify-end pr-0 lg:pr-8 pointer-events-auto translate-y-[10px] touch-pan-y">
        {isVisible && (
          <Suspense fallback={null}>
            <Logo3D isActive={isVisible} className="w-full h-full max-w-[360px] xs:max-w-[420px] sm:max-w-[600px] lg:max-w-[880px] max-h-full" />
          </Suspense>
        )}
      </div>

      {/* =========================================================================
          LAYER 1: MOBILE OVERLAY (< lg screens)
          Texts and Buttons placed as an overlay ABOVE the particle canvas.
          Uses flex-col and justify-between so:
          - Top: Intro paragraph & Monumental Headline
          - Center: Open area showcasing the 3D Particle Object underneath
          - Bottom: Action Buttons + Scroll Hint (100% visible, never cut off)
         ========================================================================= */}
      <div className="flex lg:hidden flex-col justify-between h-full w-full relative z-10 pointer-events-none">

        {/* Top: Intro + Headline */}
        <div className="w-full flex flex-col pt-1">
          {/* Added 5px top padding for mobile */}
          <p {...R(0, 'text-sm sm:text-base text-white/80 font-normal leading-relaxed max-w-xl pt-[5px] sm:pt-0 mb-2 xs:mb-2.5 font-sans select-none pointer-events-auto')}>
            A software development studio in Hosur, India. We turn ideas into<br className="hidden sm:inline" />
            {' '}digital products that help brands stand out and scale faster.
          </p>

          {/* Medium weight: a lighter, refined headline */}
          <h1 className="text-[39px] xs:text-[43px] sm:text-5xl font-medium text-white tracking-[-0.035em] uppercase leading-[1.03] font-sans select-none pointer-events-auto">
            <span {...R(1, 'inline-block whitespace-nowrap')}>YOU THINK IT<span className="text-coral">/ .</span></span><br />
            <span {...R(2, 'inline-block whitespace-nowrap')}>WE MAKE IT</span><br />
            <span {...R(3, 'inline-block whitespace-nowrap')}>REAL<span className="text-coral">// .</span></span>
          </h1>
        </div>

        {/* Bottom: 3-line Tagline ABOVE Buttons, Vertical Action Buttons, Scroll Hint */}
        <div className="w-full flex flex-col pb-1 -translate-y-2 xs:-translate-y-2.5 pointer-events-auto">
          {/* 3-line text moved upwards by 20px on mobile */}
          <div className="w-full flex justify-end -translate-y-[28px] mb-[20px]">
            <p {...R(7, 'text-xs xs:text-[13px] sm:text-sm font-semibold tracking-tight text-white/90 text-right leading-snug')}>
              Websites, AI products<br />
              and systems build for<br />
              clarity, scale and impact
            </p>
          </div>

          {/* Horizontal Action Buttons on Mobile: strictly horizontally aligned (flex-nowrap) */}
          <div className="w-full flex flex-row flex-nowrap items-center gap-2 xs:gap-2.5 sm:gap-4 -translate-y-[15px]">
            <span {...R(5, 'inline-flex')}><StartProjectButton /></span>
            <span {...R(6, 'inline-flex')}><ScheduleMeetingButton /></span>
          </div>

          <div {...R(8, 'w-full flex items-center justify-between pt-1.5 border-t border-white/15')}>
            <a href="#about" className="group flex items-center gap-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors cursor-pointer select-none">
              <span>Scroll to explore</span>
              <svg className="w-3.5 h-3.5 text-coral animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </a>
          </div>
        </div>

      </div>

      {/* =========================================================================
          LAYER 1: DESKTOP OVERLAY (>= lg screens)
          Left monumental text and buttons, desktop bottom status bar.
         ========================================================================= */}
      <div className="hidden lg:flex w-full max-w-7xl mx-auto flex-1 flex-col justify-center relative z-10 py-4 pointer-events-none">
        <div className="max-w-3xl flex flex-col justify-center">

          {/* Top Subtitle Description */}
          <p {...R(0, 'text-base md:text-lg text-white/80 font-normal leading-relaxed max-w-xl mb-7 font-sans pointer-events-auto select-none')}>
            A software development studio in Hosur, India. We turn ideas into<br className="hidden sm:inline" />
            {' '}digital products that help brands stand out and scale faster.
          </p>

          {/* Monumental headline, semibold for a lighter stroke */}
          <h1 className="text-6xl lg:text-[74px] xl:text-[84px] font-semibold text-white tracking-[-0.035em] uppercase leading-[0.95] font-sans select-none">
            <span {...R(1, 'inline-block whitespace-nowrap')}>YOU THINK IT<span className="text-coral">/ .</span></span><br />
            <span {...R(2, 'inline-block whitespace-nowrap')}>WE MAKE IT</span><br />
            <span {...R(3, 'inline-block whitespace-nowrap')}>REAL<span className="text-coral">// .</span></span>
          </h1>

          {/* Action Buttons */}
          <div className="mt-8 mb-4 flex flex-row items-center gap-4 pointer-events-auto">
            <span {...R(5, 'inline-flex')}><StartProjectButton /></span>
            <span {...R(6, 'inline-flex')}><ScheduleMeetingButton /></span>
          </div>

        </div>
      </div>

      {/* Desktop Bottom Area: Right-bottom 3-line text moved slightly up, Left "Scroll to explore" + Right "Drag to rotate" */}
      <div className="hidden lg:block w-full max-w-7xl mx-auto relative z-10 pt-2 pb-2 flex-shrink-0 pointer-events-auto">
        {/* New text content: 3 lines, moved slightly up on desktop */}
        <div className="w-full flex justify-end pb-3 -translate-y-4 lg:-translate-y-6">
          <p {...R(7, 'text-sm lg:text-[15px] font-semibold tracking-tight text-white/90 text-right leading-snug')}>
            Websites, AI products<br />
            and systems build for<br />
            clarity, scale and impact
          </p>
        </div>

        <div {...R(8, 'flex items-center justify-between pt-2 border-t border-white/15')}>
          <a href="#about" className="group flex items-center gap-2 text-xs sm:text-sm font-medium text-white/70 hover:text-white transition-colors cursor-pointer select-none">
            <span>Scroll to explore</span>
            <svg className="w-3.5 h-3.5 text-coral animate-bounce transition-transform group-hover:translate-y-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>

    </section>
  );
}
