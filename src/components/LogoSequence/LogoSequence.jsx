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
  const lastDrawnImgRef = useRef(null);

  // Keep latest onComplete in ref without re-triggering the animation loop
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Progressive frame buffering:
  // On mobile (<640px), streams alternate frames (frameStep = 2) to cut 50% network payload
  // and launches playback in <150ms with a lightweight initial buffer.
  useEffect(() => {
    let isCancelled = false;
    const images = new Array(totalFrames);
    imagesRef.current = images;

    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    const frameStep = isMobile ? 2 : 1;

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

    // Preload an initial buffer (first few frames + final frame) for instantaneous start
    const INITIAL_BUFFER = isMobile ? Math.min(6, totalFrames) : Math.min(18, totalFrames);
    const initialBatch = [];
    for (let i = 0; i < INITIAL_BUFFER; i += frameStep) {
      initialBatch.push(loadFrame(i));
    }
    // Always preload the final frame
    initialBatch.push(loadFrame(totalFrames - 1));

    Promise.all(initialBatch).then(() => {
      if (isCancelled) return;
      setIsLoaded(true);

      // Controlled concurrency queue: stream remaining frames in 4 parallel slots
      // to avoid congesting the HTTP connection pool and overwhelming mobile CPU
      const remainingFrames = [];
      for (let i = INITIAL_BUFFER; i < totalFrames - 1; i += frameStep) {
        remainingFrames.push(i);
      }

      let queueIdx = 0;
      const loadNext = () => {
        if (isCancelled || queueIdx >= remainingFrames.length) return;
        const nextIdx = remainingFrames[queueIdx++];
        loadFrame(nextIdx).then(loadNext);
      };

      const concurrency = isMobile ? 3 : 5;
      for (let c = 0; c < concurrency; c++) {
        loadNext();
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
    const frameStep = isMobile ? 2 : 1;
    const targetFps = isMobile ? 32 : fps;
    const frameInterval = 1000 / targetFps;

    const drawFrame = (index) => {
      // Find the requested image or the closest preceding loaded frame
      let img = imagesRef.current[index];
      if (!img || !img.complete) {
        for (let k = index - 1; k >= 0; k--) {
          if (imagesRef.current[k] && imagesRef.current[k].complete) {
            img = imagesRef.current[k];
            break;
          }
        }
      }
      if (!img || !img.complete) return;
      if (lastDrawnImgRef.current === img) return; // Prevent redundant CPU canvas draw calls
      lastDrawnImgRef.current = img;

      const targetW = isMobile ? 640 : (img.naturalWidth || 1920);
      const targetH = isMobile ? 360 : (img.naturalHeight || 1080);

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
    let lastAdvanceTime = performance.now();

    // Draw starting frame
    drawFrame(frameIndexRef.current);

    const render = (now) => {
      if (isFinishedRef.current) return;

      const delta = now - lastTime;
      if (delta >= frameInterval) {
        // Advance frames smoothly according to elapsed time
        const steps = Math.max(1, Math.min(2, Math.floor(delta / frameInterval))) * frameStep;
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
          // If the target frame is loaded, advance immediately
          const targetImg = imagesRef.current[nextFrame];
          if (targetImg && targetImg.complete) {
            frameIndexRef.current = nextFrame;
            drawFrame(nextFrame);
            lastAdvanceTime = now;
          } else if (now - lastAdvanceTime >= frameInterval) {
            // Smoothly advance without stalling or freezing
            frameIndexRef.current = nextFrame;
            drawFrame(nextFrame);
            lastAdvanceTime = now;
          }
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
        width={1920}
        height={1080}
        className="w-full h-full object-contain pointer-events-none"
        style={{ aspectRatio: '16/9', opacity: isLoaded ? 1 : 0 }}
      />
    </div>
  );
}
