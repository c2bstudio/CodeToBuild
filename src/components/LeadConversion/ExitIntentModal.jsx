import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { dispatchLead, hasConvertedThisSession, openScheduleModal } from '../../lib/leadAutomation';

const EXIT_SHOWN_KEY = 'c2b_exit_intent_shown';

export default function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('Web Applications');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Desktop-only exit intent, triggered once per session if visitor hasn't converted
    if (typeof window === 'undefined' || window.innerWidth < 1024) return;

    let armed = false;
    const armTimer = setTimeout(() => {
      armed = true;
    }, 8000);

    const handleMouseLeave = (e) => {
      if (!armed) return;
      if (e.clientY > 8) return;
      if (hasConvertedThisSession()) return;

      try {
        if (sessionStorage.getItem(EXIT_SHOWN_KEY) === 'true') return;
        sessionStorage.setItem(EXIT_SHOWN_KEY, 'true');
      } catch {
        // ignore storage errors
      }

      setIsOpen(true);
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => {
      clearTimeout(armTimer);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubmitting(true);

    await dispatchLead({
      name: email.split('@')[0],
      email: email.trim(),
      service: focus,
      source: 'Exit-Intent Architecture Review',
      message: `Requested free 15-min Architecture & Growth Review for ${focus}.`,
    });

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[115] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl bg-[#121216] border border-coral/35 p-6 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.85)] text-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-6 flex flex-col items-center text-center gap-3">
            <CheckCircle2 className="w-11 h-11 text-emerald-400" />
            <h3 className="text-xl font-medium text-white">Review Request Confirmed</h3>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-sm">
              We sent a confirmation to <strong className="text-white">{email}</strong>. Want to pick your 15-minute slot right now?
            </p>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                openScheduleModal(focus);
              }}
              className="mt-2 px-5 py-2.5 rounded-full bg-coral hover:bg-coral-hover text-white text-xs font-semibold shadow-coral-glow cursor-pointer"
            >
              Pick a Time Slot ↗
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-coral/10 border border-coral/25 text-coral text-[10px] font-mono uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              <span>Before You Go</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-medium text-white leading-snug">
              Get a Free 15-Min Architecture &amp; Scope Review
            </h3>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Planning a web app, SaaS MVP, or AI automation? Drop your email and we&apos;ll send over a realistic timeline, stack recommendation, and cost range—zero strings attached.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 mt-1">
              <select
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                aria-label="Project focus"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-coral"
              >
                <option value="Web Applications">Web Application</option>
                <option value="Mobile App Development">Mobile App</option>
                <option value="SaaS">SaaS Platform / MVP</option>
                <option value="CRM & ERP">CRM &amp; ERP System</option>
                <option value="Automations">AI &amp; Workflow Automation</option>
              </select>

              <input
                type="email"
                required
                placeholder="Enter your work email *"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-coral hover:bg-coral-hover text-white font-semibold text-xs sm:text-sm transition-all shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send My Free Scope Review'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
