import React, { useEffect, useRef } from 'react';

/**
 * LightStreamBackground
 * 
 * Recreates the luminous flowing energy stream / light ribbon background
 * inspired by Relay.app (as seen in the user reference video & image).
 * 
 * Features:
 * - A continuous radiant stream spanning the entire page from Hero through About and Services.
 * - Multi-strand flowing filaments with additive optical blending ('lighter').
 * - Electric lime / chartreuse / warm gold glow with intense white core.
 * - Scroll-driven continuous descent down the page with smooth lerped inertia.
 * - Subtle ambient undulation and floating luminous micro-particles.
 * - High-DPI crisp rendering and zero performance impact (pure Canvas 2D requestAnimationFrame).
 */
export default function LightStreamBackground({ isVisible = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !isVisible) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Scroll state tracking with smooth lerp
    let targetScrollY = window.scrollY || 0;
    let currentScrollY = targetScrollY;

    // Handle Resize
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Handle Scroll
    const handleScroll = () => {
      targetScrollY = window.scrollY || 0;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleResize();

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

    // Floating micro-particles / luminous embers around the beam (non-white, pure amber & coral)
    const particleCount = isMobile ? 12 : 50;
    const particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        worldY: Math.random() * (height * 3.5),
        offsetDist: (Math.random() - 0.5) * 380,
        radius: Math.random() * 2.2 + 0.8,
        alpha: Math.random() * 0.75 + 0.25,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.2,
        pulseSpeed: Math.random() * 0.03 + 0.01,
        phase: Math.random() * Math.PI * 2,
        isAmber: Math.random() > 0.45,
      });
    }

    // Airy, low-density strand generator (44 strands desktop, 14 mobile)
    const strandCount = isMobile ? 14 : 44;
    const strandConfigs = [];

    // Varied non-identical thickness choices (substantive calibers that diffuse into lush blurred glows)
    const lineThicknesses = [1.8, 2.6, 3.8, 2.2, 3.2, 4.8, 2.4, 5.2, 2.8, 4.2, 2.0, 3.4, 4.5, 1.6, 3.6];

    for (let i = 0; i < strandCount; i++) {
      // Asymmetric, clustered distribution: breaks cylindrical / round uniformity
      const rawNorm = (i / (strandCount - 1)) * 2 - 1; // -1 to +1
      // Non-linear power shaping + irregular cluster bias creates an organic flowing veil
      const clusterBias = Math.sin(i * 0.42) * 0.22;
      const shapedNorm = Math.sign(rawNorm) * Math.pow(Math.abs(rawNorm), 1.28) + clusterBias;

      // Color distribution (100% warm, saturated, strictly NO white):
      // 0: Brand Coral, 1: Fire Orange, 2: Sunset Amber, 3: Vivid Tangerine, 4: Deep Lava Coral
      const colorIndex = i % 5;

      strandConfigs.push({
        anchorFactor: shapedNorm,
        // Individual non-identical line thickness
        width: lineThicknesses[i % lineThicknesses.length],
        // Multi-frequency wave parameters for irregular organic motion
        freq1: 0.0013 + (i % 8) * 0.00022,
        freq2: 0.0006 + (i % 5) * 0.00015,
        amp1: 20 + (i % 6) * 14,
        amp2: 14 + (i % 7) * 9,
        phase1: (i * 0.38) % (Math.PI * 2),
        phase2: (i * 0.54 + 1.2) % (Math.PI * 2),
        colorIndex,
        // Rich opacity so lines create a luminous blurred aura
        alphaBase: 0.38 + ((i % 8) / 8) * 0.44,
      });
    }

    let time = 0;

    /**
     * getBundleSpread:
     * Dynamically pinches and flares the ribbon width along world Y.
     * Pinches tight into an intense narrow stream in some spots and fans out into
     * a wide, airy asymmetric veil in others, completely eliminating cylindrical/round shapes!
     */
    const getBundleSpread = (worldY) => {
      const cycle = Math.sin(worldY * 0.00095 + 0.35);
      // Min spread = 35px (tight pinch), Max spread = 220px (broad irregular flare)
      return 35 + Math.pow(Math.abs(cycle), 1.35) * 185;
    };

    /**
     * Spine curve function:
     * Calculates the horizontal center (X) of the stream at any given world Y coordinate.
     * Sweeps broad and far horizontally across the entire viewport rather than staying centered.
     */
    const getSpineX = (worldY, totalHeight) => {
      const p = Math.max(0, Math.min(1, worldY / (totalHeight || 1)));

      // Wide, sweeping horizontal path across the screen:
      // Hero (0.00 - 0.28): Starts far right (0.84) and sweeps wide across to the left (0.16)
      // About (0.28 - 0.65): Sweeps back across from left (0.16) across center to right (0.84)
      // Services (0.65 - 1.00): Swoops back from right (0.84) across to left-center (0.32)
      let baseX;
      if (p < 0.28) {
        const localP = p / 0.28;
        const smooth = localP * localP * (3 - 2 * localP);
        baseX = 0.84 - smooth * 0.68;
      } else if (p < 0.65) {
        const localP = (p - 0.28) / 0.37;
        const smooth = localP * localP * (3 - 2 * localP);
        baseX = 0.16 + smooth * 0.68;
      } else {
        const localP = (p - 0.65) / 0.35;
        const smooth = localP * localP * (3 - 2 * localP);
        baseX = 0.84 - smooth * 0.52;
      }

      // Strong horizontal wave movement (active horizontal travel across the screen):
      const horizontalSway = Math.sin(worldY * 0.0014 + time * 0.85) * 80 +
                             Math.cos(worldY * 0.0007 - time * 0.5) * 50;

      return baseX * width + horizontalSway;
    };

    const render = () => {
      // Lerp scroll position for smooth deceleration
      currentScrollY += (targetScrollY - currentScrollY) * 0.085;
      time += 0.012;

      ctx.clearRect(0, 0, width, height);

      const totalDocHeight = Math.max(
        document.documentElement.scrollHeight,
        height * 3.2
      );

      // Visible screen world Y range with buffer for smooth entry/exit
      const startWorldY = Math.max(0, currentScrollY - 140);
      const endWorldY = Math.min(totalDocHeight, currentScrollY + height + 140);
      const sampleStep = 22; // Step size for silky smooth rendering of 145 strands

      // Enable additive optical blending
      ctx.globalCompositeOperation = 'lighter';

      // 1. Draw Broad Ambient Aura Glow along the visible section
      const midVisibleWorldY = currentScrollY + height * 0.45;
      const midSpineX = getSpineX(midVisibleWorldY, totalDocHeight);
      const midScreenY = midVisibleWorldY - currentScrollY;
      const auraRadius = Math.max(680, width * 0.85);

      const auraGradient = ctx.createRadialGradient(
        midSpineX, midScreenY, 30,
        midSpineX, midScreenY, auraRadius
      );
      auraGradient.addColorStop(0, 'rgba(250, 69, 1, 0.16)'); // Signature Brand Coral core aura
      auraGradient.addColorStop(0.35, 'rgba(255, 122, 40, 0.08)'); // Warm electric orange
      auraGradient.addColorStop(0.7, 'rgba(255, 170, 40, 0.03)'); // Soft sunset amber
      auraGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = auraGradient;
      ctx.beginPath();
      ctx.arc(midSpineX, midScreenY, auraRadius, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw Multi-Strand Filaments (145 strands, irregular non-cylindrical shape, non-identical widths, strictly NO white)
      strandConfigs.forEach((strand) => {
        ctx.beginPath();
        let isFirst = true;

        for (let y = startWorldY; y <= endWorldY; y += sampleStep) {
          const spineX = getSpineX(y, totalDocHeight);
          const screenY = y - currentScrollY;
          const spread = getBundleSpread(y);

          // Irregular, non-cylindrical offset with multi-frequency chaotic curls
          const localCurl = Math.sin(y * strand.freq1 + time + strand.phase1) * strand.amp1 +
                            Math.cos(y * strand.freq2 - time * 0.7 + strand.phase2) * strand.amp2;

          const screenX = spineX + strand.anchorFactor * spread + localCurl;

          if (isFirst) {
            ctx.moveTo(screenX, screenY);
            isFirst = false;
          } else {
            ctx.lineTo(screenX, screenY);
          }
        }

        // Varied, non-identical line thickness with smooth rounded joints
        ctx.lineWidth = strand.width;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // Strictly NON-WHITE Color Palette (Rich saturated Brand Coral, Fire Orange, Sunset Amber)
        const a = strand.alphaBase * (0.85 + 0.15 * Math.sin(time * 2.5 + strand.phase1));
        let strokeColor;
        switch (strand.colorIndex) {
          case 0:
            strokeColor = `rgba(250, 69, 1, ${a})`; // Electric Brand Coral
            break;
          case 1:
            strokeColor = `rgba(255, 92, 16, ${a})`; // Fire Orange
            break;
          case 2:
            strokeColor = `rgba(255, 160, 28, ${a})`; // Sunset Amber Gold
            break;
          case 3:
            strokeColor = `rgba(255, 128, 20, ${a})`; // Vivid Tangerine
            break;
          case 4:
          default:
            strokeColor = `rgba(235, 48, 5, ${a})`; // Deep Lava Coral
            break;
        }

        ctx.strokeStyle = strokeColor;
        ctx.stroke();
      });

      // 3. Render Floating Luminescent Particles / Sparks (Amber & Coral Sparks)
      particles.forEach((p) => {
        p.phase += p.pulseSpeed;
        const currentAlpha = Math.max(0, p.alpha * (0.6 + 0.4 * Math.sin(p.phase)));

        // Wrap particles within document world bounds
        if (p.worldY < currentScrollY - 100) {
          p.worldY += height + 200;
        } else if (p.worldY > currentScrollY + height + 100) {
          p.worldY -= height + 200;
        }

        const screenY = p.worldY - currentScrollY;
        if (screenY >= -20 && screenY <= height + 20) {
          const spineX = getSpineX(p.worldY, totalDocHeight);
          const screenX = spineX + p.offsetDist + Math.sin(time + p.phase) * 16;

          ctx.beginPath();
          ctx.arc(screenX, screenY, p.radius, 0, Math.PI * 2);
          if (p.isAmber) {
            ctx.fillStyle = `rgba(255, 185, 65, ${currentAlpha})`;
          } else {
            ctx.fillStyle = `rgba(250, 95, 25, ${currentAlpha})`;
          }
          ctx.fill();
        }
      });

      // Reset composite operation
      ctx.globalCompositeOperation = 'source-over';

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isVisible]);

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;

  return (
    <canvas
      ref={canvasRef}
      className={`fixed -inset-10 w-[calc(100%+5rem)] h-[calc(100%+5rem)] pointer-events-none z-0 transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        background: 'transparent',
        filter: isMobile ? 'none' : 'blur(14px)',
        transform: 'translate3d(0, 0, 0)',
        willChange: isMobile ? 'auto' : 'filter',
      }}
    />
  );
}
