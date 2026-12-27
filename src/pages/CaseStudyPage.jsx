import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import LightStreamBackground from '../components/LightStream/LightStreamBackground';
import NotFoundPage from './NotFoundPage';
import { usePageMeta, SITE_URL } from '../lib/seo';
import { caseStudySchema } from '../data/pageSchema';
import { CASE_STUDIES, getCaseStudy, caseStudyPath } from '../data/caseStudies';

export default function CaseStudyPage() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);

  usePageMeta({
    title: study ? study.metaTitle : 'Project not found | C2B Studio',
    description: study ? study.metaDescription : '',
    path: study ? caseStudyPath(study.slug) : '/projects',
    schema: study ? caseStudySchema(study, SITE_URL) : null,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!study) return <NotFoundPage />;

  const index = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length];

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
            <Link to="/projects" className="hover:text-coral transition-colors flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Projects</span>
            </Link>
            <Link to="/services" className="hover:text-coral transition-colors">
              Services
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

      <main className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-20 flex flex-col gap-14 sm:gap-20">
        {/* Breadcrumb + title */}
        <section className="flex flex-col gap-6 max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            <Link to="/projects" className="hover:text-white transition-colors">
              Projects
            </Link>
            <span className="mx-2 text-zinc-700">/</span>
            <span className="text-coral">{study.title}</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/95 tracking-tight leading-[1.08]">{study.title}</h1>
          <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl">{study.summary}</p>

          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-4 pt-2 text-sm">
            {[
              ['Type', study.kind],
              ['Category', study.category],
              ['Year', study.year],
              ['Built with', study.stack.join(', ')],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col gap-1">
                <dt className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">{k}</dt>
                <dd className="text-zinc-200">{v}</dd>
              </div>
            ))}
          </dl>

          <a
            href={study.link}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-coral hover:bg-coral-hover text-white font-medium text-sm tracking-wide transition-all duration-300 shadow-coral-glow active:scale-[0.98] select-none"
          >
            <span>Visit the live site</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </section>

        {/* Cover */}
        <a
          href={study.link}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.6)] bg-[#121214] group"
          style={{ aspectRatio: '2.06 / 1' }}
        >
          <img
            src={study.cover}
            alt={study.coverAlt}
            fetchpriority="high"
            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </a>

        {/* Brief + approach */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">The brief</span>
            <p className="text-lg sm:text-xl text-white/90 leading-relaxed">{study.brief}</p>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-5">
            <h2 className="text-2xl sm:text-3xl font-normal text-white leading-tight">What we built</h2>
            {study.approach.map((p) => (
              <p key={p.slice(0, 24)} className="text-sm sm:text-base text-zinc-400 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section aria-label={`${study.title} screens`} className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-stretch">
          {study.gallery.map((g) => (
            <figure
              key={g.src}
              className={`rounded-2xl overflow-hidden bg-[#121214] border border-white/10 ${g.mobile ? 'sm:w-[28%] self-center sm:self-auto w-2/3' : 'flex-1'}`}
            >
              <img src={g.src} alt={g.alt} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
            </figure>
          ))}
        </section>

        {/* Features + outcome */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl sm:text-3xl font-normal text-white leading-tight">Key features</h2>
            <ul className="flex flex-col gap-3">
              {study.features.map((f) => (
                <li key={f} className="flex items-baseline gap-3 text-sm sm:text-base text-zinc-300">
                  <span aria-hidden="true" className="w-3 h-px bg-coral translate-y-[-4px] flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="text-2xl sm:text-3xl font-normal text-white leading-tight">The result</h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">{study.outcome}</p>
            <Link
              to="/services/websites"
              className="self-start inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
            >
              Website design &amp; development <span className="text-coral">→</span>
            </Link>
          </div>
        </section>

        {/* Next project + CTA */}
        <section className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center border-t border-white/10 pt-10">
          <Link to={caseStudyPath(next.slug)} className="group flex flex-col gap-1">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500">Next project</span>
            <span className="text-2xl sm:text-3xl font-normal text-white group-hover:text-coral transition-colors">
              {next.title} <span className="text-coral">→</span>
            </span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full border border-white/15 hover:border-white/35 text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 active:scale-[0.98] select-none"
          >
            <span>Start a project like this</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
