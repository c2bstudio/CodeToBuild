import React, { Suspense } from 'react';
import { openEstimatorModal, openScheduleModal } from '../../lib/leadAutomation';
const Logo3D = React.lazy(() => import('../Logo3D/Logo3D'));

/** Tools we really ship with, shown as a quiet strip along the bottom of the hero. */
const STACK = [
  ['react', 'React'],
  ['nextdotjs', 'Next.js'],
  ['typescript', 'TypeScript'],
  ['nodedotjs', 'Node.js'],
  ['supabase', 'Supabase'],
  ['postgresql', 'PostgreSQL'],
  ['stripe', 'Stripe'],
  ['n8n', 'n8n'],
  ['anthropic', 'Claude AI'],
  ['vercel', 'Vercel'],
];

function StartProjectButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => openEstimatorModal()}
      className={`group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-coral text-white text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-px hover:bg-coral-hover hover:shadow-coral-glow active:translate-y-0 active:scale-[0.98] select-none cursor-pointer whitespace-nowrap ${className}`}
    >
      <span>Start a project</span>
      <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}

function BookCallButton({ className = '' }) {
  return (
    <button
      type="button"
      onClick={() => openScheduleModal('Web Applications')}
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md text-white text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-px hover:bg-white/[0.09] hover:border-white/30 active:translate-y-0 active:scale-[0.98] select-none cursor-pointer whitespace-nowrap ${className}`}
    >
      Book a call
    </button>
  );
}

export default function Hero({ isVisible = true }) {
  // Sequential entrance: element `step` rises in step * 110 ms after the intro hands over
  const R = (step, classes = '') => ({
    className: `${classes} ${isVisible ? 'hero-rise' : 'hero-wait'}`,
    style: { '--rise-delay': `${step * 110}ms` },
  });

  return (
    <section
      id="home"
      aria-label="C2B Studio"
      className={`relative w-full flex-shrink-0 h-[calc(100svh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[600px] overflow-hidden bg-[#0B0B0B] transition-opacity duration-500 ease-out ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Ground: a soft coral bloom behind the logo and a fine grid that fades out at the edges */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[900px] h-[620px] max-w-[140vw] rounded-full bg-[radial-gradient(closest-side,rgba(250,69,1,0.28),rgba(250,69,1,0.06)_55%,transparent)] blur-2xl" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(255,255,255,1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,1)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_50%_40%,black,transparent_70%)]" />
      </div>

      {/* The 3D logo: centred, large and slow, behind the copy */}
      <div className="absolute inset-x-0 top-0 bottom-[54%] xs:bottom-[50%] sm:bottom-[40%] lg:bottom-[36%] z-0 flex items-center justify-center touch-pan-y">
        {isVisible && (
          <Suspense fallback={null}>
            <Logo3D
              isActive={isVisible}
              spinSpeed={0.0016}
              className="w-full h-full max-w-[320px] xs:max-w-[360px] sm:max-w-[560px] lg:max-w-[640px]"
            />
          </Suspense>
        )}
      </div>

      {/* Fade so the copy always reads over the logo */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[55%] z-[1] pointer-events-none bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent" />

      {/* Copy and actions */}
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 flex flex-col justify-end pointer-events-none">
        <div className="flex flex-col gap-4 sm:gap-5 pb-6 sm:pb-8 lg:pb-10">
          <p {...R(0, 'font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-coral')}>
            You think it. We make it real.
          </p>
          <h1 {...R(1, 'font-display font-semibold text-white text-[34px] leading-[1.06] xs:text-[38px] sm:text-[52px] lg:text-[60px] xl:text-[68px] tracking-[-0.045em] lg:leading-[1.02] text-balance')}>
            <span className="sm:block lg:whitespace-nowrap">Websites, apps and AI agents</span>{' '}
            <span className="sm:block text-white/50 lg:whitespace-nowrap">for growing businesses.</span>
          </h1>

          <div className="mt-1 sm:mt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <p {...R(3, 'lg:col-span-6 font-display text-[15px] sm:text-lg text-white/65 leading-relaxed tracking-[-0.01em] max-w-[34rem]')}>
              We design and build your product from the first call to launch, then stay on for support.
              You own every line of code.
            </p>

            <div {...R(4, 'lg:col-span-6 flex flex-col gap-3 lg:items-end pointer-events-auto')}>
              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3 w-full sm:w-auto">
                <StartProjectButton className="w-full sm:w-auto" />
                <BookCallButton className="w-full sm:w-auto" />
              </div>
              <p className="font-display text-[13px] text-white/45 tracking-[-0.005em]">
                Free 15-minute discovery call, no commitment.
              </p>
            </div>
          </div>
        </div>

        {/* Stack strip */}
        <div {...R(5, 'border-t border-white/10 py-4 sm:py-5 pr-16 xl:pr-0 flex items-center gap-6 pointer-events-auto')}>
          <span className="hidden md:block font-mono text-[11px] uppercase tracking-[0.2em] text-white/35 whitespace-nowrap">
            Built with
          </span>
          <ul className="flex-1 flex items-center justify-between md:justify-start gap-4 sm:gap-7 overflow-hidden" aria-label="Technologies we build with">
            {STACK.map(([file, name], i) => (
              <li key={file} className={i > 5 ? 'hidden sm:block' : ''}>
                <img
                  src={`/assets/tech/${file}.svg`}
                  alt={name}
                  title={name}
                  width="20"
                  height="20"
                  loading="lazy"
                  className="w-[18px] h-[18px] sm:w-5 sm:h-5 invert opacity-40 transition-opacity duration-200 hover:opacity-90"
                />
              </li>
            ))}
          </ul>
          <a
            href="#about"
            className="hidden sm:inline-flex items-center gap-2 text-[13px] font-display text-white/50 hover:text-white transition-colors whitespace-nowrap"
          >
            Scroll
            <svg className="w-3.5 h-3.5 text-coral animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
