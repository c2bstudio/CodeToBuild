import React, { useState, useCallback, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate, Link } from 'react-router-dom';
import GridMotion from './components/GridMotion/GridMotion';
import { motionTextItems } from './components/GridMotion/textItems';
import LogoSequence from './components/LogoSequence/LogoSequence';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Services from './components/Services/Services';
import SelectedWorks from './components/SelectedWorks/SelectedWorks';
import Process from './components/Process/Process';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import LightStreamBackground from './components/LightStream/LightStreamBackground';
import ChatBot from './components/ChatBot/ChatBot';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPricingPage from './pages/ServicesPricingPage';

/**
 * SayHelloButton: Instant single-tap CTA button (no double-click needed on mobile)
 */
function SayHelloButton({ isDark = false, className = "", onClick }) {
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

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const [isLogoMoved, setIsLogoMoved] = useState(!isHome);
  const [isBackgroundDisabled, setIsBackgroundDisabled] = useState(!isHome);
  const [isNavLogoActive, setIsNavLogoActive] = useState(!isHome);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavDark, setIsNavDark] = useState(true);

  useEffect(() => {
    // Keep body background strictly black (#0B0B0B)
    document.body.style.backgroundColor = '#0B0B0B';
  }, []);

  useEffect(() => {
    if (!isHome) {
      setIsLogoMoved(true);
      setIsBackgroundDisabled(true);
      setIsNavLogoActive(true);
    }
  }, [isHome]);

  const scrollToSection = useCallback((targetId, smooth = true) => {
    const behavior = smooth ? 'smooth' : 'auto';

    if (!targetId || targetId === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const resolvedId = targetId === 'solutions' ? 'services' : targetId;
    const targetEl = document.getElementById(resolvedId);
    if (!targetEl) return;

    const navHeight = window.innerWidth >= 640 ? 64 : 56;
    let targetY;

    if (resolvedId === 'work' && window.innerWidth >= 1024) {
      // Desktop SelectedWorks sticky-pinning stage requires rect.top === 0
      targetY = window.scrollY + targetEl.getBoundingClientRect().top;
    } else {
      // Normal sections (about, services, approach, contact) align directly below the fixed navbar
      targetY = window.scrollY + targetEl.getBoundingClientRect().top - navHeight;
    }

    window.scrollTo({
      top: Math.max(0, targetY),
      behavior,
    });
  }, []);

  useEffect(() => {
    const handleAnchorClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (!href || href === '#' || href === '#!') return;

      const targetId = href.substring(1);
      e.preventDefault();
      setMobileMenuOpen(false);

      if (!isHome) {
        navigate('/', { state: { scrollTo: targetId } });
        setTimeout(() => {
          scrollToSection(targetId, true);
        }, 300);
      } else {
        scrollToSection(targetId, true);
        // Completely hash-free! Keep the address bar clean (e.g. "c2b-studio.vercel.app/")
        if (window.history.replaceState) {
          window.history.replaceState(null, '', window.location.pathname);
        }
      }
    };

    document.addEventListener('click', handleAnchorClick, { capture: true });

    // Handle initial hash on page load / refresh or via navigation state
    if (isHome) {
      if (window.location.hash) {
        const initialId = window.location.hash.substring(1);
        // Strip out any hash from the address bar immediately for a 100% clean URL
        window.history.replaceState(null, '', window.location.pathname);
        if (initialId) {
          setTimeout(() => {
            scrollToSection(initialId, false);
          }, 350);
        }
      } else if (location.state && location.state.scrollTo) {
        const scrollTarget = location.state.scrollTo;
        setTimeout(() => {
          scrollToSection(scrollTarget, true);
        }, 300);
      }
    }

    return () => {
      document.removeEventListener('click', handleAnchorClick, { capture: true });
    };
  }, [isHome, location.state, navigate, scrollToSection]);

  const handleSequenceComplete = useCallback(() => {
    // When final frame is reached, pause for 150ms then smoothly glide the final frame into the navbar
    setTimeout(() => {
      setIsLogoMoved(true);

      // Disable/unmount background animation after smooth fade out completes
      setTimeout(() => {
        setIsBackgroundDisabled(true);
      }, 1000);

      // Once it reaches the final navbar position (1000ms transition), enable vector PNG logo and hide the sequence
      setTimeout(() => {
        setIsNavLogoActive(true);
      }, 1000);
    }, 150);
  }, []);

  return (
    <div className={`w-full relative m-0 p-0 transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
      isLogoMoved ? 'bg-[#0B0B0B] min-h-screen overflow-x-clip' : 'bg-[#0B0B0B] h-screen overflow-hidden'
    }`}>
      
      <Routes>
        {/* HOMEPAGE ROUTE */}
        <Route
          path="/"
          element={
            <>
              {/* Background: Faded Kinetic Text Stream (Active on obsidian black during intro, fades out when logo moves) */}
              {!isBackgroundDisabled && (
                <div
                  className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-out ${
                    isLogoMoved ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <GridMotion 
                    items={motionTextItems}
                    rows={6}
                    speed={20}
                    direction="alternate"
                    disabled={isBackgroundDisabled}
                    className="w-full h-full"
                  />
                  {/* Subtle Central Contrast Vignette during intro */}
                  <div className="absolute inset-0 pointer-events-none z-[1] bg-radial-gradient from-transparent via-obsidian/30 to-obsidian/70" />
                </div>
              )}

              {/* Continuous Luminous Light Stream Ribbon (Inspired by Relay.app reference video & image) */}
              <LightStreamBackground isVisible={isLogoMoved} />

              {/* The Single Continuous Intro Logo Component: Plays in center on black, glides to navbar, then fades out as vector logo takes over */}
              <div
                className={`fixed z-[60] pointer-events-none transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isLogoMoved
                    ? 'top-[28px] sm:top-[32px] left-[32px] sm:left-[90px] md:left-[105px] lg:left-[110px] -translate-y-1/2 translate-x-0 w-[130px] sm:w-[150px] md:w-[165px]'
                    : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] sm:w-[88vw] md:w-[85vw] max-w-4xl'
                } ${isNavLogoActive ? 'opacity-0' : 'opacity-100'}`}
              >
                <LogoSequence 
                  totalFrames={94}
                  fps={75}
                  loop={false}
                  autoPlay={true}
                  onComplete={handleSequenceComplete}
                  className="w-full aspect-video"
                />
              </div>

              {/* Permanent Vector PNG Logo: Takes over seamlessly at the exact same position in the navbar */}
              <a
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
                  src="/assets/images/c23-studio-orange-vector-logo.png"
                  alt="C23 Studio"
                  className="w-[115px] sm:w-[130px] md:w-[142px] h-auto object-contain select-none"
                />
              </a>

              {/* Navbar Container: Reduced height (h-14 sm:h-16) and higher transparency (bg /45) */}
              <header
                className={`fixed top-0 left-0 right-0 z-50 h-14 sm:h-16 px-5 sm:px-10 flex items-center justify-between transition-colors duration-500 ${
                  isNavDark 
                    ? 'bg-[#0B0B0B]/45 text-white/90 backdrop-blur-md' 
                    : 'bg-[#EDDACC]/45 text-[#2D2D2D] backdrop-blur-md'
                } ${isLogoMoved ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
              >
                {/* Spacer reserving room for the animated logo */}
                <div className="w-48 sm:w-56 md:w-64 h-full flex-shrink-0" />

                {/* Right Navigation Group: 6 Nav Links grouped together with the Let's Talk CTA */}
                <div className="flex items-center gap-6 xl:gap-8">
                  <nav className={`hidden md:flex items-center gap-5 lg:gap-7 xl:gap-8 text-xs lg:text-sm font-medium transition-colors duration-500 ${
                    isNavDark ? 'text-white/80' : 'text-[#2D2D2D]'
                  }`}>
                    <a href="#home" className="hover:text-coral transition-colors">
                      Home
                    </a>
                    <a href="#services" className="hover:text-coral transition-colors">Services</a>
                    <a href="#approach" className="hover:text-coral transition-colors">Our Approach</a>
                    <a href="#work" className="hover:text-coral transition-colors">Work</a>
                    <a href="#about" className="hover:text-coral transition-colors">About</a>
                  </nav>

                  {/* CTA Button: High-contrast pill that dynamically flips when transition completes */}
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
                  <span className={`block w-4 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`} />
                  <span className={`block w-4 h-0.5 bg-current transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-0.5' : 'translate-y-0.5'}`} />
                </button>
              </header>

              {/* Mobile Navigation Drawer */}
              {mobileMenuOpen && (
                <div className={`fixed inset-0 z-40 pt-16 px-8 backdrop-blur-xl md:hidden flex flex-col gap-6 text-base font-medium border-b transition-colors duration-500 ${
                  isNavDark ? 'bg-[#0B0B0B]/98 text-white border-white/10' : 'bg-[#EDDACC]/98 text-[#111111] border-[#111111]/10'
                }`}>
                  <a
                    href="#home"
                    className="hover:text-coral transition-colors"
                  >
                    Home
                  </a>
                  <a href="#services" onClick={() => setMobileMenuOpen(false)} className="hover:text-coral transition-colors">Services</a>
                  <a href="#approach" onClick={() => setMobileMenuOpen(false)} className="hover:text-coral transition-colors">Our Approach</a>
                  <a href="#work" onClick={() => setMobileMenuOpen(false)} className="hover:text-coral transition-colors">Work</a>
                  <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-coral transition-colors">About</a>
                  <SayHelloButton isDark={isNavDark} onClick={() => setMobileMenuOpen(false)} className="mt-2 justify-center py-3" />
                </div>
              )}

              {/* Main Page Content */}
              <main className="relative w-full pt-14 sm:pt-16 min-h-screen flex flex-col">
                <Hero isVisible={isLogoMoved} />
                <About isVisible={isLogoMoved} />
                <Services />
                <SelectedWorks />
                <Process />
                <Contact />
                <Footer />
              </main>
            </>
          }
        />

        {/* DEDICATED ALL PROJECTS SHOWCASE ROUTE */}
        <Route path="/projects" element={<ProjectsPage />} />

        {/* DEDICATED SERVICES SHOWCASE & TRANSPARENT PRICING ROUTE */}
        <Route path="/services-pricing" element={<ServicesPricingPage />} />
        <Route path="/services" element={<ServicesPricingPage />} />
      </Routes>

      {/* Floating AI ChatBot (Client-Side Knowledge Base, Zero API Key Required) */}
      <ChatBot isVisible={true} />
    </div>
  );
}
