import { useCallback, useEffect, useState } from 'react';

/**
 * Lightweight, GPU-accelerated 3D cursor tilt + radial spotlight tracking hook.
 * Automatically disables on touch devices and prefers-reduced-motion to keep mobile blazingly fast.
 */
export function useTilt3D(maxDeg = 5) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(finePointer && !reduced);
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!enabled) return;
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      const rotY = (px - 0.5) * maxDeg * 2;
      const rotX = (0.5 - py) * maxDeg * 2;

      el.style.setProperty('--mx', `${px * 100}%`);
      el.style.setProperty('--my', `${py * 100}%`);
      el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(0)`;
    },
    [enabled, maxDeg]
  );

  const handleMouseLeave = useCallback(
    (e) => {
      if (!enabled) return;
      const el = e.currentTarget;
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    },
    [enabled]
  );

  return {
    onMouseMove: enabled ? handleMouseMove : undefined,
    onMouseLeave: enabled ? handleMouseLeave : undefined,
  };
}
