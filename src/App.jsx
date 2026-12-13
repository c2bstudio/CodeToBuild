import React, { useState, useCallback, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';

// Layout & Navigation
import Navbar from './components/Navbar/Navbar';

// Page Views (Industry Standard Route-Level Pages)
import HomePage from './pages/HomePage';
const AboutPage = React.lazy(() => import('./pages/AboutPage'));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'));
const ProjectsPage = React.lazy(() => import('./pages/ProjectsPage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));

// Common Background Animations & Widgets
import LogoSequence from './components/LogoSequence/LogoSequence';
import LightStreamBackground from './components/LightStream/LightStreamBackground';
const ChatBot = React.lazy(() => import('./components/ChatBot/ChatBot'));
const CookieConsent = React.lazy(() => import('./components/common/CookieConsent/CookieConsent'));
const ScheduleMeetingModal = React.lazy(() => import('./components/LeadConversion/ScheduleMeetingModal'));
const ProjectEstimatorModal = React.lazy(() => import('./components/LeadConversion/ProjectEstimatorModal'));
const ExitIntentModal = React.lazy(() => import('./components/LeadConversion/ExitIntentModal'));
import { registerServiceWorker } from './lib/registerServiceWorker';
import { captureAttribution } from './lib/leadAutomation';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  // The intro plays once per browser session; reloads and return visits show the site at once
  const introSeen = (() => {
    try { return typeof window !== 'undefined' && window.sessionStorage.getItem('c2b-intro-seen') === '1'; } catch { return false; }
  })();

  // Instant check for scroll position or hash on page load / refresh
  const isInitialScrolled = typeof window !== 'undefined' && (
    window.scrollY > 40 ||
    Boolean(window.location.hash) ||
    !isHome ||
    introSeen
  );

  const [isLogoMoved, setIsLogoMoved] = useState(isInitialScrolled);
  const [isBackgroundDisabled, setIsBackgroundDisabled] = useState(isInitialScrolled);
  const [isNavLogoActive, setIsNavLogoActive] = useState(isInitialScrolled);
  const [glideTransform, setGlideTransform] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavDark, setIsNavDark] = useState(true);

  useEffect(() => {
    // Keep body background strictly black (#0B0B0B)
    document.body.style.backgroundColor = '#0B0B0B';
    // Register Service Worker for multi-tier asset caching & offline speed
    registerServiceWorker();
    // Capture UTM / referral attribution on first landing
    captureAttribution();

    // Reset scroll to top on homepage refresh so intro is always experienced cleanly from top
    if (isHome) {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      window.scrollTo(0, 0);
    }
  }, [isHome]);

  useEffect(() => {
    if (!isHome) {
      setIsLogoMoved(true);
      setIsBackgroundDisabled(true);
      setIsNavLogoActive(true);
    }
  }, [isHome]);

  // Remember that the intro has been shown in this session
  useEffect(() => {
    if (!isNavLogoActive) return;
    try { window.sessionStorage.setItem('c2b-intro-seen', '1'); } catch { /* storage blocked */ }
  }, [isNavLogoActive]);

  // Safety net for slow connections (LogoSequence also skips itself after 2 s without its frames):
  // if the intro has not started playing within ~3 s, show the site without it. Once it is playing it is never cut short (a hard cap only guards a stalled download).
  const [introStarted, setIntroStarted] = useState(false);
  const handleSequenceStart = useCallback(() => setIntroStarted(true), []);
  const handleSequenceSkip = useCallback(() => {
    setIsLogoMoved(true);
    setIsBackgroundDisabled(true);
    setIsNavLogoActive(true);
  }, []);
  useEffect(() => {
    if (isLogoMoved) return;
    const timer = setTimeout(() => {
      setIsLogoMoved(true);
      setIsBackgroundDisabled(true);
      setIsNavLogoActive(true);
    }, introStarted ? 6000 : 3000);
    return () => clearTimeout(timer);
  }, [isLogoMoved, introStarted]);

  // If user scrolls while intro is playing, immediately complete intro and dock to navbar
  useEffect(() => {
    if (isLogoMoved) return;

    if (window.scrollY > 40 || window.location.hash) {
      setIsLogoMoved(true);
      setIsBackgroundDisabled(true);
      setIsNavLogoActive(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsLogoMoved(true);
        setIsBackgroundDisabled(true);
        setIsNavLogoActive(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLogoMoved]);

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
      // Normal sections align directly below the fixed navbar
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
        // Completely hash-free! Keep the address bar clean (e.g. "code-to-build-dun.vercel.app/")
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
    // Calculate exact GPU transform to glide from center to navbar with ZERO layout shift
    const navLogoEl = document.getElementById('navbar-logo');
    const seqEl = document.getElementById('intro-sequence');

    if (navLogoEl && seqEl) {
      const navRect = navLogoEl.getBoundingClientRect();
      const seqRect = seqEl.getBoundingClientRect();
      const dx = (navRect.left + navRect.width / 2) - (seqRect.left + seqRect.width / 2);
      const dy = (navRect.top + navRect.height / 2) - (seqRect.top + seqRect.height / 2);
      const scale = navRect.width / seqRect.width;

      setGlideTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${scale})`);
    }

    // When final frame is reached, pause for 80ms then smoothly glide the final frame into the navbar
    setTimeout(() => {
      setIsLogoMoved(true);

      // Disable/unmount background animation after smooth fade out completes
      setTimeout(() => {
        setIsBackgroundDisabled(true);
      }, 500);

      // Once it reaches the final navbar position (850ms transition), enable vector PNG logo
      setTimeout(() => {
        setIsNavLogoActive(true);
      }, 850);
    }, 80);
  }, []);

  return (
    <div className="w-full relative m-0 p-0 transition-colors duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#0B0B0B] min-h-screen overflow-x-clip">
      <React.Suspense fallback={<div className="min-h-screen bg-[#0B0B0B]" />}>
        <Routes>
          {/* HOMEPAGE ROUTE */}
          <Route
            path="/"
            element={
              <>
                {/* Background: plain dark ground behind the intro logo (no text stream, so the logo is the first thing seen) */}
                {!isBackgroundDisabled && (
                  <div
                    className={`fixed inset-0 z-40 bg-[#0B0B0B] transition-opacity duration-400 ease-out ${isLogoMoved ? 'opacity-0 pointer-events-none' : 'opacity-100'
                      }`}
                  />
                )}

                {/* Continuous Luminous Light Stream Ribbon */}
                <LightStreamBackground isVisible={isLogoMoved} />

                {/* The Single Continuous Intro Logo Sequence (GPU-Composited: 0 Layout Shift, 0 CLS) */}
                {!isNavLogoActive && (
                <div
                  id="intro-sequence"
                  className={`fixed z-[60] pointer-events-none top-1/2 left-1/2 w-[95vw] sm:w-[88vw] md:w-[85vw] max-w-4xl ${isNavLogoActive ? 'opacity-0' : 'opacity-100'
                    }`}
                  style={{
                    transform: isLogoMoved && glideTransform
                      ? `translate3d(-50%, -50%, 0) ${glideTransform}`
                      : 'translate3d(-50%, -50%, 0)',
                    transition: isLogoMoved
                      ? 'transform 850ms cubic-bezier(0.16, 1, 0.3, 1), opacity 350ms ease'
                      : 'none',
                    willChange: 'transform, opacity',
                    contain: 'layout paint',
                  }}
                >
                  <LogoSequence
                    totalFrames={94}
                    fps={75}
                    loop={false}
                    autoPlay={true}
                    onStart={handleSequenceStart}
                    onSkip={handleSequenceSkip}
                    onComplete={handleSequenceComplete}
                    className="w-full aspect-video"
                  />
                </div>
                )}

                {/* Global Navigation Header & Drawer */}
                <Navbar
                  isNavLogoActive={isNavLogoActive}
                  isLogoMoved={isLogoMoved}
                  isNavDark={isNavDark}
                  mobileMenuOpen={mobileMenuOpen}
                  setMobileMenuOpen={setMobileMenuOpen}
                  scrollToSection={scrollToSection}
                />

                {/* Home Landing Page View (Section Composition) */}
                <HomePage isVisible={isLogoMoved} />
              </>
            }
          />

          {/* DEDICATED ROUTE-LEVEL PAGES */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:serviceSlug" element={<ServicesPage />} />
          <Route path="/services-pricing" element={<ServicesPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </React.Suspense>

      {/* Conversion & Lead Automation Modals (Lazy-loaded, 0 initial bundle impact) */}
      <React.Suspense fallback={null}>
        <ScheduleMeetingModal />
        <ProjectEstimatorModal />
        <ExitIntentModal />
      </React.Suspense>

      {/* Floating AI ChatBot (Isolated boundary to prevent page re-render) */}
      <React.Suspense fallback={null}>
        <ChatBot isVisible={true} />
      </React.Suspense>

      {/* Global Cookie Consent & Privacy Manager (Isolated boundary) */}
      <React.Suspense fallback={null}>
        <CookieConsent />
      </React.Suspense>
    </div>
  );
}
