import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { C_LOOP, TWO_LOOP, THREE_LOOP } from './logoContours';

/**
 * Logo3D Component
 * 
 * High-Fidelity 3D Beveled C2B Studio Logo with real-time Three.js rendering
 * - Built directly from the official vector asset contours with mathematical precision
 * - Dual PBR materials: Signature Anodized Coral face (#FA4501) + Dark Titanium satin beveled sides (#18181B)
 * - 360° horizontal drag with smooth inertia physics (matching ParticleLogo)
 * - Studio 4-point lighting engineered for metallic specular glints on beveled chamfers
 * - Instant in-memory instantiation for zero-latency, zero-flicker rendering
 */
export default function Logo3D({
  className = '',
  autoRotate = true,
  spinSpeed = 0.003,
  interactive = true,
  isActive = true,
  onLoaded,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const isActiveRef = useRef(isActive);
  const handleResizeRef = useRef(null);

  useEffect(() => {
    isActiveRef.current = isActive;
    if (isActive && handleResizeRef.current) {
      handleResizeRef.current();
    }
  }, [isActive]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let animId = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let rotY = 0.32; // Matching ParticleLogo initial yaw angle
    const fixedPitch = -0.10; // Sleek downward pitch revealing beveled depth

    // Three.js Scene & Camera
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 4.8);

    // High-Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;

    // Studio Four-Point Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    // Key Light (Crisp studio highlight from top-right)
    const keyLight = new THREE.DirectionalLight(0xffffff, 3.4);
    keyLight.position.set(6, 5, 5);
    scene.add(keyLight);

    // Fill Light (Warm brand coral bounce from bottom-left)
    const fillLight = new THREE.DirectionalLight(0xfa4501, 2.8);
    fillLight.position.set(-6, -3, 3);
    scene.add(fillLight);

    // Specular Rim Light (Highlights the beveled chamfers from behind)
    const rimLight = new THREE.DirectionalLight(0xff9966, 4.0);
    rimLight.position.set(0, -5, -4);
    scene.add(rimLight);

    // Top Specular Accent Light
    const topLight = new THREE.PointLight(0xffffff, 2.2, 15);
    topLight.position.set(0, 6, 2);
    scene.add(topLight);

    // Model Root Group
    const modelGroup = new THREE.Group();
    modelGroup.rotation.x = fixedPitch;
    modelGroup.rotation.y = rotY;
    scene.add(modelGroup);

    // Build Procedural 3D Geometry directly from Authentic Vector Contours
    function buildShape(pts, scale) {
      const shape = new THREE.Shape();
      shape.moveTo(pts[0][0] * scale, pts[0][1] * scale);
      for (let i = 1; i < pts.length; i++) {
        shape.lineTo(pts[i][0] * scale, pts[i][1] * scale);
      }
      shape.closePath();
      return shape;
    }

    const SCALE = 2.8;
    const cShape = buildShape(C_LOOP, SCALE);
    const twoShape = buildShape(TWO_LOOP, SCALE);
    const threeShape = buildShape(THREE_LOOP, SCALE);

    const extrudeSettings = {
      depth: 0.26,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.032,
      bevelThickness: 0.032,
    };

    const cGeo = new THREE.ExtrudeGeometry(cShape, extrudeSettings);
    const twoGeo = new THREE.ExtrudeGeometry(twoShape, extrudeSettings);
    const threeGeo = new THREE.ExtrudeGeometry(threeShape, extrudeSettings);

    // Center along depth (Z) axis so rotation axis is centered
    const halfDepth = 0.13;
    cGeo.translate(0, 0, -halfDepth);
    twoGeo.translate(0, 0, -halfDepth);
    threeGeo.translate(0, 0, -halfDepth);

    // Unified Signature Brand Coral Material (#FA4501) across faces, bevels, and borders
    const coralMaterial = new THREE.MeshStandardMaterial({
      color: 0xfa4501,
      metalness: 0.35,
      roughness: 0.30,
    });

    const cMesh = new THREE.Mesh(cGeo, coralMaterial);
    cMesh.castShadow = true;
    cMesh.receiveShadow = true;

    const twoMesh = new THREE.Mesh(twoGeo, coralMaterial);
    twoMesh.castShadow = true;
    twoMesh.receiveShadow = true;

    const threeMesh = new THREE.Mesh(threeGeo, coralMaterial);
    threeMesh.castShadow = true;
    threeMesh.receiveShadow = true;

    modelGroup.add(cMesh);
    modelGroup.add(twoMesh);
    modelGroup.add(threeMesh);

    if (onLoaded) onLoaded();

    // Responsive Camera Sizing
    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width || window.innerWidth;
      const height = rect.height || window.innerHeight;
      if (width === 0 || height === 0) return;

      camera.aspect = width / height;

      // Ensure 3.2-wide logo fits comfortably without clipping on any aspect ratio
      const targetWidth = 3.35;
      const fovRad = (camera.fov * Math.PI) / 180;
      let dist = (targetWidth / 2) / Math.tan(fovRad / 2);

      if (camera.aspect < 1) {
        // Mobile portrait adjustment: ensure full logo width fits nicely
        dist = dist / camera.aspect;
      }
      camera.position.z = Math.max(dist, 4.4);
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);
    };

    handleResizeRef.current = handleResize;
    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Touch & Drag Gesture Handling:
    // - Vertical swipes (pan-y) always trigger native page scrolling with zero lag or resistance.
    // - Horizontal swipes rotate the 3D model with smooth 360° inertia.
    // - On touch, pointer capture is deferred until a horizontal gesture is confirmed.
    let isPointerDown = false;
    let gestureDecided = false;
    let startX = 0;
    let startY = 0;

    const onPointerDown = (e) => {
      if (!interactive) return;
      lastX = e.clientX;
      lastY = e.clientY;
      startX = e.clientX;
      startY = e.clientY;
      velX = 0;

      if (e.pointerType === 'touch') {
        // Defer decision to pointermove so browser can scroll if user swipes vertically
        isPointerDown = true;
        isDragging = false;
        gestureDecided = false;
      } else {
        // Desktop mouse drag starts immediately
        isDragging = true;
        isPointerDown = true;
        try {
          canvas.setPointerCapture(e.pointerId);
        } catch (_) {}
      }
    };

    const onPointerMove = (e) => {
      if (!interactive) return;

      if (e.pointerType === 'touch') {
        if (!isPointerDown && !isDragging) return;

        // If direction is not yet decided, check whether movement is horizontal or vertical
        if (!gestureDecided) {
          const diffX = Math.abs(e.clientX - startX);
          const diffY = Math.abs(e.clientY - startY);

          // Wait until pointer has moved at least 6px to reliably detect intent
          if (diffX < 6 && diffY < 6) return;

          if (diffY > diffX) {
            // Definitively a vertical swipe: abandon 3D drag and let native page scrolling take over!
            gestureDecided = true;
            isPointerDown = false;
            isDragging = false;
            return;
          } else {
            // Definitively a horizontal swipe: claim gesture to rotate 3D logo
            gestureDecided = true;
            isDragging = true;
            lastX = e.clientX;
            try {
              canvas.setPointerCapture(e.pointerId);
            } catch (_) {}
          }
        }

        if (isDragging) {
          const dx = e.clientX - lastX;
          const sensitivity = 0.007;
          rotY += dx * sensitivity;
          velX = dx * sensitivity;
          lastX = e.clientX;
        }
      } else if (isDragging) {
        // Mouse drag
        const dx = e.clientX - lastX;
        const sensitivity = 0.007;
        rotY += dx * sensitivity;
        velX = dx * sensitivity;
        lastX = e.clientX;
      }
    };

    const onPointerUp = (e) => {
      isPointerDown = false;
      isDragging = false;
      gestureDecided = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };

    const onPointerCancel = (e) => {
      isPointerDown = false;
      isDragging = false;
      gestureDecided = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerCancel);

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    let lastRenderTime = 0;
    let inView = true;

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Render Loop (Throttled on mobile, paused when scrolled out of view)
    const render = (now) => {
      animId = requestAnimationFrame(render);

      if (isActiveRef.current && inView) {
        if (isMobile && now - lastRenderTime < 32) return;
        lastRenderTime = now;

        if (!isDragging) {
          rotY += velX + (autoRotate ? spinSpeed : 0);
          velX *= 0.94; // Exact inertia damping
        }

        modelGroup.rotation.y = rotY;
        renderer.render(scene, camera);
      }
    };

    render(performance.now());

    return () => {
      cancelAnimationFrame(animId);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerCancel);
      cGeo.dispose();
      twoGeo.dispose();
      threeGeo.dispose();
      coralMaterial.dispose();
      renderer.dispose();
    };
  }, [interactive, autoRotate, spinSpeed, onLoaded]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full flex items-center justify-center select-none ${className}`}
      style={{ touchAction: 'pan-y' }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-grab active:cursor-grabbing block"
        style={{ touchAction: 'pan-y' }}
      />

      {/* Loading Spinner */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-8 h-8 rounded-full border-2 border-coral/30 border-t-coral animate-spin" />
        </div>
      )}
    </div>
  );
}
