import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, Mail, Check, MessageSquare, Clock, ShieldCheck } from 'lucide-react';
import Footer from '../components/Footer/Footer';
import LightStreamBackground from '../components/LightStream/LightStreamBackground';
import { usePageMeta } from '../lib/seo';

const SERVICES_LIST = [
  'Web Applications',
  'Mobile App Development',
  'SaaS',
  'CRM & ERP',
  'Websites',
  'Automations',
];

export default function ContactPage() {
  usePageMeta({
    title: 'Contact C2B Studio | Start a Project or Book a Strategy Call',
    description:
      'Get in touch with C2B Studio (Code2Build) for custom web applications, mobile apps, SaaS MVPs, CRM/ERP systems, and AI workflow automations. 24-hour response guarantee.',
    path: '/contact',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://c2b-studio.vercel.app/' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://c2b-studio.vercel.app/contact' },
      ],
    },
  });

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Web Applications',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsServiceOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const leadPayload = {
      ...formData,
      timestamp: new Date().toISOString(),
      recipient: 'hello.c2bstudio@gmail.com',
    };

    // 1. Safeguard: store lead in localStorage
    try {
      const existing = JSON.parse(localStorage.getItem('c2b_studio_leads') || '[]');
      existing.unshift(leadPayload);
      localStorage.setItem('c2b_studio_leads', JSON.stringify(existing));
    } catch {
      // ignore
    }

    // 2. Direct Web3Forms delivery
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY || 'c3bca1c8-600d-4ebf-ab37-576296b040c7';
    if (accessKey) {
      try {
        await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject: `Contact Page Inquiry: ${formData.name} (${formData.service})`,
            from_name: 'C2B Studio Contact Portal',
            ...leadPayload,
          }),
        });
      } catch {
        // network fallback
      }
    }

    setIsSubmitting(false);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        email: '',
        service: 'Web Applications',
        message: '',
      });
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
            <Link to="/about" className="hover:text-coral transition-colors">
              About
            </Link>
            <Link to="/services" className="hover:text-coral transition-colors">
              Services
            </Link>
            <Link to="/projects" className="hover:text-coral transition-colors">
              Selected Works
            </Link>
          </nav>

          <span className="text-xs font-mono text-coral font-medium uppercase tracking-wider hidden sm:inline">
            Direct Line: +91 93619 06840
          </span>
        </div>
      </header>

      {/* =========================================================================
          MAIN CONTACT PAGE CONTENT
         ========================================================================= */}
      <main className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-20 flex flex-col gap-12 sm:gap-16">
        
        {/* Intro */}
        <div className="flex flex-col gap-4 max-w-3xl">
          <span className="text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none">
            START A CONVERSATION
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/95 tracking-tight leading-[1.08]">
            Let&apos;s build your next digital breakthrough.
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 font-normal leading-relaxed">
            Fill in your project details below or contact us directly. We review every inquiry personally and reply within 24 hours with architectural feedback, timeline estimates, and next steps.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="w-full rounded-2xl sm:rounded-3xl bg-[#121214]/90 border border-white/10 p-6 sm:p-10 lg:p-14 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* Left Info Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 font-semibold">
                  DIRECT CONTACT CHANNELS
                </span>
                <h3 className="text-2xl font-normal text-white">
                  We’re ready when you are.
                </h3>
              </div>

              <div className="flex flex-col gap-3.5">
                <a
                  href="tel:+919361906840"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-coral/40 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-coral/10 text-coral flex items-center justify-center group-hover:bg-coral group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Call / WhatsApp</span>
                    <span className="text-xs sm:text-sm text-zinc-200 group-hover:text-white font-medium">+91 93619 06840</span>
                  </div>
                </a>

                <a
                  href="mailto:hello.c2bstudio@gmail.com"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-coral/40 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-coral/10 text-coral flex items-center justify-center group-hover:bg-coral group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Official Email</span>
                    <span className="text-xs sm:text-sm text-zinc-200 group-hover:text-white font-medium">hello.c2bstudio@gmail.com</span>
                  </div>
                </a>
              </div>

              <div className="pt-2 flex flex-col gap-3 text-xs text-zinc-400 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-coral" />
                  <span>Guaranteed response within 24 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-coral" />
                  <span>Strict NDA and client IP protection guaranteed</span>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="py-14 flex flex-col items-center justify-center text-center gap-3.5 bg-[#18181c] rounded-2xl border border-white/10 p-8">
                  <div className="w-12 h-12 rounded-full bg-coral/10 text-coral flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-xl font-normal text-white">Inquiry Received Successfully!</h4>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
                    Thank you, <strong>{formData.name}</strong>. We will review your project requirements for <strong>{formData.service}</strong> and get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Your Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Work Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5 relative" ref={dropdownRef}>
                      <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Service Needed</label>
                      <button
                        type="button"
                        onClick={() => setIsServiceOpen(!isServiceOpen)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white flex items-center justify-between text-left focus:outline-none focus:border-coral/50 transition-all"
                      >
                        <span>{formData.service}</span>
                        <span className="text-zinc-500 text-xs">▼</span>
                      </button>
                      {isServiceOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1 z-30 rounded-xl bg-[#18181B] border border-white/15 shadow-2xl py-1 overflow-hidden">
                          {SERVICES_LIST.map((srv) => (
                            <button
                              key={srv}
                              type="button"
                              onClick={() => {
                                setFormData({ ...formData, service: srv });
                                setIsServiceOpen(false);
                              }}
                              className="w-full px-4 py-2 text-left text-xs sm:text-sm text-zinc-300 hover:text-white hover:bg-white/10 transition-colors"
                            >
                              {srv}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Tell Us About Your Project</label>
                    <textarea
                      rows={4}
                      placeholder="Share a brief overview of your product goals, timeline, or tech stack requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-coral/50 transition-all resize-none min-h-[100px]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-2 py-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white font-medium text-xs sm:text-sm tracking-wide transition-all shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-75 disabled:cursor-wait"
                  >
                    <span>{isSubmitting ? 'Sending inquiry...' : 'Send Project Inquiry'}</span>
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
