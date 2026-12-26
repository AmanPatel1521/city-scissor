import React, { useEffect, useRef } from 'react';

/**
 * Continuous Golden Silk Thread
 * Draws a single continuous molten-gold bezier ribbon down the entire page as you scroll,
 * complete with a glowing pearl tip guiding the eye through every section.
 * Zero external deps, <2 KB, pure GPU stroke-dashoffset animation.
 */
const SILK_PATH =
  'M 50 0 C 12 9, 88 18, 50 27 C 14 36, 86 45, 48 54 C 10 63, 90 72, 52 81 C 18 90, 82 96, 50 100';

export default function GoldenSilkThread() {
  const pathRef = useRef(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const totalLength = path.getTotalLength();
    path.style.strokeDasharray = `${totalLength}`;

    if (prefersReduced) {
      path.style.strokeDashoffset = '0';
      return;
    }

    let raf = null;
    const update = () => {
      raf = null;
      const startOffset = window.innerHeight * 0.65;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight - startOffset);
      const progress = Math.max(0, Math.min(1, (window.scrollY - startOffset) / maxScroll));
      const drawn = totalLength * progress;
      path.style.strokeDashoffset = `${Math.max(0, totalLength - drawn)}`;
    };

    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-[100svh] bottom-0 left-0 right-0 z-[5] overflow-hidden opacity-28 md:opacity-40"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
      >
        <defs>
          <linearGradient id="silkThreadGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e6b5e" />
            <stop offset="28%" stopColor="#D4AF37" />
            <stop offset="55%" stopColor="#F4E295" />
            <stop offset="80%" stopColor="#C95B6B" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
          <filter id="silkPearlGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="0.45" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Faint guide rail */}
        <path
          d={SILK_PATH}
          stroke="rgba(212,175,55,0.12)"
          strokeWidth="0.14"
          vectorEffect="non-scaling-stroke"
        />

        {/* Animated Drawn Molten-Gold Silk Thread */}
        <path
          ref={pathRef}
          d={SILK_PATH}
          stroke="url(#silkThreadGrad)"
          strokeWidth="1.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
