import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ShieldCheck, FileText } from 'lucide-react';

/**
 * Footer Component
 * 
 * Adapted with C2B Studio UI:
 * - Brand logo & "Engineered by @C2BStudio"
 * - Interactive "Share Thoughts On X" pill
 * - Nav columns: PAGES, SOCIALS, LEGAL (Active Privacy Policy & Terms modals)
 * - Massive architectural low-contrast gradient wordmark: "Code2Build"
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [activeModal, setActiveModal] = useState(null); // 'privacy' | 'terms' | null

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null);
    };
    if (activeModal) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeModal]);

  return (
    <footer className="relative w-full bg-[#08080A] text-white border-t border-white/10 pt-16 sm:pt-20 lg:pt-24 pb-8 overflow-hidden select-none">
      
      {/* Upper Content Section */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col gap-12 sm:gap-16">
        
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start justify-between">
          
          {/* Left Brand Column */}
          <div className="md:col-span-5 lg:col-span-6 flex flex-col items-start gap-4 sm:gap-5">
            {/* C2B Studio Logo Mark */}
            <a
              href="/"
              onClick={handleScrollToTop}
              className="inline-block transition-transform hover:scale-[1.02] duration-300"
            >
              <img
                src="/assets/images/c23-studio-orange-vector-logo.png"
                alt="C2B Studio"
                width="145"
                height="36"
                loading="lazy"
                decoding="async"
                className="w-[125px] sm:w-[145px] h-auto object-contain select-none"
              />
            </a>

            {/* Byline */}
            <p className="text-xs sm:text-[13px] font-normal text-zinc-400">
              Engineered by{' '}
              <a
                href="https://www.instagram.com/c2bstudio/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-coral transition-colors font-medium underline underline-offset-4 decoration-white/20 hover:decoration-coral"
              >
                @C2BStudio
              </a>
            </p>

            {/* Location: the same city as the structured data and Google Business Profile */}
            <p className="text-xs sm:text-[13px] font-normal text-zinc-400">
              Software development company in{' '}
              <Link to="/software-company-hosur" className="text-white hover:text-coral transition-colors">
                Hosur, Tamil Nadu, India
              </Link>
            </p>

            {/* Share Thoughts On X Pill Button */}
            <a
              href="https://x.com/intent/tweet?text=Building%20with%20@C2BStudio"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-[#121214] hover:bg-[#18181C] hover:border-white/25 text-xs text-zinc-300 hover:text-white transition-all duration-300 group shadow-sm"
            >
              <span className="font-medium">Share Thoughts On X</span>
              <span className="text-zinc-400 group-hover:text-white transition-colors">↗</span>
            </a>

            {/* Copyright */}
            <p className="text-[11px] sm:text-xs text-zinc-400 font-mono tracking-wider pt-2">
              &copy; {currentYear} C2B STUDIO. All rights reserved.
            </p>
          </div>

          {/* Right Links Columns */}
          <div className="md:col-span-7 lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            
            {/* Column 1: PAGES */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white font-semibold">
                PAGES
              </span>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-zinc-400 font-normal">
                <li>
                  <Link to="/" onClick={handleScrollToTop} className="hover:text-white transition-colors">Home</Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-white transition-colors">Services</Link>
                </li>
                <li>
                  <Link to="/services/saas" className="hover:text-white transition-colors">SaaS Platforms</Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-white transition-colors">Selected Works</Link>
                </li>
                <li>
                  <Link to="/software-company-hosur" className="hover:text-white transition-colors">Software Company in Hosur</Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-coral transition-colors font-medium">Contact Us</Link>
                </li>
              </ul>
            </div>

            {/* Column 2: SOCIALS */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white font-semibold">
                SOCIALS
              </span>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-zinc-400 font-normal">
                <li>
                  <a href="https://www.instagram.com/c2bstudio/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Instagram</a>
                </li>
                <li>
                  <a href="https://www.linkedin.com/in/c2b-studio-aa057b454/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                </li>
                <li>
                  <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">X (Twitter)</a>
                </li>
              </ul>
            </div>

            {/* Column 3: LEGAL */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white font-semibold">
                LEGAL
              </span>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-zinc-400 font-normal">
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('privacy')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActiveModal('terms')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('c2b-open-cookie-settings'))}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Cookie Settings
                  </button>
                </li>
              </ul>
            </div>

          </div>

        </div>

      </div>

      {/* =========================================================================
          MASSIVE ARCHITECTURAL WORDMARK (Grounding the footer like reference)
         ========================================================================= */}
      <div className="w-full mt-14 sm:mt-20 overflow-hidden flex justify-center pointer-events-none select-none">
        <span className="text-[14.5vw] font-black uppercase tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white/20 via-white/8 to-transparent whitespace-nowrap">
          Code2Build
        </span>
      </div>

      {/* =========================================================================
          LEGAL MODAL POPUP (Privacy Policy & Terms of Service)
         ========================================================================= */}
      {activeModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-[#121216] border border-white/15 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-5 text-zinc-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                {activeModal === 'privacy' ? (
                  <ShieldCheck className="w-5 h-5 text-coral" />
                ) : (
                  <FileText className="w-5 h-5 text-coral" />
                )}
                <h3 className="text-lg sm:text-xl font-normal text-white uppercase tracking-wider">
                  {activeModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            {activeModal === 'privacy' ? (
              <div className="flex flex-col gap-4 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                <p>
                  <strong>Effective Date:</strong> January 2025 · <strong>C2B Studio</strong> (Code2Build Studio).
                </p>
                <p>
                  At C2B Studio, your privacy is foundational to our engineering ethos. We collect only information provided voluntarily through our project inquiry forms and chatbot—including your name, email address, phone number, and project goals.
                </p>
                <h4 className="text-white font-medium text-sm sm:text-base pt-2">How We Use Your Information</h4>
                <p>
                  Your details are used exclusively to evaluate project feasibility, prepare custom architectural proposals, and communicate regarding development milestones. We do not sell, rent, trade, or distribute your personal contact information to any third parties.
                </p>
                <h4 className="text-white font-medium text-sm sm:text-base pt-2">Data Security &amp; Storage</h4>
                <p>
                  All inquiries submitted across our platform are transmitted over encrypted TLS channels directly to our secure inbox (<a href="mailto:hello@c2bstudio.in" className="text-coral underline">hello@c2bstudio.in</a>).
                </p>
                <h4 className="text-white font-medium text-sm sm:text-base pt-2">Contact Us</h4>
                <p>
                  If you have questions regarding this Privacy Policy, reach out directly at <strong className="text-white">hello@c2bstudio.in</strong> or via phone/WhatsApp at <strong className="text-white">+91 90424 69415</strong>.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-4 text-xs sm:text-sm font-normal leading-relaxed text-zinc-300">
                <p>
                  <strong>Effective Date:</strong> January 2025 · <strong>C2B Studio</strong> (Code2Build Studio).
                </p>
                <h4 className="text-white font-medium text-sm sm:text-base pt-2">1. Scope of Services</h4>
                <p>
                  C2B Studio delivers custom software engineering, web application development, cross-platform mobile apps, SaaS architectures, CRM/ERP platforms, and high-performance websites under bespoke milestone agreements agreed upon prior to project kickoff.
                </p>
                <h4 className="text-white font-medium text-sm sm:text-base pt-2">2. Intellectual Property Transfer</h4>
                <p>
                  Upon full completion of milestone deliverables and invoice settlements, 100% of all custom source code, repositories, Figma design assets, and intellectual property are transferred completely to the client with zero residual licensing lock-in.
                </p>
                <h4 className="text-white font-medium text-sm sm:text-base pt-2">3. Confidentiality &amp; NDA</h4>
                <p>
                  We treat all proprietary client algorithms, business models, database structures, and trade secrets with strict confidentiality, backed by mutual Non-Disclosure Agreements upon request.
                </p>
                <h4 className="text-white font-medium text-sm sm:text-base pt-2">4. Warranty &amp; Hypercare</h4>
                <p>
                  All bespoke builds include a dedicated post-launch hypercare warranty period ensuring bug fixes, performance tuning, and stability verification across modern production environments.
                </p>
              </div>
            )}

            {/* Modal Footer */}
            <div className="pt-4 border-t border-white/10 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-6 py-2.5 rounded-full bg-coral hover:bg-white hover:text-black text-white text-xs sm:text-sm font-medium transition-all shadow-coral-glow cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
}
