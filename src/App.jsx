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

// Common Background Animations & Widgets
import GridMotion from './components/GridMotion/GridMotion';
import { motionTextItems } from './components/GridMotion/textItems';
import LogoSequence from './components/LogoSequence/LogoSequence';
import LightStreamBackground from './components/LightStream/LightStreamBackground';
const ChatBot = React.lazy(() => import('./components/ChatBot/ChatBot'));
const CookieConsent = React.lazy(() => import('./components/common/CookieConsent/CookieConsent'));
import { registerServiceWorker } from './lib/registerServiceWorker';

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  // Determine if the intro sequence should be skipped (e.g. refresh while in Services, About, etc.)
  const checkShouldSkipIntro = useCallback(() => {
    if (typeof window === 'undefined') return true;
    if (location.pathname !== '/') return true;
    // If scrolled down into other sections (e.g. Services, About, Selected Works)
    if (window.scrollY > 40 || (window.pageYOffset || 0) > 40) return true;
    // If URL has a section hash (e.g. #services, #about)
    if (window.location.hash && window.location.hash !== '#home' && window.location.hash !== '#') return true;
    // If user already completed the intro in this browser session
    try {
      if (sessionStorage.getItem('c2b_intro_seen') === 'true') return true;
    } catch (_) {}
    return false;
  }, [location.pathname]);

  const [initialSkip] = useState(checkShouldSkipIntro);
  const [isLogoMoved, setIsLogoMoved] = useState(initialSkip);
  const [isBackgroundDisabled, setIsBackgroundDisabled] = useState(initialSkip);
  const [isNavLogoActive, setIsNavLogoActive] = useState(initialSkip);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isNavDark, setIsNavDark] = useState(true);

  useEffect(() => {
    // Keep body background strictly black (#0B0B0B)
    document.body.style.backgroundColor = '#0B0B0B';
    // Register Service Worker for multi-tier asset caching & offline speed
    registerServiceWorker();
  }, []);

  useEffect(() => {
    if (!isHome || checkShouldSkipIntro()) {
      setIsLogoMoved(true);
      setIsBackgroundDisabled(true);
      setIsNavLogoActive(true);
    }
  }, [isHome, checkShouldSkipIntro]);

  // If user scrolls while intro is playing, immediately complete intro and dock to navbar
  useEffect(() => {
    if (isLogoMoved) return;

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsLogoMoved(true);
        setIsBackgroundDisabled(true);
        setIsNavLogoActive(true);
        try {
          sessionStorage.setItem('c2b_intro_seen', 'true');
        } catch (_) {}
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
    try {
      sessionStorage.setItem('c2b_intro_seen', 'true');
    } catch (_) {}

    // When final frame is reached, pause for 150ms then smoothly glide the final frame into the navbar
    setTimeout(() => {
      setIsLogoMoved(true);

      // Disable/unmount background animation after smooth fade out completes
      setTimeout(() => {
        setIsBackgroundDisabled(true);
      }, 1000);

      // Once it reaches the final navbar position (1000ms transition), enable vector PNG logo
      setTimeout(() => {
        setIsNavLogoActive(true);
      }, 1000);
    }, 150);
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
              {/* Background: Faded Kinetic Text Stream (Pinned to active viewport behind intro sequence) */}
              {!isBackgroundDisabled && (
                <div
                  className={`fixed inset-0 z-0 transition-opacity duration-1000 ease-out ${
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
                  <div className="absolute inset-0 pointer-events-none z-[1] bg-radial-gradient from-transparent via-obsidian/20 to-obsidian/50" />
                </div>
              )}

              {/* Continuous Luminous Light Stream Ribbon */}
              <LightStreamBackground isVisible={isLogoMoved} />

              {/* The Single Continuous Intro Logo Sequence (Composited Transform & Opacity: 0 Layout Shift) */}
              {!initialSkip && (
                <div
                  className={`fixed z-[60] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[95vw] sm:w-[88vw] md:w-[85vw] max-w-4xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isLogoMoved
                      ? 'scale-[0.88] opacity-0 pointer-events-none'
                      : 'scale-100 opacity-100'
                  }`}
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
        <Route path="/services-pricing" element={<ServicesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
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
