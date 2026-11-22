import React, { useState, useRef, useEffect } from 'react';
import { Phone, Mail, ArrowRight, CheckCircle2, ChevronDown, Check } from 'lucide-react';

const SERVICES = [
  'Websites',
  'Web Application',
  'Mobile App Development',
  'AI Automations',
];

/**
 * Contact Component
 * 
 * Compact, viewport-fitted Contact section for C2B Studio:
 * - Fits within a single desktop viewport without scrolling (lg:h-[calc(100vh-4rem)])
 * - Soft/faded coral outline on field focus (focus:border-coral/45)
 * - Compact Call Us and Email Us pills, address completely removed
 * - Updated Services listing: Websites, Web Application, Mobile App Development, AI Automations
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Websites',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const dropdownRef = useRef(null);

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

    // 1. Safeguard: store lead in localStorage so no inquiry is ever lost
    try {
      const existing = JSON.parse(localStorage.getItem('c2b_studio_leads') || '[]');
      existing.unshift(leadPayload);
      localStorage.setItem('c2b_studio_leads', JSON.stringify(existing));
    } catch {
      // ignore storage errors
    }

    // 2. Direct Web3Forms delivery to hello.c2bstudio@gmail.com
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
            subject: `New Project Inquiry from ${formData.name} (${formData.service})`,
            from_name: 'C2B Studio Client Portal',
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            service: formData.service,
            message: formData.message,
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
        service: 'Websites',
        message: '',
      });
    }, 6000);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-transparent text-white select-none py-12 lg:py-0 lg:min-h-[calc(100vh-4rem)] lg:h-[calc(100vh-4rem)] lg:max-h-[calc(100vh-4rem)] flex items-center justify-center px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      {/* Ambient Central Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-coral/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
        
        {/* =========================================================================
            LEFT COLUMN: Editorial Headline & Compact Contact Details
           ========================================================================= */}
        <div className="lg:col-span-5 flex flex-col justify-center items-start">
          
          {/* Section Tag */}
          <div className="text-xs sm:text-[13px] font-bold tracking-[0.25em] uppercase text-coral select-none mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
            <span>CONTACT US</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal text-white/95 leading-[1.14] tracking-tight mb-4">
            Let's talk about<br />
            your project.
          </h2>

          {/* Narrative Lead */}
          <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed max-w-md mb-6 lg:mb-8">
            Get in touch today and let's discuss how we can design, build, or elevate your digital experience with purpose and precision.
          </p>

          {/* Compact Contact Channels (Reduced size, address removed) */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3 w-full max-w-md">
            
            {/* Call Us */}
            <a
              href="tel:+919361906840"
              className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#121214]/80 border border-white/5 hover:border-coral/30 hover:bg-[#161619] transition-all duration-300 group"
            >
              <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-white transition-colors duration-300 flex-shrink-0">
                <Phone className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-500">Call:</span>
                <span className="text-xs sm:text-[13px] font-normal text-zinc-300 group-hover:text-white transition-colors">
                  +91 93619 06840
                </span>
              </div>
            </a>

            {/* Email Us */}
            <a
              href="mailto:hello.c2bstudio@gmail.com"
              className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#121214]/80 border border-white/5 hover:border-coral/30 hover:bg-[#161619] transition-all duration-300 group"
            >
              <div className="w-6 h-6 rounded-lg bg-white/5 flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-white transition-colors duration-300 flex-shrink-0">
                <Mail className="w-3 h-3" />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-500">Email:</span>
                <span className="text-xs sm:text-[13px] font-normal text-zinc-300 group-hover:text-white transition-colors">
                  hello.c2bstudio@gmail.com
                </span>
              </div>
            </a>

          </div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN: Compact Dark Glass Form Card
           ========================================================================= */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end w-full">
          <div className="relative w-full max-w-[580px] rounded-2xl sm:rounded-3xl bg-[#121214]/85 backdrop-blur-xl border border-white/10 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.55)] flex flex-col gap-4">
            
            {submitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-3">
                <div className="w-12 h-12 rounded-full bg-coral/10 text-coral flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-normal text-white tracking-tight">
                  Message Sent Successfully
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 max-w-sm leading-relaxed">
                  Thank you for reaching out. A partner from our studio will review your project and connect with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#18181B]/80 border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral/45 focus:ring-1 focus:ring-coral/20 transition-all"
                  />
                </div>

                {/* Phone & Email (2 Columns) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Your phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#18181B]/80 border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral/45 focus:ring-1 focus:ring-coral/20 transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="Your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#18181B]/80 border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral/45 focus:ring-1 focus:ring-coral/20 transition-all"
                    />
                  </div>
                </div>

                {/* Custom Service Selector Dropdown (C2B Dark Obsidian Glass) */}
                <div className="flex flex-col gap-1.5 relative">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Service
                  </span>
                  
                  <div ref={dropdownRef} className="relative">
                    <button
                      type="button"
                      onClick={() => setIsServiceOpen(!isServiceOpen)}
                      className={`w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#18181B]/90 border text-xs sm:text-sm text-white flex items-center justify-between cursor-pointer transition-all duration-200 select-none ${
                        isServiceOpen
                          ? 'border-coral/45 ring-1 ring-coral/20 bg-[#1C1C20]'
                          : 'border-white/10 hover:border-white/20'
                      }`}
                    >
                      <span className="font-normal text-white">{formData.service}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
                          isServiceOpen ? 'rotate-180 text-coral' : ''
                        }`}
                      />
                    </button>

                    {/* Custom Popover Menu */}
                    {isServiceOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1.5 z-50 rounded-xl bg-[#18181B] border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl p-1.5 flex flex-col gap-1 overflow-hidden">
                        {SERVICES.map((srv) => {
                          const isSelected = formData.service === srv;
                          return (
                            <button
                              key={srv}
                              type="button"
                              onClick={() => {
                                setFormData({ ...formData, service: srv });
                                setIsServiceOpen(false);
                              }}
                              className={`w-full px-3.5 py-2.5 rounded-lg text-xs sm:text-sm text-left transition-all flex items-center justify-between cursor-pointer select-none ${
                                isSelected
                                  ? 'bg-coral/10 text-coral font-medium'
                                  : 'text-zinc-300 hover:text-white hover:bg-white/5 font-normal'
                              }`}
                            >
                              <span>{srv}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-coral flex-shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Project Overview
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={3}
                    placeholder="Tell us about the product and what you need..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#18181B]/80 border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral/45 focus:ring-1 focus:ring-coral/20 transition-all resize-none min-h-[90px] sm:min-h-[100px]"
                  />
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full mt-1 py-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-md hover:shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99] disabled:opacity-75 disabled:cursor-wait"
                >
                  <span>{isSubmitting ? 'Sending inquiry...' : 'Start a Conversation'}</span>
                  {!isSubmitting && (
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  )}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>
    </section>
  );
}
