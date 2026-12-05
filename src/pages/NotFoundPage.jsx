import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { usePageMeta } from '../lib/seo';

/**
 * 404 — shown for any unknown route instead of a blank page.
 * Marked noindex so search engines don't index soft-404s served by the SPA rewrite.
 */
export default function NotFoundPage() {
  usePageMeta({
    title: 'Page not found | C2B Studio',
    description: "The page you're looking for doesn't exist or has moved.",
    path: '/404',
  });

  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, follow';
    meta.id = 'c2b-404-robots';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <main className="w-full min-h-screen bg-[#0B0B0B] text-white flex flex-col">
      <header className="h-14 sm:h-16 px-5 sm:px-10 flex items-center border-b border-white/10">
        <Link to="/" className="flex items-center gap-2" title="Return to Home">
          <img
            src="/assets/images/c23-studio-orange-vector-logo.png"
            alt="C2B Studio"
            className="h-6 sm:h-7 w-auto"
            width="112"
            height="28"
          />
        </Link>
      </header>

      <section className="flex-1 flex items-center px-5 sm:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-coral mb-6">Error 404</p>
          <h1 className="text-4xl sm:text-6xl font-normal tracking-tight leading-[1.05] mb-6">
            This page doesn&rsquo;t exist.
          </h1>
          <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-10 max-w-xl">
            The link may be broken or the page may have moved. Let&rsquo;s get you back on track.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-coral px-6 py-3 text-sm font-medium text-white hover:bg-coral-hover transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white hover:border-white/50 transition-colors"
            >
              Contact us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
