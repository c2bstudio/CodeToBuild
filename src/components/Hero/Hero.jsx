import React from 'react';
import { Link } from 'react-router-dom';
import { openEstimatorModal, openScheduleModal } from '../../lib/leadAutomation';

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
      className={`inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full border border-white/15 bg-black/20 backdrop-blur-md text-white text-[15px] font-medium tracking-[-0.01em] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-px hover:bg-white/[0.09] hover:border-white/30 active:translate-y-0 active:scale-[0.98] select-none cursor-pointer whitespace-nowrap ${className}`}
    >
      Book a call
    </button>
  );
}


/**
 * The work, not a mood: one of our live websites in a browser, a phone layout we shipped,
 * and the kind of AI agent we build, answering and booking a call. Each promise in the
 * headline (websites, apps, AI agents) has its picture.
 */
function WorkShowcase() {
  return (
    <div className="relative w-full max-w-[600px] mx-auto lg:mx-0 lg:ml-auto">
      {/* Browser: Campa Redesign */}
      <Link
        to="/projects/campa-redesign"
        aria-label="Campa Redesign case study"
        className="group block rounded-xl sm:rounded-2xl overflow-hidden border border-white/12 bg-[#141416] shadow-[0_30px_80px_-24px_rgba(0,0,0,0.9)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <div className="flex items-center gap-1.5 px-3 sm:px-4 h-7 sm:h-9 border-b border-white/10 bg-[#18181B]">
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white/15" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white/15" />
          <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-white/15" />
          <span className="ml-3 flex-1 max-w-[260px] h-4 sm:h-5 rounded-md bg-white/[0.06] text-[9px] sm:text-[11px] leading-4 sm:leading-5 px-2 text-white/45 font-display truncate">
            camparedign.vercel.app
          </span>
        </div>
        <div className="overflow-hidden aspect-[1440/700]">
          <img
            src="/assets/images/works/campa-redesign.webp"
            alt="Campa Redesign website: a purple Campa Cola can with the five flavours listed beside it"
            width="1440"
            height="700"
            fetchpriority="high"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.025]"
          />
        </div>
      </Link>

      {/* Phone: AK Constructions */}
      <Link
        to="/projects/ak-constructions"
        aria-label="AK Constructions case study"
        className="group absolute -bottom-6 sm:-bottom-10 -left-2 sm:-left-8 w-[23%] min-w-[78px] rounded-[16px] sm:rounded-[26px] p-[3px] sm:p-[5px] bg-[#1C1C1F] border border-white/15 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.95)] transition-transform duration-300 hover:-translate-y-0.5"
      >
        <div className="overflow-hidden rounded-[13px] sm:rounded-[21px] aspect-[390/844]">
          <img
            src="/assets/images/works/case/ak-constructions-2.webp"
            alt="AK Constructions website on a phone"
            width="390"
            height="844"
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      </Link>

      {/* AI agent card */}
      <div
        aria-label="Example of an AI agent we build"
        className="hidden sm:block absolute -bottom-14 right-0 w-[44%] min-w-[210px] max-w-[220px] xl:max-w-[260px] rounded-2xl border border-white/12 bg-[#121214]/90 backdrop-blur-xl p-3.5 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.95)] font-display"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="flex items-center gap-2 text-[12px] text-white/80 font-medium">
            <span className="w-5 h-5 rounded-md bg-coral/15 text-coral grid place-items-center text-[10px] font-semibold">AI</span>
            Lead agent
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-emerald-400/90">
            <span className="relative flex w-1.5 h-1.5">
              <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-60" />
              <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </span>
            Live
          </span>
        </div>
        <div className="flex flex-col gap-2 text-[11.5px] leading-snug">
          <p className="self-end max-w-[85%] rounded-xl rounded-br-sm bg-white/[0.08] text-white/85 px-2.5 py-1.5">
            Can you build online booking for our clinic?
          </p>
          <p className="self-start max-w-[90%] rounded-xl rounded-bl-sm bg-coral/15 text-white/90 px-2.5 py-1.5">
            Yes. I have noted two branches and online payments. Shall I book a call?
          </p>
          <div className="mt-1 flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[11px] text-white/75">
            <svg className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            Call booked, Tue 11:00
          </div>
        </div>
      </div>
    </div>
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
      className={`relative w-full flex-shrink-0 h-[calc(100svh-3.5rem)] sm:h-[calc(100vh-4rem)] min-h-[600px] overflow-hidden transition-opacity duration-500 ease-out ${
        isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Copy and actions */}
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 flex flex-col justify-end pointer-events-none">
        <div className="flex-1 min-h-0 flex flex-col lg:grid lg:grid-cols-12 gap-12 sm:gap-16 lg:gap-14 xl:gap-24 lg:content-center lg:items-center pt-9 sm:pt-14 lg:pt-0 lg:pb-6">
          {/* Phones: the showcase sits under the copy and runs off the bottom edge with a soft fade */}
          <div {...R(4, 'order-2 lg:col-span-6 relative flex-1 lg:flex-none flex items-center min-h-[180px] pointer-events-auto px-3 sm:px-12 lg:px-0 pb-10 sm:pb-16 lg:pb-0')}>
            <WorkShowcase />
          </div>
          <div className="order-1 lg:col-span-6 flex flex-col gap-5 sm:gap-6 xl:gap-7">
            <p {...R(0, 'font-mono text-[11px] sm:text-xs uppercase tracking-[0.22em] text-coral')}>
              You think it. We make it real.
            </p>
            <h1 {...R(1, 'font-display font-semibold text-white text-[32px] leading-[1.08] xs:text-[36px] sm:text-[52px] lg:text-[46px] xl:text-[58px] tracking-[-0.045em] lg:leading-[1.02] text-balance')}>
              Websites, apps and AI agents <span className="text-white/50">for growing businesses.</span>
            </h1>
            <p {...R(2, 'font-display text-[15px] sm:text-lg lg:text-base xl:text-lg text-white/70 leading-relaxed tracking-[-0.01em] max-w-[34rem]')}>
              We design and build your product from the first call to launch, then stay on for support.
              You own every line of code.
            </p>

            <div {...R(3, 'mt-2 sm:mt-3 flex flex-col gap-3.5 pointer-events-auto')}>
              <div className="grid grid-cols-2 sm:flex gap-2.5 sm:gap-3 w-full sm:w-auto">
                <StartProjectButton className="w-full sm:w-auto" />
                <BookCallButton className="w-full sm:w-auto" />
              </div>
              <p className="font-display text-[13px] text-white/50 tracking-[-0.005em]">
                Free 15-minute discovery call, no commitment.
              </p>
            </div>
          </div>
        </div>

        {/* Stack strip */}
        <div {...R(5, 'hidden sm:flex border-t border-white/10 py-5 pr-16 xl:pr-0 items-center gap-6 pointer-events-auto')}>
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
