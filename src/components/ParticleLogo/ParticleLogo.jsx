import React, { useEffect, useRef } from 'react';
import { LOGO_POINTS } from './logoPoints';

/**
 * ParticleLogo: Ultra-High Density Solid Volumetric 3D Particle Component of the C23 Logo
 * - Ultra-dense solid mass (~16,500 particles) with continuous 3D volumetric thickness
 * - NO HOVER TEXT / TOOLTIPS: Completely clean visual experience
 * - NO BOTTOM INDICATOR TEXT: Minimal, unobtrusive aesthetic
 * - 360° drag in all axes (yaw, pitch) with smooth inertia
 * - NO HOVER EXPLOSION: Remains a coherent, solid 3D sculpture at all times
 */
export default function ParticleLogo({ className = '' }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let dpr = window.devicePixelRatio || 1;
    let width = 0;
    let height = 0;

    // 3D Rotation angles & physics (Exclusively Horizontal Yaw rotation)
    const fixedPitch = -0.10; // Locked pitch angle (no vertical tilting or dragging)
    let rotY = 0.32;          // Dynamic horizontal yaw
    let rotZ = 0.0;
    let velX = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    // Optimized distinct color palettes for front and back depth layers
    const frontColors = ['#FA4501', '#FA4501', '#FF5C1C', '#FF7A3D'];
    const backColors = ['#E03D00', '#C83600', '#8A2500', '#1F1F1F'];

    // Construct Ultra-High Density Volumetric 3D Particles (~16,500 particles)
    // Continuous depth distribution across thickness to prevent any layered slicing
    let particles3D = [];

    const buildSolid3DParticles = () => {
      particles3D = [];
      const totalThickness = 0.22; // Substantial solid thickness
      const halfThick = totalThickness / 2;

      // For each base logo point (~4,123 points), generate continuous volumetric depth
      LOGO_POINTS.forEach(([nx, ny], idx) => {
        // 4 volumetric samples per base point across the continuous thickness
        for (let s = 0; s < 4; s++) {
          const t = (s + Math.random() * 0.95) / 4;
          const z = -halfThick + t * totalThickness;

          // Micro XY jitter to create solid mass density
          const jitterXY = (Math.random() - 0.5) * 0.0025;
          const color = (z >= 0)
            ? frontColors[(idx + s) % frontColors.length]
            : backColors[(idx + s) % backColors.length];

          particles3D.push({
            origX: nx + jitterXY,
            origY: ny + jitterXY,
            origZ: z,
            baseRadius: 1.35 + (idx % 7 === 0 ? 0.3 : 0),
            color: color,
            px: 0,
            py: 0,
            pz: 0,
            pRadius: 1.35,
          });
        }
      });
    };

    buildSolid3DParticles();

    const handleResize = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // 2D Projected bounding box of the 3D particle sculpture
    const bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };

    // 360-Degree 3D Drag Controls (Hit-tested strictly to the particle object)
    const onPointerDown = (e) => {
      const rect = canvas.getBoundingClientRect();
      const touchX = e.clientX - rect.left;
      const touchY = e.clientY - rect.top;

      // Only engage drag if the touch/click is directly on the particle sculpture
      const isInsideLogo = (
        touchX >= bounds.minX &&
        touchX <= bounds.maxX &&
        touchY >= bounds.minY &&
        touchY <= bounds.maxY
      );

      // If touching the surrounding empty space, DO NOT intercept — allow native page scrolling!
      if (!isInsideLogo) {
        return;
      }

      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      if (canvas.setPointerCapture) {
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    };

    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;

      // On mobile touch devices: if gesture is vertical, release capture immediately so native page scroll handles it
      if (e.pointerType === 'touch' && Math.abs(dy) > Math.abs(dx)) {
        isDragging = false;
        if (canvas.releasePointerCapture) {
          try {
            canvas.releasePointerCapture(e.pointerId);
          } catch (_) {}
        }
        return;
      }

      // Draggable strictly horizontally (Yaw rotation only, zero vertical tilt or movement)
      const sensitivity = 0.007;
      rotY += dx * sensitivity;
      velX = dx * sensitivity;

      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = (e) => {
      isDragging = false;
      if (canvas.releasePointerCapture) {
        try {
          canvas.releasePointerCapture(e.pointerId);
        } catch (_) {}
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);

    // Main 60fps 3D Animation & Projection Loop
    let time = 0;

    const render = () => {
      time++;
      ctx.clearRect(0, 0, width, height);

      // Inertia & Continuous Ambient Idle 3D Rotation (Strictly Horizontal)
      if (!isDragging) {
        rotY += velX + 0.003; // Gentle auto-spin
        velX *= 0.94;
      }

      // 3D Trigonometric rotation coefficients (Pitch locked to fixedPitch, Yaw rotY dynamic)
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(fixedPitch);
      const sinX = Math.sin(fixedPitch);
      const cosZ = Math.cos(rotZ);
      const sinZ = Math.sin(rotZ);

      // Responsive scale & center: ample 3D clearance for 360° dragging without vertical clipping
      const isMobile = width < 640;
      const logoScale = isMobile 
        ? Math.min(width * 0.92, height * 0.95) 
        : Math.min(width * 0.84, height * 1.30);
      const centerX = width * (isMobile ? 0.50 : 0.53);
      const centerY = height * 0.50;
      const cameraDist = 2.4; // Perspective distance

      const count = particles3D.length;
      let bMinX = width, bMaxX = 0, bMinY = height, bMaxY = 0;

      // 1. Transform each 3D point through full 360° rotation matrix & perspective projection
      for (let i = 0; i < count; i++) {
        const p = particles3D[i];

        const x0 = p.origX;
        const y0 = p.origY;
        const z0 = p.origZ;

        // Rotate around Y axis (Yaw)
        const x1 = x0 * cosY + z0 * sinY;
        const z1 = -x0 * sinY + z0 * cosY;

        // Rotate around X axis (Pitch)
        const y2 = y0 * cosX - z1 * sinX;
        const z2 = y0 * sinX + z1 * cosX;

        // Rotate around Z axis (Roll)
        const x3 = x1 * cosZ - y2 * sinZ;
        const y3 = x1 * sinZ + y2 * cosZ;

        // Perspective Projection
        const fov = cameraDist / (cameraDist + z2);
        p.px = centerX + x3 * logoScale * fov;
        p.py = centerY + y3 * logoScale * fov;
        p.pz = z2;

        if (p.px < bMinX) bMinX = p.px;
        if (p.px > bMaxX) bMaxX = p.px;
        if (p.py < bMinY) bMinY = p.py;
        if (p.py > bMaxY) bMaxY = p.py;

        const depthNorm = Math.max(0, Math.min(1, (z2 + 0.45) / 0.9));
        p.pRadius = Math.max(0.7, p.baseRadius * fov * (0.85 + depthNorm * 0.45));
      }

      bounds.minX = bMinX - 10;
      bounds.maxX = bMaxX + 10;
      bounds.minY = bMinY - 10;
      bounds.maxY = bMaxY + 10;

      // 2. Depth sort: draw farthest particles first (Painter's algorithm)
      particles3D.sort((a, b) => a.pz - b.pz);

      // 3. Render High-Density Solid 3D Particles with high performance
      for (let i = 0; i < count; i++) {
        const p = particles3D[i];

        ctx.beginPath();
        ctx.arc(p.px, p.py, p.pRadius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.pz >= 0 ? 0.95 : 0.65;
        ctx.fill();
      }

      ctx.globalAlpha = 1.0;
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`relative w-full h-full flex items-center justify-center select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full relative cursor-grab active:cursor-grabbing touch-pan-y"
      />
    </div>
  );
}
