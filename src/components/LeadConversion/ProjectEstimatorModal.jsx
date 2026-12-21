import React, { useState, useEffect } from 'react';
import { X, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { dispatchLead, openScheduleModal } from '../../lib/leadAutomation';

const PROJECT_TYPES = [
  { id: 'Web Applications', label: 'Web Application', desc: 'Full-stack portals, dashboards & APIs' },
  { id: 'Mobile App Development', label: 'Mobile App', desc: 'iOS & Android cross-platform React Native' },
  { id: 'SaaS', label: 'SaaS Platform / MVP', desc: 'Multi-tenant billing, workspaces & auth' },
  { id: 'CRM & ERP', label: 'CRM & ERP System', desc: 'Custom operations, inventory & pipelines' },
  { id: 'AI Agents & Automations', label: 'AI Agents & Automations', desc: 'Autonomous agents, n8n/API workflows' },
];

const TIMELINES = [
  'ASAP',
  '1–2 Months',
  '3+ Months',
  'Exploring Options',
];

export default function ProjectEstimatorModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [service, setService] = useState(null);
  const [timeline, setTimeline] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleOpen = (e) => {
      const incoming = e?.detail?.service;
      setService(incoming && PROJECT_TYPES.some((p) => p.id === incoming) ? incoming : null);
      setTimeline(null);
      setStep(1);
      setSubmitted(false);
      setIsOpen(true);
    };

    window.addEventListener('c2b-open-estimator-modal', handleOpen);
    return () => window.removeEventListener('c2b-open-estimator-modal', handleOpen);
  }, []);

  if (!isOpen) return null;

  const selectedProject = PROJECT_TYPES.find((p) => p.id === service) || null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setIsSubmitting(true);

    await dispatchLead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: service || 'General Project',
      timeline: timeline || 'Flexible',
      source: 'Interactive Project Estimator',
      message: notes.trim() || `Project Inquiry: ${service || 'General'} | Timeline: ${timeline || 'Flexible'}`,
    });

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[115] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#121216] border border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.8)] text-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
          <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight">
            {submitted ? 'Proposal Request Received' : 'Start Your Project'}
          </h3>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl font-medium text-white mb-1.5">
                Your Custom Roadmap is On Its Way
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
                Our engineering team received your{' '}
                <strong className="text-white">{selectedProject?.label || 'project'}</strong> scope
                {timeline ? ` (${timeline})` : ''}. Expect a tailored architecture breakdown at{' '}
                <strong className="text-white">{email}</strong> within 2 hours.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                openScheduleModal(service || 'Web Applications');
              }}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-coral hover:bg-coral-hover text-white text-xs font-semibold shadow-coral-glow transition-all cursor-pointer"
            >
              <span>Want to fast-track? Book a call now</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="mt-5">
            {step === 1 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs sm:text-sm text-zinc-300">
                  What are we building together?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PROJECT_TYPES.map((item) => {
                    const active = service === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setService(item.id);
                          setStep(2);
                        }}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          active
                            ? 'bg-coral/15 border-white/30 text-white'
                            : 'bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25 hover:bg-white/[0.06]'
                        }`}
                      >
                        <div className="text-xs sm:text-sm font-semibold text-white">{item.label}</div>
                        <p className="text-[11px] text-zinc-400 mt-1">{item.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-3">
                <p className="text-xs sm:text-sm text-zinc-300">
                  What is your target launch timeline?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TIMELINES.map((item) => {
                    const active = timeline === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setTimeline(item);
                          setStep(3);
                        }}
                        className={`p-4 rounded-xl border text-left text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-coral/15 border-white/30 text-white'
                            : 'bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25 hover:text-white'
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                {selectedProject && (
                  <div className="p-3.5 rounded-xl bg-coral/10 border border-white/15 text-xs">
                    <span className="text-zinc-400">Selected Scope: </span>
                    <strong className="text-white">{selectedProject.label}</strong>
                    {timeline && <span className="text-zinc-400"> · {timeline}</span>}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Work Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                  />
                </div>

                <input
                  type="tel"
                  placeholder="Phone / WhatsApp (Optional — for faster follow-up)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                />

                <textarea
                  rows={2}
                  placeholder="Briefly describe your goals or link an existing site/deck..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30 resize-none"
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-full bg-coral hover:bg-coral-hover text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Submit Project Details'}</span>
                  {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                </button>
              </form>
            )}

            {/* Navigation Footer */}
            {step > 1 && (
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                {step < 3 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.min(3, s + 1))}
                    className="inline-flex items-center gap-1.5 text-xs text-coral hover:text-coral-hover font-medium cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
