import React from 'react';
import { Link } from 'react-router-dom';

/**
 * SayHelloButton: Instant single-tap CTA button
 */
export function SayHelloButton({ isDark = false, className = '', onClick }) {
  return (
    <a
      href="#contact"
      onClick={onClick}
      className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] select-none ${
        isDark
          ? 'bg-white text-[#0B0B0B] hover:bg-coral hover:text-white shadow-[0_4px_18px_rgba(255,255,255,0.14)] hover:shadow-coral-glow'
          : 'bg-[#141414] text-white hover:bg-coral active:bg-coral shadow-[0_4px_14px_rgba(0,0,0,0.12)] hover:shadow-coral-glow'
      } ${className}`}
    >
      <span>Say Hello</span>
      <span className="w-1.5 h-1.5 rounded-full bg-coral group-hover:bg-white group-active:bg-white animate-pulse transition-colors" />
    </a>
  );
}

/**
 * Global Navigation Header Component
 */
export default function Navbar({
  isNavLogoActive,
  isLogoMoved,
  isNavDark,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToSection,
}) {
  return (
    <>
      {/* Permanent Vector PNG Logo: Takes over seamlessly at the exact same position in the navbar */}
      <a
        id="navbar-logo"
        href="/"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('home', true);
          if (window.history.pushState) {
            window.history.pushState(null, '', window.location.pathname);
          }
        }}
        className={`fixed z-[60] top-[28px] sm:top-[32px] -translate-y-1/2 left-[46px] sm:left-[104px] md:left-[119px] lg:left-[124px] transition-opacity duration-300 ${
          isNavLogoActive ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        title="C2B Studio"
      >
        <img
          src="/assets/images/c23-studio-orange-vector-logo.webp"
          alt="C2B Studio"
          width="142"
          height="36"
          decoding="async"
          className="w-[115px] sm:w-[130px] md:w-[142px] h-auto object-contain select-none"
        />
      </a>

      {/* Navbar Container */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 px-5 sm:px-10 flex items-center justify-between transition-colors duration-500 transition-opacity duration-500 ${
          isNavDark
            ? 'bg-[#0B0B0B]/45 text-white/90 backdrop-blur-md'
            : 'bg-[#EDDACC]/45 text-[#2D2D2D] backdrop-blur-md'
        } ${isLogoMoved ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        {/* Spacer reserving room for the animated logo */}
        <div className="w-48 sm:w-56 md:w-64 h-full flex-shrink-0" />

        {/* Right Navigation Group */}
        <div className="flex items-center gap-6 xl:gap-8">
          <nav
            className={`hidden md:flex items-center gap-5 lg:gap-7 xl:gap-8 text-xs lg:text-sm font-medium transition-colors duration-500 ${
              isNavDark ? 'text-white/80' : 'text-[#2D2D2D]'
            }`}
          >
            <a href="#home" className="hover:text-coral transition-colors">
              Home
            </a>
            <a href="#services" className="hover:text-coral transition-colors">
              Services
            </a>
            <a href="#approach" className="hover:text-coral transition-colors">
              Our Approach
            </a>
            <a href="#work" className="hover:text-coral transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-coral transition-colors">
              About
            </a>
          </nav>

          {/* CTA Button */}
          <SayHelloButton isDark={isNavDark} className="hidden sm:inline-flex" />
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className={`md:hidden flex flex-col justify-center items-center w-9 h-9 rounded-lg border transition-colors duration-500 ${
            isNavDark ? 'border-white/20 text-white' : 'border-[#111111]/20 text-[#111111]'
          }`}
          aria-label="Toggle Navigation"
        >
          <span
            className={`block w-4 h-0.5 bg-current transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'
            }`}
          />
          <span
            className={`block w-4 h-0.5 bg-current transition-all duration-300 ${
              mobileMenuOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-0.5'
            }`}
          />
        </button>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className={`fixed inset-0 z-40 pt-16 px-8 backdrop-blur-xl md:hidden flex flex-col gap-6 text-base font-medium border-b transition-colors duration-500 ${
            isNavDark
              ? 'bg-[#0B0B0B]/98 text-white border-white/10'
              : 'bg-[#EDDACC]/98 text-[#111111] border-[#111111]/10'
          }`}
        >
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-coral transition-colors"
          >
            Home
          </a>
          <a
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-coral transition-colors"
          >
            Services
          </a>
          <a
            href="#approach"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-coral transition-colors"
          >
            Our Approach
          </a>
          <a
            href="#work"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-coral transition-colors"
          >
            Work
          </a>
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="hover:text-coral transition-colors"
          >
            About
          </a>
          <SayHelloButton
            isDark={isNavDark}
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 justify-center py-3"
          />
        </div>
      )}
    </>
  );
}
