import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Sparkles, Clock, ShieldCheck, Zap, Layers, Code, Bot, TrendingUp, Phone, Mail, Globe, Smartphone, Cloud, Database, Cpu } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import LightStreamBackground from '../components/LightStream/LightStreamBackground';
import { usePageMeta, SITE_URL } from '../lib/seo';
import { routeSchema } from '../data/pageSchema';
import { getServiceFaqs } from '../data/serviceFaqs';
import { SERVICES_CATALOG } from '../data/servicesCatalog';
import { SEO_PAGES, SERVICE_META_DESCRIPTIONS } from '../data/seoPages';
import { dispatchLead } from '../lib/leadAutomation';


export default function ServicesPage() {
  const { serviceSlug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialService = serviceSlug || searchParams.get('service') || 'web-applications';
  const [selectedServiceId, setSelectedServiceId] = useState(
    SERVICES_CATALOG[initialService] ? initialService : 'web-applications'
  );

  const [selectedSolution, setSelectedSolution] = useState(null);

  // Quick form inquiry state
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Switching service tabs navigates between /services/<id> routes; keep the reader's place.
    if (location.state?.keepScroll) return;
    window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const serviceFromUrl = serviceSlug || searchParams.get('service');
    if (serviceFromUrl && SERVICES_CATALOG[serviceFromUrl]) {
      setSelectedServiceId(serviceFromUrl);
    }
  }, [serviceSlug, searchParams]);

  const activeService = SERVICES_CATALOG[selectedServiceId] || SERVICES_CATALOG['web-applications'];

  // /services (and /services-pricing) is the hub page; /services/:slug are the detail pages.
  // Each gets its own canonical so Google doesn't treat the hub as a duplicate of a detail page.
  const isServiceDetail = Boolean(serviceSlug && SERVICES_CATALOG[serviceSlug]);
  const hubMeta = SEO_PAGES.services;
  usePageMeta({
    title: isServiceDetail ? `${activeService.heading} | C2B Studio` : hubMeta.title,
    description: isServiceDetail ? (SERVICE_META_DESCRIPTIONS[activeService.id] ?? activeService.headline) : hubMeta.description,
    path: isServiceDetail ? `/services/${activeService.id}` : '/services',
    schema: routeSchema(isServiceDetail ? `/services/${activeService.id}` : '/services', SITE_URL),
  });

  // Tabs switch the URL to /services/<id> so the address, <h1>, <title> and canonical always match.
  const handleSelectService = (id) => {
    setSelectedServiceId(id);
    setSelectedSolution(null);
    if (id !== serviceSlug) {
      navigate(`/services/${id}`, { state: { keepScroll: true } });
    }
  };

  const handleInquireSolution = (sol) => {
    setSelectedSolution(sol);
    // Smooth scroll down to inquiry section
    const el = document.getElementById('service-inquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const solutionName = selectedSolution ? selectedSolution.name : 'General Capabilities Inquiry';
    await dispatchLead({
      name: formState.name,
      phone: formState.phone,
      email: formState.email,
      service: `${activeService.title} — ${solutionName}`,
      message: formState.message || `Project inquiry regarding ${activeService.title} - ${solutionName}`,
      source: 'Services Page',
      company_website: e.target.elements.company_website?.value || '',
    });

    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', phone: '', email: '', message: '' });
      setSelectedSolution(null);
    }, 6000);
  };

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
            <Link to="/projects" className="hover:text-coral transition-colors">
              Selected Works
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
        
        {/* Header Intro */}
        <div className="flex flex-col gap-5 sm:gap-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none">
            <span>OUR DISCIPLINES &amp; ARCHITECTURAL CAPABILITIES</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/95 tracking-tight leading-[1.08]">
            {isServiceDetail ? (
              activeService.heading
            ) : (
              <>
                Specialized Engineering &amp;<br />
                Digital Solutions.
              </>
            )}
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed max-w-2xl">
            We partner with visionary founders and forward-thinking enterprises to build robust, scalable software. Explore our core service capabilities and specialized solution frameworks below.
          </p>

          <p className="text-sm text-zinc-500">
            Based in Hosur, Tamil Nadu, working with clients across India.{' '}
            <Link to="/software-company-hosur" className="text-white/80 hover:text-coral underline underline-offset-4 decoration-white/20 transition-colors">
              Software company in Hosur
            </Link>
          </p>
        </div>

        {/* =========================================================================
            5 SERVICE DISCIPLINE SWITCHER TABS
           ========================================================================= */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-[#141418]/80 border border-white/10 max-w-full overflow-x-auto scrollbar-none">
          {Object.values(SERVICES_CATALOG).map((srv) => {
            const isSelected = srv.id === selectedServiceId;
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => handleSelectService(srv.id)}
                className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer select-none whitespace-nowrap ${
                  isSelected
                    ? 'bg-coral text-white shadow-coral-glow font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{srv.title}</span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            ACTIVE SERVICE DETAIL HERO CARD
           ========================================================================= */}
        <div className="w-full rounded-2xl sm:rounded-3xl bg-[#121214]/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.55)] flex flex-col lg:flex-row items-start justify-between gap-8 lg:gap-14">
          
          {/* Left Narrative */}
          <div className="flex flex-col gap-4 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-coral font-medium">
              <span>{activeService.category}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight">
              {activeService.headline}
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed">
              {activeService.description}
            </p>

            {/* Tech Stack Pills */}
            <div className="pt-2 flex flex-col gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 font-semibold">
                Technologies &amp; Architecture
              </span>
              <div className="flex flex-wrap gap-2">
                {activeService.techStack.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Capabilities Grid */}
          <div className="flex flex-col gap-3 w-full lg:max-w-md pt-6 lg:pt-0 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-10">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              Capabilities &amp; Deliverables
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-1">
              {activeService.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-coral mt-1.5 flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================================
            3 SPECIALIZED SOLUTION FRAMEWORKS FOR ACTIVE SERVICE
           ========================================================================= */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl sm:text-2xl font-normal text-white tracking-tight">
              {activeService.title} Solutions &amp; Engagement Scopes
            </h3>
            <span className="text-xs font-mono text-zinc-500 hidden sm:inline">
              Tailored scopes designed around your product milestones
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {activeService.solutions.map((solution, idx) => {
              const isSelected = selectedSolution && selectedSolution.name === solution.name;

              return (
                <div
                  key={idx}
                  className={`relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    solution.popular
                      ? 'bg-[#151519] border-2 border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.45)] -translate-y-1'
                      : 'bg-[#121214]/80 border border-white/10 hover:border-white/20 shadow-xl'
                  }`}
                >
                  {/* Badge */}
                  {solution.badge && (
                    <div className="absolute -top-3 left-6">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold ${
                          solution.popular
                            ? 'bg-coral text-white shadow-coral-glow'
                            : 'bg-white/10 text-zinc-300 border border-white/10'
                        }`}
                      >
                        {solution.badge}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-col gap-4">
                    {/* Solution Title */}
                    <div className="pt-2">
                      <h4 className="text-xl font-medium text-white tracking-tight">
                        {solution.name}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                        {solution.description}
                      </p>
                    </div>

                    {/* Turnaround speed */}
                    <div className="py-2.5 border-y border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-coral" />
                        <span>Timeline:</span>
                      </div>
                      <span className="text-white font-medium">{solution.turnaround}</span>
                    </div>

                    {/* Feature Bullets */}
                    <div className="flex flex-col gap-2.5 pt-1">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 font-semibold">
                        Core Inclusions
                      </span>
                      {solution.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300 leading-snug">
                          <Check className="w-3.5 h-3.5 text-coral mt-0.5 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA */}
                  <div className="pt-6 mt-6 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => handleInquireSolution(solution)}
                      className={`w-full py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                        solution.popular || isSelected
                          ? 'bg-coral text-white hover:bg-white hover:text-black shadow-coral-glow'
                          : 'bg-white/10 text-white hover:bg-white hover:text-black border border-white/10'
                      }`}
                    >
                      <span>Inquire About This Solution</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FAQ: same Q&A as the FAQPage JSON-LD, so the markup matches visible content */}
        {isServiceDetail && (
          <section aria-labelledby="service-faq-heading" className="w-full flex flex-col gap-4">
            <h2 id="service-faq-heading" className="text-2xl sm:text-3xl font-normal text-white">
              {activeService.title}: common questions
            </h2>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {getServiceFaqs(activeService).map((faq) => (
                <details key={faq.question} className="group py-4">
                  <summary className="cursor-pointer list-none text-sm sm:text-base text-white/90 font-medium flex justify-between gap-4">
                    {faq.question}
                    <span aria-hidden="true" className="text-coral group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="pt-3 text-sm text-zinc-400 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* =========================================================================
            INQUIRY FORM DIRECTLY ON SERVICES PAGE
           ========================================================================= */}
        <div
          id="service-inquiry-form"
          className="w-full rounded-2xl sm:rounded-3xl bg-[#121214]/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_25px_60px_rgba(0,0,0,0.6)] scroll-mt-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Prompt */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-coral font-medium">
                START A CONVERSATION
              </span>

              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white leading-tight">
                Discuss your project roadmap with our team.
              </h3>

              <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                Selected Discipline: <strong className="text-white">{activeService.title}</strong>
                {selectedSolution && (
                  <span> — Framework: <strong className="text-coral">{selectedSolution.name}</strong></span>
                )}
                . Send us your requirements and we will reply within 24 hours with architectural recommendations, scope outlines, and delivery schedules.
              </p>

              <div className="pt-2 flex flex-col gap-2 text-xs font-mono text-zinc-400">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-coral" />
                  <span>Call / WhatsApp: +91 90424 69415</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-coral" />
                  <span>Email: hello@c2bstudio.in</span>
                </div>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="py-12 flex flex-col items-center justify-center text-center gap-3 bg-[#18181c] rounded-2xl border border-white/10 p-8">
                  <div className="w-12 h-12 rounded-full bg-coral/10 text-coral flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-normal text-white tracking-tight">
                    Inquiry Received Successfully!
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
                    Thank you for reaching out. We will review your project requirements for <strong>{activeService.title}</strong> and connect with you shortly at {formState.email || 'your email'}.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  {/* Honeypot: invisible to people, bots fill it and get silently dropped */}
                  <input type="text" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formState.phone}
                        onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Work Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Project Goals or Specific Requirements
                    </label>
                    <textarea
                      rows={3}
                      placeholder={`Tell us about your project, timeline, or any specific requirements for ${activeService.title}...`}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-white/30 transition-all resize-none min-h-[90px]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-75 disabled:cursor-wait"
                  >
                    <span>{isSubmitting ? 'Sending inquiry...' : `Inquire for ${activeService.title}`}</span>
                    {!isSubmitting && <ArrowRight className="w-3.5 h-3.5" />}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>

      </main>

      {/* Global Footer */}
      <Footer />

    </div>
  );
}
