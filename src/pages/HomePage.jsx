import React from 'react';
import { usePageMeta } from '../lib/seo';
import { SEO_PAGES } from '../data/seoPages';
import Hero from '../components/Hero/Hero';
import About from '../components/About/About';
import Services from '../components/Services/Services';
import SelectedWorks from '../components/SelectedWorks/SelectedWorks';
import Process from '../components/Process/Process';
import FAQ from '../components/FAQ/FAQ';
import LeadMagnetBanner from '../components/LeadConversion/LeadMagnetBanner';
import Contact from '../components/Contact/Contact';
import Footer from '../components/Footer/Footer';

/**
 * HomePage Component
 * 
 * Aggregates all landing sections:
 * - Hero (3D Canvas, kinetic headers, and CTAs)
 * - About (Kinetic studio manifesto & mission)
 * - Services (Stacked scroll cards for 5 disciplines)
 * - Selected Works (Horizontal pinned portfolio carousel)
 * - Process (5-step sticky editorial workflow & marquee)
 * - Contact (Interactive inquiry portal)
 * - Footer (Wordmark & legal modals)
 */
export default function HomePage({ isVisible = true }) {
  usePageMeta({
    title: SEO_PAGES.home.title,
    description: SEO_PAGES.home.description,
    path: SEO_PAGES.home.path,
  });

  return (
    <main className={`relative w-full pt-14 sm:pt-16 min-h-screen flex flex-col transition-opacity duration-500 ease-out ${
      isVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
    }`}>
      <Hero isVisible={isVisible} />
      <About isVisible={isVisible} />
      <Services />
      <SelectedWorks />
      <Process />
      <FAQ />
      <LeadMagnetBanner />
      <Contact />
      <Footer />
    </main>
  );
}
