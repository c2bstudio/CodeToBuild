import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, Shield, Cpu, Target, Compass, Award } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import LightStreamBackground from '../components/LightStream/LightStreamBackground';
import { usePageMeta } from '../lib/seo';

export default function AboutPage() {
  usePageMeta({
    title: 'About C2B Studio (Code2Build) | Engineering Philosophy & Standards',
    description:
      'Learn how C2B Studio engineers 99.9% uptime software, sub-second global web experiences, and 100% client-owned IP across SaaS, mobile apps, and AI automations.',
    path: '/about',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://c2b-studio.vercel.app/' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://c2b-studio.vercel.app/about' },
      ],
    },
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const corePillars = [
    {
      icon: Target,
      title: 'We Think With Purpose',
      description: 'Strategy before syntax. Every line of code, database schema, and micro-interaction is guided by your commercial business objectives and retention metrics.',
    },
    {
      icon: Compass,
      title: 'We Design With Intent',
      description: 'We treat design as a strategic business multiplier, crafting bespoke interfaces that captivate attention, build instant credibility, and convert visitors into clients.',
    },
    {
      icon: Cpu,
      title: 'We Build To Work',
      description: 'Production-hardened architectures engineered for 99+ Lighthouse speed scores, fluid 60fps animations, strict role security, and multi-tenant scale.',
    },
  ];

  const milestones = [
    { number: '99.9%', label: 'Uptime & Reliability Target' },
    { number: '<1s', label: 'Global Edge Response Times' },
    { number: '100%', label: 'Source Code & IP Transfer' },
    { number: '24h', label: 'Inquiry Response Guarantee' },
  ];

  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] text-white selection:bg-coral selection:text-white relative overflow-x-hidden font-sans">
      
      {/* Background Luminous Light Stream */}
      <LightStreamBackground isVisible={true} />

      {/* =========================================================================
          TOP NAVIGATION BAR
         ========================================================================= */}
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
            <Link to="/" state={{ scrollTo: 'approach' }} className="hover:text-coral transition-colors">
              Our Process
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

      {/* =========================================================================
          MAIN ABOUT PAGE CONTENT
         ========================================================================= */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-20 flex flex-col gap-16 sm:gap-24">
        
        {/* Hero Section */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none">
            <span>ABOUT C2B STUDIO</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/95 tracking-tight leading-[1.08]">
            You think it.<br />
            We make it real.
          </h1>

          <p className="text-lg sm:text-xl text-zinc-300 font-normal leading-relaxed max-w-3xl">
            C2B Studio (Code2Build) is an independent software and digital innovation studio. We partner with ambitious founders, high-growth startups, and visionary enterprises to turn complex ideas into fluid, scalable digital realities.
          </p>
        </div>

        {/* Narrative / Manifesto Section */}
        <div className="w-full rounded-2xl sm:rounded-3xl bg-[#121214]/90 border border-white/10 p-6 sm:p-10 lg:p-14 shadow-2xl flex flex-col lg:flex-row gap-10 lg:gap-16 items-start justify-between">
          <div className="flex flex-col gap-5 max-w-xl">
            <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">
              OUR MISSION &amp; PHILOSOPHY
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight">
              Shaping meaningful digital experiences with zero compromise on craft.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              We started C2B Studio with a single conviction: modern software should not be slow, bloated, or generic. We bridge strategic product thinking with editorial visual design and deep full-stack engineering to build digital tools people love using every day.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 w-full lg:max-w-md">
            {milestones.map((m, idx) => (
              <div key={idx} className="p-4 sm:p-5 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-1.5">
                <span className="text-2xl sm:text-3xl font-mono text-coral font-bold">{m.number}</span>
                <span className="text-[11px] sm:text-xs text-zinc-400 font-normal">{m.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Core Pillars */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold">
              HOW WE OPERATE
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal text-white tracking-tight">
              Our 3 Architectural Guarantees
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {corePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#121214]/80 border border-white/10 flex flex-col gap-4 shadow-xl hover:border-coral/40 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-xl font-medium text-white tracking-tight pt-1">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="w-full rounded-2xl sm:rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#18181e] via-[#141418] to-[#18181e] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 shadow-2xl">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">
              READY TO BUILD?
            </span>
            <h3 className="text-2xl sm:text-3xl font-normal text-white">
              Let&apos;s build something extraordinary together.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Have a product vision, an app concept, or an operational challenge? We’re ready to bring it to life.
            </p>
          </div>

          <Link
            to="/"
            state={{ scrollTo: 'contact' }}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white font-medium text-xs sm:text-sm tracking-wide shadow-coral-glow transition-all duration-300 active:scale-[0.98] select-none flex-shrink-0"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
