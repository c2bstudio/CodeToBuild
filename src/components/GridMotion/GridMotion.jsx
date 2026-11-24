import React, { useEffect, useMemo, useRef, useState } from 'react';
import './GridMotion.css';

const wrap = (value, total) => {
  if (total <= 0) return 0;
  return ((value % total) + total) % total;
};

export default function GridMotion({
  items = [],
  rows = 6,
  speed = 20,
  direction = 'alternate',
  disabled = false,
  className = '',
  style
}) {
  const containerRef = useRef(null);
  const rowRefs = useRef([]);
  const trackRefs = useRef([]);
  const offsetsRef = useRef([]);

  const [containerWidth, setContainerWidth] = useState(0);
  const periodsRef = useRef([]);

  // Distribute items across rows so each row has unique phrases
  const rowData = useMemo(() => {
    if (!items.length) return [];
    const count = Math.max(1, rows);
    const chunk = Math.ceil(items.length / count);
    
    return Array.from({ length: count }, (_, r) => {
      const start = (r * chunk) % items.length;
      const slice = [];
      for (let i = 0; i < items.length; i++) {
        slice.push(items[(start + i) % items.length]);
      }
      return slice;
    });
  }, [items, rows]);

  // Pre-measure track dimensions and gaps ONCE per resize to prevent forced reflows inside RAF
  useEffect(() => {
    const container = containerRef.current;
    if (!container || disabled) return;

    const measurePeriods = () => {
      const width = container.clientWidth || (typeof window !== 'undefined' ? window.innerWidth : 1200);
      setContainerWidth(width);

      periodsRef.current = rowData.map((_, r) => {
        const rowEl = rowRefs.current[r];
        const trackEl = trackRefs.current[r];
        if (!rowEl || !trackEl) return width;
        const trackWidth = trackEl.getBoundingClientRect().width || width;
        const rowStyle = window.getComputedStyle(rowEl);
        const gap = parseFloat(rowStyle.gap) || 0;
        return trackWidth + gap;
      });
    };

    // Initial measurement after paint
    measurePeriods();

    const observer = new ResizeObserver(() => {
      measurePeriods();
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
    };
  }, [disabled, rowData]);

  useEffect(() => {
    const rowsCount = rowData.length;
    if (!rowsCount || disabled) return;

    let rafId = 0;
    let lastTime = performance.now();
    let alive = true;

    // Initialize staggered offsets once
    if (offsetsRef.current.length !== rowsCount) {
      offsetsRef.current = Array.from({ length: rowsCount }, (_, i) => i * 220);
    }

    const frame = (now) => {
      if (!alive || disabled) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Pure transform translation: ZERO getBoundingClientRect or getComputedStyle in frame loop!
      rowData.forEach((_, r) => {
        const rowEl = rowRefs.current[r];
        if (!rowEl) return;

        const totalPeriod = periodsRef.current[r] || containerWidth || 1200;

        // Alternate direction: even rows move left (-1), odd rows move right (1)
        const isLeft = direction === 'left' ? true : direction === 'right' ? false : r % 2 === 0;
        const dirMultiplier = isLeft ? -1 : 1;
        const paceMultiplier = [1, 0.9, 1.08, 0.94, 1.04, 0.88, 1][r % 7];

        // Constant smooth drift
        offsetsRef.current[r] += speed * dirMultiplier * paceMultiplier * dt;

        // Seamless wrap using cached totalPeriod
        const x = -wrap(-offsetsRef.current[r], totalPeriod);

        rowEl.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      });

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
    };
  }, [rowData, speed, direction, containerWidth, disabled]);

  if (disabled) return null;

  return (
    <div
      ref={containerRef}
      className={`text-motion-container ${className}`}
      style={style}
    >
      {rowData.map((rowItems, r) => (
        <div
          key={r}
          ref={(el) => (rowRefs.current[r] = el)}
          className="text-motion__row"
        >
          {/* Main Track */}
          <div
            ref={(el) => (trackRefs.current[r] = el)}
            className="text-motion__track"
          >
            {rowItems.map((text, i) => (
              <span key={`orig-${i}`} className="text-motion__item">
                {text}
              </span>
            ))}
          </div>

          {/* Seamless Duplicate Track 1 */}
          <div className="text-motion__track" aria-hidden="true">
            {rowItems.map((text, i) => (
              <span key={`dup1-${i}`} className="text-motion__item">
                {text}
              </span>
            ))}
          </div>

          {/* Seamless Duplicate Track 2 */}
          <div className="text-motion__track" aria-hidden="true">
            {rowItems.map((text, i) => (
              <span key={`dup2-${i}`} className="text-motion__item">
                {text}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
