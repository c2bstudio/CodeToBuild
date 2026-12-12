import React, { useState } from 'react';
import { Gauge, FileText, ArrowRight, CheckCircle2, Download, ShieldCheck } from 'lucide-react';
import { dispatchLead, openScheduleModal } from '../../lib/leadAutomation';

export default function LeadMagnetBanner() {
  const [activeTab, setActiveTab] = useState('audit');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsSubmitting(true);

    await dispatchLead({
      name: email.split('@')[0],
      email: email.trim(),
      websiteUrl: activeTab === 'audit' ? websiteUrl.trim() : '',
      service: activeTab === 'audit' ? 'Free 5-Point Site & Speed Audit' : 'SaaS & MVP Launch Blueprint (PDF)',
      source: activeTab === 'audit' ? 'Lead Magnet: Free Audit' : 'Lead Magnet: MVP Blueprint PDF',
      message:
        activeTab === 'audit'
          ? `Requested Free 5-Point Audit for: ${websiteUrl.trim()}`
          : 'Downloaded C2B Studio (Code2Build) SaaS & MVP Launch Blueprint PDF.',
    });

    setIsSubmitting(false);
    setSubmitted(true);

    if (activeTab === 'blueprint') {
      const link = document.createElement('a');
      link.href = '/C2B-Studio-SaaS-MVP-Blueprint.pdf';
      link.download = 'C2B-Studio-SaaS-MVP-Blueprint.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <section className="relative w-full py-12 sm:py-16 px-6 sm:px-10 lg:px-16 bg-transparent text-white">
      <div className="max-w-7xl mx-auto rounded-2xl sm:rounded-3xl bg-[#121216]/90 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_20px_60px_rgba(0,0,0,0.5)] relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-coral/10 blur-[90px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Narrative + Clean Borderless Metrics */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-tight leading-[1.15]">
              Not ready to build yet? Get a free engineering edge today.
            </h2>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-xl">
              {activeTab === 'audit'
                ? 'Request a personalized 5-point Speed, SEO & Conversion teardown of your current site—delivered straight to your inbox.'
                : 'Download our 2-page Code2Build SaaS & MVP Launch Blueprint PDF—covering scope prioritization, scalable architecture, and launch readiness.'}
            </p>

            <div className="flex flex-wrap items-start gap-6 sm:gap-10 pt-2">
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl font-mono font-medium text-white whitespace-nowrap">90+</div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 mt-0.5">Target Web Vitals</div>
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl font-mono font-medium text-coral whitespace-nowrap">&lt; 24h</div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 mt-0.5">Audit Turnaround</div>
              </div>
              <div className="min-w-0">
                <div className="text-xl sm:text-2xl font-mono font-medium text-white whitespace-nowrap">100%</div>
                <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-zinc-400 mt-0.5">Zero Obligation</div>
              </div>
            </div>
          </div>

          {/* Right Interactive Card */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-[#0B0B0D]/90 border border-white/10 p-5 sm:p-6 flex flex-col gap-4">
              {/* Tabs */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/[0.04] border border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('audit');
                    setSubmitted(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === 'audit'
                      ? 'bg-coral text-white shadow-coral-glow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Gauge className="w-3.5 h-3.5" />
                  <span>Free Site Audit</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('blueprint');
                    setSubmitted(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                    activeTab === 'blueprint'
                      ? 'bg-coral text-white shadow-coral-glow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>MVP Blueprint (PDF)</span>
                </button>
              </div>

              {submitted ? (
                <div className="py-6 flex flex-col items-center text-center gap-3">
                  <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                  <h3 className="text-base font-medium text-white">
                    {activeTab === 'audit'
                      ? 'Audit Request Queued!'
                      : 'Blueprint PDF Downloaded!'}
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm">
                    {activeTab === 'audit'
                      ? `We will send your 5-point performance & conversion teardown to ${email} within 24 hours.`
                      : `Your Code2Build SaaS & MVP Launch Blueprint PDF is downloaded and ready to review.`}
                  </p>
                  {activeTab === 'blueprint' && (
                    <a
                      href="/C2B-Studio-SaaS-MVP-Blueprint.pdf"
                      download="C2B-Studio-SaaS-MVP-Blueprint.pdf"
                      className="text-xs text-zinc-300 hover:text-white underline underline-offset-4"
                    >
                      Click here if download didn&apos;t start
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openScheduleModal('Web Applications')}
                    className="mt-1 text-xs text-coral hover:underline cursor-pointer"
                  >
                    Want to review it live? Book a 30-min call ↗
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  {activeTab === 'audit' && (
                    <input
                      type="url"
                      required
                      placeholder="https://yourwebsite.com"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#16161A] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                    />
                  )}

                  <input
                    type="email"
                    required
                    placeholder="Where should we send it? (Work Email)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#16161A] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                  />

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-full bg-white text-black hover:bg-coral hover:text-white font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
                  >
                    {activeTab === 'audit' ? (
                      <>
                        <span>{isSubmitting ? 'Submitting...' : 'Send My Free 5-Point Audit'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>{isSubmitting ? 'Preparing PDF...' : 'Download MVP Blueprint (PDF)'}</span>
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-500">
                    <ShieldCheck className="w-3 h-3 text-coral" />
                    <span>No spam. Actionable engineering insights only.</span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
