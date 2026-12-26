import { useRef, useEffect } from 'react';

/**
 * Reliable, GPU-accelerated scroll reveal hook.
 * Guarantees elements are NEVER stuck invisible even after instant anchor jumps or lazy mounts.
 */
export function useGSAPReveal(direction = 'up', delayMs = 0) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.style.opacity = '1';
      el.style.transform = 'none';
      return;
    }

    const isMobile = window.innerWidth < 768;
    const dist = isMobile ? 16 : 24;
    let initialTransform = `translate3d(0, ${dist}px, 0)`;
    if (direction === 'down') initialTransform = `translate3d(0, -${dist}px, 0)`;
    if (direction === 'left' && !isMobile) initialTransform = `translate3d(-${dist}px, 0, 0)`;
    if (direction === 'right' && !isMobile) initialTransform = `translate3d(${dist}px, 0, 0)`;
    if (direction === 'scale') initialTransform = 'scale(0.97)';

    const show = () => {
      el.style.transition = `opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms`;
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
    };

    // If element is already in or above the viewport on mount, show immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98) {
      el.style.opacity = '1';
      el.style.transform = 'translate3d(0, 0, 0) scale(1)';
      return;
    }

    el.style.opacity = '0.01';
    el.style.transform = initialTransform;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          show();
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [direction, delayMs]);

  return ref;
}
