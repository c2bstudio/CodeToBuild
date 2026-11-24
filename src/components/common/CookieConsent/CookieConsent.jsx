import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, X, Check, SlidersHorizontal, Lock } from 'lucide-react';
import {
  hasUserConsented,
  getConsentPreferences,
  saveConsentPreferences,
} from '../../../lib/cookies';

export default function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    functional: false,
  });

  useEffect(() => {
    // Check if user has already set preferences
    const consented = hasUserConsented();
    if (!consented) {
      // Show banner after brief delay for smooth appearance
      const timer = setTimeout(() => setShowBanner(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    // Listen for custom trigger from Footer ("Cookie Settings")
    const handleOpenSettings = () => {
      setPreferences(getConsentPreferences());
      setShowModal(true);
    };

    window.addEventListener('c2b-open-cookie-settings', handleOpenSettings);
    return () => window.removeEventListener('c2b-open-cookie-settings', handleOpenSettings);
  }, []);

  const handleAcceptAll = () => {
    const updated = { necessary: true, analytics: true, functional: true };
    saveConsentPreferences(updated);
    setPreferences(updated);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleRejectNonEssential = () => {
    const updated = { necessary: true, analytics: false, functional: false };
    saveConsentPreferences(updated);
    setPreferences(updated);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleSaveCustom = () => {
    saveConsentPreferences(preferences);
    setShowBanner(false);
    setShowModal(false);
  };

  const handleOpenCustomize = () => {
    setPreferences(getConsentPreferences());
    setShowModal(true);
  };

  return (
    <>
      {/* =========================================================================
          FLOATING BOTTOM COOKIE CONSENT BANNER
         ========================================================================= */}
      {showBanner && !showModal && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 animate-fadeInUp will-change-transform" style={{ contain: 'layout paint' }}>
          <div className="p-5 sm:p-6 rounded-2xl bg-[#121216]/95 border border-white/15 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.7)] flex flex-col gap-4 text-zinc-300">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-coral/10 text-coral flex items-center justify-center flex-shrink-0 mt-0.5">
                <Cookie className="w-4 h-4" />
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="text-sm font-medium text-white tracking-wide">
                  Cookie &amp; Privacy Preferences
                </h2>
                <p className="text-xs text-zinc-400 font-normal leading-relaxed">
                  We use essential cookies for core functionality and optional cookies to optimize speed and remember your preferences.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleAcceptAll}
                className="flex-1 py-2 px-3.5 rounded-full bg-coral hover:bg-white hover:text-black text-white text-xs font-medium tracking-wide transition-all shadow-coral-glow cursor-pointer"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="py-2 px-3.5 rounded-full bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 text-xs font-medium transition-colors cursor-pointer"
              >
                Decline Optional
              </button>
              <button
                type="button"
                onClick={handleOpenCustomize}
                className="py-2 px-2.5 text-xs text-zinc-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
              >
                Customize
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          COOKIE PREFERENCES MANAGEMENT MODAL
         ========================================================================= */}
      {showModal && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative w-full max-w-xl max-h-[85vh] overflow-y-auto bg-[#121216] border border-white/15 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6 text-zinc-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-5 h-5 text-coral" />
                <h3 className="text-lg sm:text-xl font-normal text-white uppercase tracking-wider">
                  Manage Cookie Preferences
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Category 1: Strictly Necessary */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-coral" />
                  <span className="text-sm font-medium text-white">Strictly Necessary</span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-coral/20 text-coral font-semibold">
                  Always Active
                </span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Required for security, core page navigation, theme persistence, and CSRF protection. Cannot be deactivated.
              </p>
            </div>

            {/* Category 2: Analytics & Performance */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">Analytics &amp; Performance</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={(e) =>
                      setPreferences({ ...preferences, analytics: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-coral" />
                </label>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Allows us to collect anonymous telemetry to measure page speed, interaction hotspots, and diagnose bottlenecks.
              </p>
            </div>

            {/* Category 3: Functional & Personalization */}
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-white">Functional &amp; Chat History</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.functional}
                    onChange={(e) =>
                      setPreferences({ ...preferences, functional: e.target.checked })
                    }
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-zinc-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-coral" />
                </label>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Enables remembering your chatbot conversation continuity and saved form drafts across browser sessions.
              </p>
            </div>

            {/* Modal Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-end gap-3 border-t border-white/10">
              <button
                type="button"
                onClick={handleRejectNonEssential}
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
              >
                Save Preferences
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-6 py-2 rounded-full bg-coral hover:bg-white hover:text-black text-xs font-medium text-white transition-all shadow-coral-glow cursor-pointer"
              >
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
