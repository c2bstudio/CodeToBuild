import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowLeft, ArrowRight, Sparkles, Code2, Globe, Cpu, Layers } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import LightStreamBackground from '../components/LightStream/LightStreamBackground';
import { usePageMeta } from '../lib/seo';
import { SEO_PAGES } from '../data/seoPages';

const ALL_PROJECTS = [
  {
    id: '01',
    title: 'Orbenyx Technologies',
    category: 'Websites',
    tagline: 'Modern Storytelling Website for Tech Startup',
    description:
      'A bespoke digital experience designed to present complex software capabilities through cinematic typography, micro-interactions, and 3D architectural elements.',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'WebGL'],
    year: '2025',
    link: 'https://orbenyx-portfolio.vercel.app/',
    image: '/assets/images/works/orbenyx.jpg',
    featured: true,
  },
  {
    id: '02',
    title: 'Prathap Creative Development',
    category: 'Web Applications',
    tagline: 'Creative Developer Portfolio & 3D Canvas Showcase',
    description:
      'An interactive developer portfolio dedicated to fluid digital experiences, custom WebGL canvas particles, and ultra-high-performance frontend engineering.',
    tags: ['React', 'Three.js', 'Canvas 3D', 'Tailwind CSS'],
    year: '2025',
    link: 'https://prathapdev.vercel.app/',
    image: '/assets/images/works/project-2.png',
    featured: true,
  },
  {
    id: '08',
    title: 'AK Constructions',
    category: 'Websites',
    tagline: 'Design-Build Website for an Architecture & Construction Practice',
    description:
      'A website for an architecture, engineering and construction practice, taking visitors from the first architectural sketch to the finished building, with clear routes to start a project or explore past work.',
    tags: ['React', 'Vite', 'Canvas Animation'],
    year: '2026',
    link: 'https://akconstructions.vercel.app/',
    image: '/assets/images/works/ak-constructions.webp',
    featured: true,
  },
  {
    id: '03',
    title: 'Nexus Cloud Analytics',
    category: 'SaaS',
    tagline: 'Multi-Tenant Cloud Analytics & Decision Platform',
    description:
      'A scalable multi-tenant SaaS platform featuring automated Stripe subscription metering, custom workspace permissions, and real-time webhook event processing.',
    tags: ['Next.js', 'PostgreSQL', 'Stripe Billing', 'Redis', 'Docker'],
    year: '2025',
    link: 'https://orbenyx-portfolio.vercel.app/',
    gradient: 'from-[#1a120b] via-[#24140c] to-[#0d0d0f]',
    accentColor: '#FA4501',
  },
  {
    id: '04',
    title: 'Pulse Luxury Headless Store',
    category: 'Websites',
    tagline: 'High-Conversion Headless Brand Experience',
    description:
      'A sub-second headless storefront with localized currencies, real-time inventory synchronization, dynamic filtering, and custom checkout flows.',
    tags: ['Next.js 14', 'Shopify Storefront', 'Stripe', 'Tailwind'],
    year: '2024',
    link: 'https://orbenyx-portfolio.vercel.app/',
    gradient: 'from-[#12141c] via-[#101424] to-[#0a0b10]',
    accentColor: '#3B82F6',
  },
  {
    id: '05',
    title: 'Aura Health Clinical OS',
    category: 'Web Applications',
    tagline: 'Telemedicine & Clinical Management Dashboard',
    description:
      'A secure HIPAA-compliant operating system for modern clinics, unifying patient scheduling, real-time video consults, and automated diagnostic records.',
    tags: ['React', 'Node.js', 'Fastify', 'PostgreSQL', 'Tailwind'],
    year: '2024',
    link: 'https://prathapdev.vercel.app/',
    gradient: 'from-[#141814] via-[#102016] to-[#0a0f0c]',
    accentColor: '#10B981',
  },
  {
    id: '06',
    title: 'Verve Enterprise ERP & Operations',
    category: 'CRM & ERP',
    tagline: 'Internal Operations & Automated Invoicing Suite',
    description:
      'A unified operational backbone orchestrating global supply chain inventory, staff analytics, automated compliance audits, and real-time P&L reporting.',
    tags: ['TypeScript', 'Cloudflare Workers', 'Supabase', 'Tailwind'],
    year: '2024',
    link: 'https://prathapdev.vercel.app/',
    gradient: 'from-[#18121a] via-[#201024] to-[#0d0912]',
    accentColor: '#A855F7',
  },
  {
    id: '07',
    title: 'Apex Performance Mobile Suite',
    category: 'Mobile App Development',
    tagline: 'Cross-Platform Native Health & Biometric Tracking App',
    description:
      'An offline-first cross-platform mobile application engineered with fluid 60fps gesture physics, biometric FaceID security, and background cloud synchronization.',
    tags: ['React Native', 'Expo', 'iOS', 'Android', 'SQLite'],
    year: '2025',
    link: 'https://prathapdev.vercel.app/',
    gradient: 'from-[#1c1410] via-[#24160c] to-[#0a0808]',
    accentColor: '#FB581F',
  },
];

const CATEGORIES = [
  'All',
  'Web Applications',
  'Mobile App Development',
  'SaaS',
  'CRM & ERP',
  'Websites',
  'Automations',
];

export default function ProjectsPage() {
  usePageMeta({
    title: SEO_PAGES.projects.title,
    description: SEO_PAGES.projects.description,
    path: SEO_PAGES.projects.path,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://code-to-build-dun.vercel.app/' },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://code-to-build-dun.vercel.app/projects' },
      ],
    },
  });

  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects =
    activeCategory === 'All'
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full min-h-screen bg-[#0B0B0B] text-white selection:bg-coral selection:text-white relative overflow-x-hidden font-sans">
      
      {/* Background Luminous Light Stream */}
      <LightStreamBackground isVisible={true} />

      {/* =========================================================================
          TOP NAVIGATION BAR
         ========================================================================= */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 px-5 sm:px-10 flex items-center justify-between bg-[#0B0B0B]/75 text-white/90 backdrop-blur-xl border-b border-white/10">
        
        {/* Brand Logo -> Back to Home */}
        <Link to="/" className="flex items-center gap-2 group" title="Return to Home">
          <img
            src="/assets/images/c23-studio-orange-vector-logo.png"
            alt="C2B Studio"
            className="w-[115px] sm:w-[130px] md:w-[140px] h-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6 sm:gap-8">
          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs lg:text-sm font-medium text-white/80">
            <Link to="/" className="hover:text-coral transition-colors flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
            <Link to="/services" className="hover:text-coral transition-colors">
              Services
            </Link>
            <Link to="/" state={{ scrollTo: 'approach' }} className="hover:text-coral transition-colors">
              Our Process
            </Link>
            <Link to="/" state={{ scrollTo: 'about' }} className="hover:text-coral transition-colors">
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

      {/* =========================================================================
          MAIN PAGE CONTENT
         ========================================================================= */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-20 flex flex-col gap-14 sm:gap-20">
        
        {/* Header Hero Intro */}
        <div className="flex flex-col gap-5 sm:gap-6 max-w-4xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/95 tracking-tight leading-[1.08]">
            Selected Works &amp;<br />
            Digital Products.
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl">
            A curated showcase of bespoke websites, web applications, and autonomous AI systems built for ambitious founders and brands who demand clarity, speed, and lasting impact.
          </p>
        </div>

        {/* Category Filters Bar */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 pb-2 border-b border-white/10">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all duration-300 cursor-pointer select-none ${
                  isActive
                    ? 'bg-coral text-white shadow-coral-glow'
                    : 'bg-[#141418] text-zinc-400 hover:text-white hover:bg-[#1c1c22] border border-white/5'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid: Exactly matches Selected Works compact card style */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 sm:gap-x-12 gap-y-12 sm:gap-y-16 max-w-5xl mx-auto w-full">
          {filteredProjects.map((project) => (
            <article key={project.id} className="w-full flex flex-col border-none bg-transparent">
              {/* Visual Image Window (Aspect 2.06:1 perfectly matches Selected Works) */}
              <a
                href={project.link}
                target={project.link.startsWith('http') ? '_blank' : '_self'}
                rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.6)] bg-[#121214] border-0 group/img cursor-pointer"
                style={{ aspectRatio: '2.06 / 1' }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center block transition-transform duration-500 group-hover/img:scale-[1.03]"
                  />
                ) : (
                  <div
                    className={`w-full h-full bg-gradient-to-br ${project.gradient || 'from-[#141418] to-[#08080a]'} flex items-center justify-center p-6`}
                  >
                    <span className="text-xl sm:text-2xl font-medium tracking-tight text-white/40 font-mono">
                      {project.title}
                    </span>
                  </div>
                )}
              </a>

              {/* Metadata Footer Directly Below Image */}
              <div className="mt-4 flex items-start justify-between gap-3 px-1">
                <div className="space-y-1 max-w-[70%]">
                  <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <a
                  href={project.link}
                  target={project.link.startsWith('http') ? '_blank' : '_self'}
                  rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors whitespace-nowrap pt-1 self-start"
                >
                  <span className="border-b border-zinc-600 group-hover:border-white pb-0.5 transition-colors">
                    EXPLORE PROJECT
                  </span>
                  <span className="text-coral transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Collaboration CTA Card */}
        <div className="w-full rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#161619] via-[#1c1815] to-[#161619] border border-white/10 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-xs font-mono tracking-widest text-coral uppercase">
              HAVE A VISION IN MIND?
            </span>
            <h2 className="text-2xl sm:text-3xl font-normal text-white tracking-tight">
              Let&apos;s build something extraordinary together.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
              From concept validation and high-fashion UI/UX design to production-grade web systems and AI automations.
            </p>
          </div>

          <Link
            to="/"
            state={{ scrollTo: 'contact' }}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-coral-glow hover:shadow-lg active:scale-[0.98] select-none flex-shrink-0"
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
