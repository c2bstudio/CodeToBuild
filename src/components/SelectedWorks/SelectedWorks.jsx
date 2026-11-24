import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS_DATA } from './projectsData';

/**
 * SelectedWorks Component
 * 
 * - Section tag: "SELECTED WORKS & EXPLORATIONS" in coral small uppercase tracking (matching About & Services).
 * - Left-side statement: "Ideas, brought into existence." placed where the large heading was,
 *   translating left and overflowing as the cards scroll past.
 * - Desktop: Smooth horizontal storytelling.
 * - Mobile: Native vertical scrolling with full-width cards.
 */
export default function SelectedWorks({ projects = PROJECTS_DATA }) {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );

  // Manual Drag support for desktop
  const [dragOffset, setDragOffset] = useState(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const currentDragRef = useRef(0);

  // Screen resize tracking
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 1024;

  // Desktop Scroll Progress listener
  useEffect(() => {
    if (isMobile) return;

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!sectionRef.current) return;
          const rect = sectionRef.current.getBoundingClientRect();
          const totalScrollableDistance = rect.height - window.innerHeight;

          if (totalScrollableDistance > 0) {
            const current = -rect.top;
            const rawProgress = current / totalScrollableDistance;
            const clamped = Math.max(0, Math.min(1, rawProgress));
            setScrollProgress(clamped);
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [projects.length, isMobile]);

  // Handle Drag on Desktop Track
  const handlePointerDown = (e) => {
    if (isMobile) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    currentDragRef.current = dragOffset;
  };

  const handlePointerMove = (e) => {
    if (isMobile || !isDraggingRef.current) return;
    const diff = e.clientX - dragStartXRef.current;
    setDragOffset(currentDragRef.current + diff);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Desktop Dimensional Calculations
  const cardWidth = Math.min(680, windowWidth * 0.46);
  const cardGap = 56;
  const headingWidth = Math.min(460, windowWidth * 0.35);

  // Desktop Heading initial position: centered within left 50% width
  const headingInitialLeft = (windowWidth * 0.25) - (headingWidth / 2);

  // Desktop Card 1 initial position: starts on the right half (~54% width)
  const card1InitialLeft = windowWidth * 0.54;
  const gapHeadingToCards = card1InitialLeft - (headingInitialLeft + headingWidth);

  // Outro Text Dimensional Calculations ("A.I. DESIGN DEVELOPMENT AUTOMATION")
  const outroWidth = Math.min(840, windowWidth * 0.7);
  // Ensure outroGap is large enough so when the outro is dead-center, the final card is 100% fully overflown off-screen to the left
  const outroGap = Math.max(windowWidth * 0.42, (windowWidth * 0.5 - outroWidth * 0.5) + 200);

  // Initial X positions
  const lastCardIndex = projects.length - 1;
  const lastCardInitialLeft = card1InitialLeft + lastCardIndex * (cardWidth + cardGap);
  const lastCardRightEdge = lastCardInitialLeft + cardWidth;
  const outroInitialLeft = lastCardRightEdge + outroGap;

  // Maximum shift so the outro block centers dead-center at windowWidth * 0.5:
  const maxShift = Math.max(0, (outroInitialLeft + outroWidth * 0.5) - (windowWidth * 0.5));
  const currentTranslateX = -scrollProgress * maxShift + dragOffset;

  // Timing when the final card reaches the center of the viewport:
  const card3InitialCenter = lastCardInitialLeft + cardWidth * 0.5;
  const shiftForCard3Center = Math.max(0, card3InitialCenter - windowWidth * 0.5);
  const progressCard3Center = maxShift > 0 ? shiftForCard3Center / maxShift : 0.65;

  // Calculate Tag (SELECTED WORKS & EXPLORATIONS) animation:
  // Stays anchored during cards scroll; as the final card moves away from center,
  // the heading moves to the left along with the final card and fades out to hidden!
  let tagTranslateX = 0;
  let tagOpacity = 1;

  if (scrollProgress > progressCard3Center) {
    const exitRatio = Math.min(1, (scrollProgress - progressCard3Center) / Math.max(0.001, (1 - progressCard3Center)));
    // Moves to the left alongside the final card
    tagTranslateX = -exitRatio * Math.min(320, windowWidth * 0.28);
    // Smoothly dissolves and is completely hidden after final card leaves
    tagOpacity = Math.max(0, 1 - exitRatio * 1.6);
  }

  // Calculate Outro dynamic screen position & animation
  const outroScreenX = outroInitialLeft + currentTranslateX;
  const outroCenterOnScreen = outroScreenX + outroWidth * 0.5;
  const viewportCenter = windowWidth * 0.5;
  const rawOutroDiff = (outroCenterOnScreen - viewportCenter) / (windowWidth * 0.45);

  let outroTranslateY = 0;
  let outroScale = 1;
  let outroOpacity = 1;

  if (rawOutroDiff > 0.05) {
    const norm = Math.min(1.2, rawOutroDiff);
    outroTranslateY = norm * 40;
    outroScale = 1 - norm * 0.04;
    // Fades in cleanly only as the final card moves away from center
    outroOpacity = Math.max(0, Math.min(1, (1.15 - rawOutroDiff) / 0.85));
  } else {
    outroTranslateY = 0;
    outroScale = 1;
    outroOpacity = 1;
  }

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full bg-transparent text-white select-none"
      style={{
        height: isMobile ? 'auto' : `${(projects.length + 1) * 95 + 80}vh`,
      }}
    >
      {/* =========================================================================
          MOBILE VIEW (< 1024px):
          Pure native vertical scrolling.
         ========================================================================= */}
      {isMobile ? (
        <div className="w-full py-14 sm:py-20 px-5 sm:px-10 flex flex-col gap-10 sm:gap-14 bg-transparent">
          {/* Section Heading Tag (matching About & Services) + Statement */}
          <div className="w-full text-left">
            <div className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-coral select-none mb-3">
              SELECTED WORKS &amp; EXPLORATIONS
            </div>

            <h2 className="text-2xl sm:text-3xl font-normal text-white/90 leading-[1.15] tracking-tight mb-4">
              Ideas, brought into existence.
            </h2>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-white/60 hover:text-coral transition-colors pb-0.5 border-b border-white/20 hover:border-coral"
            >
              <span>VIEW ALL PROJECTS</span>
              <span>→</span>
            </Link>
          </div>

          {/* Vertically Stacked Cards */}
          <div className="w-full flex flex-col gap-12 sm:gap-16">
            {projects.map((project) => {
              if (project.isCtaCard) {
                return (
                  <article key={project.id} className="w-full flex flex-col border-none bg-transparent">
                    <div
                      className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.6)] bg-[#121214] border-0 flex flex-col items-center justify-center p-6 text-center group/card"
                      style={{ aspectRatio: '2.06 / 1' }}
                    >
                      <div className="absolute w-44 h-44 rounded-full bg-coral/10 blur-3xl pointer-events-none" />

                      <Link
                        to="/projects"
                        className="group/cta relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
                      >
                        <span className="border-b border-zinc-600 group-hover/cta:border-white pb-0.5 transition-colors">
                          {project.ctaText || 'EXPLORE MORE PROJECTS'}
                        </span>
                        <span className="text-coral transition-transform duration-300 group-hover/cta:translate-x-1">
                          →
                        </span>
                      </Link>
                    </div>
                  </article>
                );
              }

              return (
                <article key={project.id} className="w-full flex flex-col border-none bg-transparent">
                  {/* Visual Image Window (Aspect 2.06:1 perfectly matches screenshot) */}
                  <a
                    href={project.link}
                    target={project.link.startsWith('http') ? '_blank' : '_self'}
                    rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="block relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(0,0,0,0.6)] bg-[#121214] border-0 group/img cursor-pointer"
                    style={{ aspectRatio: '2.06 / 1' }}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        width="600"
                        height="291"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-center block transition-transform duration-500 group-hover/img:scale-[1.03]"
                      />
                    ) : (
                      <div
                        className={`w-full h-full bg-gradient-to-br ${project.fallbackGradient || 'from-[#141418] to-[#08080a]'} flex items-center justify-center p-6`}
                      >
                        <span className="text-xl sm:text-2xl font-medium tracking-tight text-white/40 font-mono">
                          {project.fallbackHeadline || project.title}
                        </span>
                      </div>
                    )}
                  </a>

                  {/* Metadata Footer Directly Below Image */}
                  <div className="mt-4 flex items-start justify-between gap-3 px-1">
                    <div className="space-y-1 max-w-[70%]">
                      <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <a
                      href={project.link}
                      target={project.link.startsWith('http') ? '_blank' : '_self'}
                      rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="group inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors whitespace-nowrap pt-1 self-start"
                    >
                      <span className="border-b border-zinc-600 group-hover:border-white pb-0.5 transition-colors">
                        {project.exploreText}
                      </span>
                      <span>→</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Outro Typographic Manifesto for Mobile */}
          <div className="w-full pt-14 pb-8 flex flex-col items-center justify-center text-center select-none">
            <div className="flex flex-col items-center justify-center font-normal tracking-tight text-white/90 uppercase leading-[0.88] text-4xl sm:text-5xl whitespace-nowrap">
              <span>A.I.</span>
              <span>DESIGN</span>
              <span>DEVELOPMENT</span>
              <span>AUTOMATION</span>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-[10px] sm:text-xs font-mono tracking-[0.22em] text-zinc-400 uppercase">
              <span className="text-coral text-xs">✦</span>
              <span>DESIGN WITH INTENT. BUILT TO WORK.</span>
            </div>
          </div>
        </div>
      ) : (
        /* =========================================================================
            DESKTOP VIEW (>= 1024px):
            Sticky Fullscreen Viewport with Horizontal Scroll
            - Top Tag: "SELECTED WORKS & EXPLORATIONS" (matching About & Services)
            - Left Statement: "Ideas, brought into existence." translating left with cards
            - Cards emerge from bottom-right, level at center, and overflow left
           ========================================================================= */
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 md:pt-28 pb-6 sm:pb-8 z-10 pointer-events-auto bg-transparent">
          
          {/* Top Section Tag: Stays anchored while cards scroll, moves left along with final card and hides after final card */}
          <div
            className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 z-20 flex-shrink-0 will-change-transform"
            style={{
              transform: `translate3d(${tagTranslateX}px, 0, 0)`,
              opacity: tagOpacity,
              transition: isDraggingRef.current ? 'none' : 'transform 0.15s ease-out, opacity 0.15s ease-out',
            }}
          >
            <div className="text-xs sm:text-[13px] font-bold tracking-[0.2em] uppercase text-coral select-none">
              SELECTED WORKS &amp; EXPLORATIONS
            </div>
          </div>

          {/* Main Stage: Translating Stream */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative w-full flex-grow flex items-center overflow-visible cursor-grab active:cursor-grabbing"
          >
            <div
              className="flex items-center will-change-transform"
              style={{
                transform: `translate3d(${headingInitialLeft + currentTranslateX}px, 0, 0)`,
                transition: isDraggingRef.current ? 'none' : 'transform 0.12s ease-out',
              }}
            >
              {/* Left Statement Block */}
              <div
                className="flex-shrink-0 flex flex-col justify-center"
                style={{
                  width: `${headingWidth}px`,
                  marginRight: `${gapHeadingToCards}px`,
                }}
              >
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-normal text-white/90 leading-[1.12] tracking-tight">
                  Ideas, brought<br />
                  into existence.
                </h2>

                <a
                  href="#work"
                  className="group inline-flex items-center gap-2.5 mt-8 text-xs font-mono uppercase tracking-[0.2em] text-white/60 hover:text-coral transition-colors pb-1 border-b border-white/20 hover:border-coral self-start"
                >
                  <span>VIEW ALL PROJECTS</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </a>
              </div>

              {/* The Cards Track */}
              <div
                className="flex items-start"
                style={{ gap: `${cardGap}px` }}
              >
                {projects.map((project, index) => {
                  const cardInitialX = card1InitialLeft + index * (cardWidth + cardGap);
                  const cardScreenX = cardInitialX + currentTranslateX;
                  const viewportCenter = windowWidth * 0.5;
                  const rawDiff = (cardScreenX + cardWidth * 0.5 - viewportCenter) / (windowWidth * 0.45);

                  let translateY = 0;
                  let scale = 1;
                  let opacity = 1;

                  if (rawDiff > 0.05) {
                    const norm = Math.min(1.2, rawDiff);
                    translateY = norm * 45;
                    scale = 1 - norm * 0.04;
                    opacity = 1 - norm * 0.22;
                  } else {
                    translateY = 0;
                    scale = 1;
                    opacity = 1;
                  }

                  if (project.isCtaCard) {
                    return (
                      <article
                        key={project.id}
                        className="flex-shrink-0 flex flex-col border-none bg-transparent"
                        style={{
                          width: `${cardWidth}px`,
                          transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                          opacity: opacity,
                          transition: isDraggingRef.current
                            ? 'none'
                            : 'transform 0.22s ease-out, opacity 0.22s ease-out',
                        }}
                      >
                        <div
                          className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.55)] bg-[#121214] border-0 flex flex-col items-center justify-center p-8 text-center group/card"
                          style={{ aspectRatio: '2.06 / 1' }}
                        >
                          <div className="absolute w-56 h-56 rounded-full bg-coral/10 blur-3xl pointer-events-none" />

                          <Link
                            to="/projects"
                            className="group/cta relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
                          >
                            <span className="border-b border-zinc-600 group-hover/cta:border-white pb-0.5 transition-colors">
                              {project.ctaText || 'EXPLORE MORE PROJECTS'}
                            </span>
                            <span className="text-coral transition-transform duration-300 group-hover/cta:translate-x-1">
                              →
                            </span>
                          </Link>
                        </div>

                        {/* Invisible spacer matching other cards' metadata footer to guarantee exact baseline alignment */}
                        <div className="mt-4 sm:mt-5 invisible select-none pointer-events-none px-1" aria-hidden="true">
                          <div className="space-y-1 max-w-[70%]">
                            <h3 className="text-xl sm:text-2xl font-medium tracking-tight">&nbsp;</h3>
                            <p className="text-xs sm:text-sm leading-relaxed">&nbsp;</p>
                          </div>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <article
                      key={project.id}
                      className="flex-shrink-0 flex flex-col border-none bg-transparent"
                      style={{
                        width: `${cardWidth}px`,
                        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
                        opacity: opacity,
                        transition: isDraggingRef.current
                          ? 'none'
                          : 'transform 0.22s ease-out, opacity 0.22s ease-out',
                      }}
                    >
                      {/* Visual Image Window (2.06:1 aspect ratio) */}
                      <a
                        href={project.link}
                        target={project.link.startsWith('http') ? '_blank' : '_self'}
                        rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="block relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.55)] bg-[#121214] border-0 group/img cursor-pointer"
                        style={{ aspectRatio: '2.06 / 1' }}
                      >
                        {project.image ? (
                          <img
                            src={project.image}
                            alt={project.title}
                            width="600"
                            height="291"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover object-center block transition-transform duration-500 group-hover/img:scale-[1.03]"
                          />
                        ) : (
                          <div
                            className={`w-full h-full bg-gradient-to-br ${project.fallbackGradient || 'from-[#141418] to-[#08080a]'} flex items-center justify-center p-8`}
                          >
                            <span className="text-2xl sm:text-3xl font-medium tracking-tight text-white/40 font-mono">
                              {project.fallbackHeadline || project.title}
                            </span>
                          </div>
                        )}
                      </a>

                      {/* Card Metadata Footer Directly Below Image */}
                      <div className="mt-4 sm:mt-5 flex items-start justify-between gap-4 px-1">
                        <div className="space-y-1 max-w-[70%]">
                          <h3 className="text-xl sm:text-2xl font-medium text-white tracking-tight">
                            {project.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <a
                          href={project.link}
                          target={project.link.startsWith('http') ? '_blank' : '_self'}
                          rel={project.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="group inline-flex items-center gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-400 hover:text-white transition-colors whitespace-nowrap pt-1 self-start"
                        >
                          <span className="border-b border-zinc-600 group-hover:border-white pb-0.5 transition-colors">
                            {project.exploreText}
                          </span>
                          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Outro Grand Typographic Sculpture ("A.I. DESIGN DEVELOPMENT AUTOMATION") */}
              <div
                className="flex-shrink-0 flex flex-col items-center justify-center text-center select-none"
                style={{
                  width: `${outroWidth}px`,
                  marginLeft: `${outroGap}px`,
                  transform: `translate3d(0, ${outroTranslateY}px, 0) scale(${outroScale})`,
                  opacity: outroOpacity,
                  transition: isDraggingRef.current
                    ? 'none'
                    : 'transform 0.22s ease-out, opacity 0.22s ease-out',
                }}
              >
                {/* Stacked Typographic Sculpture (Matching User Image) */}
                <div className="flex flex-col items-center justify-center font-normal tracking-tight text-white/90 uppercase leading-[0.88] text-5xl md:text-6xl lg:text-7xl xl:text-8xl whitespace-nowrap">
                  <span>A.I.</span>
                  <span>DESIGN</span>
                  <span>DEVELOPMENT</span>
                  <span>AUTOMATION</span>
                </div>

                {/* Subtag: DESIGN WITH INTENT. BUILT TO WORK. */}
                <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-mono tracking-[0.25em] text-zinc-400 uppercase">
                  <span className="text-coral text-sm">✦</span>
                  <span>DESIGN WITH INTENT. BUILT TO WORK.</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Spacer for balanced viewport centering */}
          <div className="w-full h-4 sm:h-6 flex-shrink-0" />
        </div>
      )}
    </section>
  );
}
