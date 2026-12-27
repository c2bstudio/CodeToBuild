import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import LightStreamBackground from '../components/LightStream/LightStreamBackground';
import { usePageMeta, SITE_URL } from '../lib/seo';
import { routeSchema } from '../data/pageSchema';
import { SEO_PAGES } from '../data/seoPages';
import { HOSUR_PAGE } from '../data/hosurPage';
import { SERVICES_CATALOG } from '../data/servicesCatalog';
import { openScheduleModal } from '../lib/leadAutomation';

const PAGE = SEO_PAGES.hosur;

export default function HosurPage() {
  usePageMeta({
    title: PAGE.title,
    description: PAGE.description,
    path: PAGE.path,
    schema: routeSchema(PAGE.path, SITE_URL),
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] text-white selection:bg-coral selection:text-white relative overflow-x-hidden font-sans">
      <LightStreamBackground isVisible={true} />

      <header className="fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 px-5 sm:px-10 flex items-center justify-between bg-[#0B0B0B]/75 text-white/90 backdrop-blur-xl border-b border-white/10">
        <Link to="/" className="flex items-center gap-2 group" title="Return to Home">
          <img
            src="/assets/images/c23-studio-orange-vector-logo.png"
            alt="C2B Studio"
            className="w-[115px] sm:w-[130px] md:w-[140px] h-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        <div className="flex items-center gap-6 sm:gap-8">
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs lg:text-sm font-medium text-white/80">
            <Link to="/" className="hover:text-coral transition-colors flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <Link to="/services" className="hover:text-coral transition-colors">
              Services
            </Link>
            <Link to="/projects" className="hover:text-coral transition-colors">
              Selected Works
            </Link>
            <Link to="/about" className="hover:text-coral transition-colors">
              About
            </Link>
          </nav>

          <Link
            to="/"
            state={{ scrollTo: 'contact' }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide bg-coral hover:bg-coral-hover text-white transition-all duration-300 shadow-coral-glow hover:shadow-coral-glow-lg active:scale-[0.98] select-none"
          >
            <span>Say Hello</span>
          </Link>
        </div>
      </header>

      <main className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-20 flex flex-col gap-16 sm:gap-24">
        {/* Hero */}
        <section className="flex flex-col gap-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>{HOSUR_PAGE.eyebrow}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/95 tracking-tight leading-[1.08]">
            {PAGE.heading}
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl">{HOSUR_PAGE.intro}</p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <button
              type="button"
              onClick={() => openScheduleModal('Web Applications')}
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full bg-coral hover:bg-coral-hover text-white font-medium text-sm tracking-wide transition-all duration-300 shadow-coral-glow active:scale-[0.98] select-none cursor-pointer"
            >
              <span>Book a free call</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full border border-white/15 hover:border-white/35 text-white/90 hover:text-white font-medium text-sm tracking-wide transition-all duration-300 active:scale-[0.98] select-none"
            >
              See our work
            </Link>
          </div>
        </section>

        {/* What we build */}
        <section aria-labelledby="hosur-builds" className="flex flex-col gap-8 sm:gap-10">
          <div className="flex flex-col gap-3 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">What we build</span>
            <h2 id="hosur-builds" className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight">
              Software for businesses in Hosur
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 sm:gap-y-12">
            {HOSUR_PAGE.builds.map((b) => (
              <Link key={b.service} to={`/services/${b.service}`} className="group flex flex-col gap-3 border-t border-white/10 pt-6">
                <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight group-hover:text-coral transition-colors">
                  {b.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{b.text}</p>
                <span className="mt-auto pt-1 inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400 group-hover:text-white transition-colors">
                  {SERVICES_CATALOG[b.service]?.title}
                  <span className="text-coral transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* How we work + areas */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">How we work</span>
              <h2 className="text-2xl sm:text-3xl font-normal text-white leading-tight">From first call to launch</h2>
            </div>
            <ol className="flex flex-col gap-6">
              {HOSUR_PAGE.steps.map(([title, text], i) => (
                <li key={title} className="flex gap-5">
                  <span className="text-sm font-mono text-coral pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base sm:text-lg font-medium text-white">{title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">Where we work</span>
              <h2 className="text-2xl sm:text-3xl font-normal text-white leading-tight">Based in Hosur, working across India</h2>
            </div>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              We are based in Hosur, in Tamil Nadu&apos;s Krishnagiri district, next to Bengaluru. We work with businesses nearby and, over
              video calls, with clients anywhere in India and abroad.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-zinc-300">
              {HOSUR_PAGE.areas.map((a) => (
                <li key={a} className="flex items-center gap-2">
                  <span aria-hidden="true" className="w-3 h-px bg-coral" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="hosur-faq" className="flex flex-col gap-6 max-w-4xl">
          <h2 id="hosur-faq" className="text-2xl sm:text-3xl font-normal text-white">
            Common questions
          </h2>
          <div className="flex flex-col divide-y divide-white/10 border-y border-white/10">
            {HOSUR_PAGE.faqs.map((f) => (
              <details key={f.question} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-base sm:text-lg text-white">
                  <span>{f.question}</span>
                  <span aria-hidden="true" className="text-coral transition-transform duration-300 group-open:rotate-45 text-xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="w-full rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#161619] via-[#1c1815] to-[#161619] border border-white/10 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-xs font-mono tracking-widest text-coral uppercase">Hosur · Bengaluru · India</span>
            <h2 className="text-2xl sm:text-3xl font-normal text-white tracking-tight">Tell us what you want to build.</h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              We reply within 24 hours with questions, an approach and next steps.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-coral-glow hover:shadow-lg active:scale-[0.98] select-none flex-shrink-0"
          >
            <span>Start a project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
