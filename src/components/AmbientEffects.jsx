import React, { useEffect, useRef } from 'react';

/**
 * AmbientEffects:
 * 1. GPU-accelerated hairline molten-gold scroll progress thread across the viewport top.
 * 2. Desktop-only smooth cursor-tracked emerald-gold spotlight aura (zero mobile overhead).
 */
export default function AmbientEffects() {
  const progressRef = useRef(null);
  const auraRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    let rafId = null;
    const updateScroll = () => {
      rafId = null;
      if (!progressRef.current) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    let mouseRaf = null;
    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;

    const tickAura = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      }
      if (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5) {
        mouseRaf = requestAnimationFrame(tickAura);
      } else {
        mouseRaf = null;
      }
    };

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (mouseRaf === null) {
        mouseRaf = requestAnimationFrame(tickAura);
      }
    };

    if (finePointer && !reduced) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
      if (mouseRaf) cancelAnimationFrame(mouseRaf);
    };
  }, []);

  return (
    <>
      {/* Molten Gold Scroll Progress Ribbon */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none origin-left"
        style={{
          background: 'linear-gradient(90deg, #1e6b5e 0%, #D4AF37 50%, #F4E295 85%, #C95B6B 100%)',
          transform: 'scaleX(0)',
          willChange: 'transform',
        }}
        ref={progressRef}
      />

      {/* Desktop-Only Soft Cursor Spotlight Aura */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-[480px] h-[480px] rounded-full pointer-events-none z-[1] opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.09) 0%, rgba(19,78,70,0.08) 42%, transparent 72%)',
          transform: 'translate3d(-999px, -999px, 0)',
          willChange: 'transform',
        }}
      />
    </>
  );
}
