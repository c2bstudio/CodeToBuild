import React, { useEffect, useRef, useState } from 'react';

/**
 * LogoSequence: Frame-by-frame Animation Player
 * - Plays the full, uncropped 1920x1080 frames cleanly from frame 0 to frame 93
 * - When complete, fires onComplete()
 * - Freezes permanently on the final frame (frame 93)
 */
export default function LogoSequence({
  totalFrames = 94,
  fps = 75,
  loop = false,
  autoPlay = true,
  className = '',
  onComplete,
}) {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const frameIndexRef = useRef(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const onCompleteRef = useRef(onComplete);
  const isFinishedRef = useRef(false);

  // Keep latest onComplete in ref without re-triggering the animation loop
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Progressive frame buffering: Loads initial frames to start playback instantly,
  // then streams subsequent frames in non-blocking batches to prevent network congestion.
  useEffect(() => {
    let isCancelled = false;
    const images = new Array(totalFrames);
    imagesRef.current = images;

    const INITIAL_BUFFER = Math.min(10, totalFrames);

    const loadFrame = (i) => {
      return new Promise((resolve) => {
        const img = new Image();
        const pad = String(i).padStart(3, '0');
        img.src = `/assets/images/logo-sequence/frame_${pad}.webp`;
        img.onload = () => {
          if (!isCancelled) images[i] = img;
          resolve();
        };
        img.onerror = () => resolve();
      });
    };

    // Load initial 10 frames first for rapid startup
    const initialBatch = [];
    for (let i = 0; i < INITIAL_BUFFER; i++) {
      initialBatch.push(loadFrame(i));
    }

    Promise.all(initialBatch).then(() => {
      if (isCancelled) return;
      setIsLoaded(true);

      // Stream the remaining frames in parallel micro-batches of 10
      const streamRemaining = async () => {
        for (let i = INITIAL_BUFFER; i < totalFrames; i += 10) {
          if (isCancelled) break;
          const batch = [];
          for (let j = i; j < Math.min(i + 10, totalFrames); j++) {
            batch.push(loadFrame(j));
          }
          await Promise.all(batch);
        }
      };

      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        window.requestIdleCallback(() => streamRemaining(), { timeout: 200 });
      } else {
        setTimeout(streamRemaining, 20);
      }
    });

    return () => {
      isCancelled = true;
      imagesRef.current = [];
    };
  }, [totalFrames]);

  // Animation frame loop - runs once and NEVER restarts once finished
  useEffect(() => {
    if (!isLoaded || !autoPlay) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const targetFps = isMobile ? Math.min(fps, 60) : fps;
    const frameInterval = 1000 / targetFps;

    const drawFrame = (index) => {
      const img = imagesRef.current[index];
      if (!img || !img.complete) return;

      const targetW = isMobile ? 960 : (img.naturalWidth || 1920);
      const targetH = isMobile ? 540 : (img.naturalHeight || 1080);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };

    // If animation already finished in this lifecycle, permanently hold final frame (frame 93, orange)
    if (isFinishedRef.current) {
      drawFrame(totalFrames - 1);
      return;
    }

    let animId = 0;
    let lastTime = performance.now();

    // Draw starting frame
    drawFrame(frameIndexRef.current);

    const render = (now) => {
      if (isFinishedRef.current) return;

      const delta = now - lastTime;
      if (delta >= frameInterval) {
        // Advance frames smoothly up to 2 steps max per tick to prevent any stutter while achieving high speed
        const steps = Math.max(1, Math.min(2, Math.floor(delta / frameInterval)));
        lastTime = now - (delta % frameInterval);

        const nextFrame = frameIndexRef.current + steps;
        if (nextFrame >= totalFrames) {
          if (loop) {
            frameIndexRef.current = 0;
            drawFrame(0);
          } else {
            // Freeze permanently on final frame (frame 93)
            frameIndexRef.current = totalFrames - 1;
            drawFrame(totalFrames - 1);
            isFinishedRef.current = true;
            if (onCompleteRef.current) {
              onCompleteRef.current();
            }
            return;
          }
        } else {
          frameIndexRef.current = nextFrame;
          drawFrame(nextFrame);
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isLoaded, autoPlay, fps, loop, totalFrames]);

  return (
    <div className={`relative flex items-center justify-center select-none pointer-events-none ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full object-contain pointer-events-none"
        style={{ opacity: isLoaded ? 1 : 0 }}
      />
    </div>
  );
}
