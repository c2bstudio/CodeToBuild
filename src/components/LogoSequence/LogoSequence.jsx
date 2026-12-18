import React, { useEffect, useRef, useState } from 'react';

/**
 * LogoSequence: frame-by-frame intro player.
 * - Desktop plays every 2nd frame, mobile every 4th, so the intro keeps its length with a
 *   half / quarter of the download.
 * - Starts as soon as the frames still downloading will clearly arrive before playback needs them
 *   (judged from the download speed so far), then plays each frame in order. If a frame is ever
 *   missing it holds on the current one instead of skipping ahead, so the logo never jumps to the end.
 * - index.html starts downloading the frames before the app's JavaScript has loaded.
 * - On a slow connection it holds the first frame, and once START_WAIT ms have passed it starts
 *   with the frames it has, still in order, pausing on a frame until the next one arrives.
 *   Only if no frame at all has arrived by GIVE_UP ms does it fire onSkip().
 * - Fires onStart() when playback begins and onComplete() on the final frame, then holds it.
 */
const START_WAIT = 3500; // ms to wait for the set before playing in order with what has arrived
const GIVE_UP = 10000; // ms with no frames at all before the site is shown without the intro

export default function LogoSequence({
  totalFrames = 94,
  fps = 75,
  loop = false,
  autoPlay = true,
  className = '',
  onStart,
  onSkip,
  onComplete,
}) {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const onStartRef = useRef(onStart);
  const onSkipRef = useRef(onSkip);
  const isFinishedRef = useRef(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    onStartRef.current = onStart;
    onSkipRef.current = onSkip;
  }, [onComplete, onStart, onSkip]);

  const getPlan = () => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const frameStep = isMobile ? 4 : 2;
    const sequence = [];
    for (let i = 0; i < totalFrames - 1; i += frameStep) sequence.push(i);
    sequence.push(totalFrames - 1);
    return { isMobile, frameStep, sequence };
  };

  // Load the frames this screen plays, in playback order; start once the rest will arrive in time
  useEffect(() => {
    let isCancelled = false;
    const images = new Array(totalFrames);
    imagesRef.current = images;
    const { isMobile, sequence } = getPlan();

    let loadedCount = 0;
    let started = false;
    const t0 = performance.now();
    const playMs = (totalFrames / fps) * 1000;
    const loadedFlags = new Array(sequence.length).fill(false);
    const start = () => {
      if (started || isCancelled) return;
      started = true;
      setIsLoaded(true);
    };

    const loadFrame = (i) =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = `/assets/images/logo-sequence/frame_${String(i).padStart(3, '0')}.webp`;
        const done = () => {
          if (!isCancelled && img.naturalWidth) images[i] = img;
          loadedCount += 1;
          loadedFlags[sequence.indexOf(i)] = true;
          if (loadedCount >= sequence.length) start();
          else {
            // Start early when the first frames are in and, at the speed seen so far, the rest
            // will be here well before playback reaches them
            let prefix = 0;
            while (prefix < loadedFlags.length && loadedFlags[prefix]) prefix += 1;
            const elapsed = Math.max(1, performance.now() - t0);
            const eta = (sequence.length - loadedCount) * (elapsed / loadedCount);
            if (prefix >= Math.min(6, sequence.length) && eta < playMs * 0.5) start();
          }
          resolve();
        };
        img.onload = () => {
          // Decode ahead of time so drawing a frame never stalls the animation
          if (img.decode) img.decode().then(done, done);
          else done();
        };
        img.onerror = done;
      });

    let queueIdx = 0;
    const loadNext = () => {
      if (isCancelled || queueIdx >= sequence.length) return;
      loadFrame(sequence[queueIdx++]).then(loadNext);
    };
    const concurrency = isMobile ? 4 : 6;
    for (let c = 0; c < concurrency; c++) loadNext();

    // Slow connection: after START_WAIT play in order with the frames that are in (playback holds
    // on a frame until the next arrives); keep checking until the first frames are here
    const hasStart = () => loadedFlags[0] && loadedFlags[1];
    let waitTimer = 0;
    const tryStart = () => {
      if (started || isCancelled) return;
      if (hasStart()) start();
      else waitTimer = setTimeout(tryStart, 250);
    };
    const timer = setTimeout(tryStart, START_WAIT);
    // Nothing at all after GIVE_UP: show the site without the intro
    const giveUpTimer = setTimeout(() => {
      if (started || isCancelled) return;
      isCancelled = true;
      if (onSkipRef.current) onSkipRef.current();
    }, GIVE_UP);

    return () => {
      isCancelled = true;
      clearTimeout(timer);
      clearTimeout(waitTimer);
      clearTimeout(giveUpTimer);
      imagesRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalFrames]);

  // Playback: one frame per step, in order, never skipping
  useEffect(() => {
    if (!isLoaded || !autoPlay) return;
    const canvas = canvasRef.current;
    const ctx = canvas && canvas.getContext('2d');
    if (!ctx) return;

    const { isMobile, sequence } = getPlan();
    // Same total length as the original 94 frames at `fps`
    const frameInterval = (totalFrames / fps) * 1000 / (sequence.length - 1);

    const drawFrame = (index) => {
      const img = imagesRef.current[index];
      if (!img) return false;
      const targetW = isMobile ? 640 : img.naturalWidth;
      const targetH = isMobile ? 360 : img.naturalHeight;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      return true;
    };

    if (isFinishedRef.current) {
      drawFrame(totalFrames - 1);
      return;
    }

    let pos = 0;
    drawFrame(sequence[0]);
    if (onStartRef.current) onStartRef.current();

    let animId = 0;
    let acc = 0;
    let last = performance.now();

    const render = (now) => {
      if (isFinishedRef.current) return;
      acc += Math.min(now - last, 100);
      last = now;

      if (acc >= frameInterval) {
        const next = pos + 1;
        if (next >= sequence.length) {
          if (loop) {
            pos = 0;
            drawFrame(sequence[0]);
          }
        } else if (imagesRef.current[sequence[next]]) {
          // Advance exactly one frame; extra time carries over but never skips frames
          pos = next;
          drawFrame(sequence[pos]);
          acc = Math.min(acc - frameInterval, frameInterval);
          if (pos === sequence.length - 1 && !loop) {
            isFinishedRef.current = true;
            if (onCompleteRef.current) onCompleteRef.current();
            return;
          }
        } else {
          // Next frame not here yet: hold this one and wait
          acc = frameInterval;
        }
      }
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, autoPlay, fps, loop, totalFrames]);

  return (
    <div className={`relative flex items-center justify-center select-none pointer-events-none ${className}`}>
      {/* The first frame shows at once while the rest of the frames load */}
      {!isLoaded && (
        <img
          src="/assets/images/logo-sequence/frame_000.webp"
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />
      )}
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className="w-full h-full object-contain pointer-events-none"
        style={{ aspectRatio: '16/9', opacity: isLoaded ? 1 : 0 }}
      />
    </div>
  );
}
