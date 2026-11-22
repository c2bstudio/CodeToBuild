import React from 'react';

/**
 * Footer Component
 * 
 * Adapted with C2B Studio UI:
 * - Brand logo & "Engineered by @C2BStudio"
 * - Interactive "Share Thoughts On X" pill
 * - Nav columns: PAGES, SOCIALS, LEGAL
 * - Massive architectural low-contrast gradient wordmark: "C2B STUDIO"
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  return (
    <footer className="relative w-full bg-[#08080A] text-white border-t border-white/10 pt-16 sm:pt-20 lg:pt-24 pb-8 overflow-hidden select-none">
      
      {/* Upper Content Section */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col gap-12 sm:gap-16">
        
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start justify-between">
          
          {/* Left Brand Column */}
          <div className="md:col-span-5 lg:col-span-6 flex flex-col items-start gap-4 sm:gap-5">
            {/* C2B Studio Logo Mark */}
            <a
              href="#home"
              onClick={handleScrollToTop}
              className="inline-block transition-transform hover:scale-[1.02] duration-300"
            >
              <img
                src="/assets/images/c23-studio-orange-vector-logo.png"
                alt="C2B Studio"
                className="w-[125px] sm:w-[145px] h-auto object-contain select-none"
              />
            </a>

            {/* Byline */}
            <p className="text-xs sm:text-[13px] font-normal text-zinc-400">
              Engineered by{' '}
              <a
                href="https://twitter.com/C2BStudio"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-coral transition-colors font-medium"
              >
                @C2BStudio
              </a>
            </p>

            {/* Share Thoughts On X Pill */}
            <a
              href="https://twitter.com/intent/tweet?text=Loving%20the%20digital%20experiences%20crafted%20by%20@C2BStudio"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-coral/50 text-xs text-zinc-300 hover:text-white transition-all duration-300 shadow-sm group"
            >
              <span>Share Thoughts On</span>
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current text-white group-hover:text-coral transition-colors" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* Copyright */}
            <p className="text-[11px] sm:text-xs text-zinc-500 font-mono tracking-wider pt-2">
              &copy; {currentYear} C2B STUDIO. All rights reserved.
            </p>
          </div>

          {/* Right Navigation Columns */}
          <div className="md:col-span-7 lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            
            {/* Column 1: PAGES */}
            <div className="flex flex-col gap-3 sm:gap-4">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white font-semibold">
                PAGES
              </span>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-[13px] text-zinc-400 font-normal">
                <li>
                  <a href="#home" onClick={handleScrollToTop} className="hover:text-white transition-colors">Home</a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">About Us</a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">Services</a>
                </li>
                <li>
                  <a href="#approach" className="hover:text-white transition-colors">Our Process</a>
                </li>
                <li>
                  <a href="#work" className="hover:text-white transition-colors">Selected Works</a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-coral transition-colors font-medium">Lets talk</a>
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
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
                </li>
                <li>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">X (Twitter)</a>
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
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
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

    </footer>
  );
}
