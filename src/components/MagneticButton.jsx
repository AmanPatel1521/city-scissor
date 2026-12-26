import React, { useEffect, useState } from 'react';

/**
 * MagneticButton: subtly pulls CTA toward the user's cursor on pointer-fine desktop devices.
 * Automatically stays static on touchscreens and prefers-reduced-motion.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.26,
  onClick,
  type = 'button',
  ...rest
}) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(fine && !reduced);
  }, []);

  const handleMove = (e) => {
    if (!enabled) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleLeave = (e) => {
    if (!enabled) return;
    e.currentTarget.style.transform = 'translate3d(0, 0, 0)';
  };

  return (
    <button
      type={type}
      onClick={onClick}
      onMouseMove={enabled ? handleMove : undefined}
      onMouseLeave={enabled ? handleLeave : undefined}
      className={className}
      style={{
        transition:
          'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, background-color 0.25s ease, border-color 0.25s ease',
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
