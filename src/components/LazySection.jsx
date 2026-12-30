import React, { useState, useRef, useEffect } from 'react';

/**
 * Viewport-gated lazy mount wrapper.
 * Prevents below-the-fold React.lazy() chunks and images from downloading
 * on initial mobile load until the visitor scrolls near them.
 * Keeps the section anchor id on the placeholder while unmounted so navbar
 * jump links still scroll directly to the section and trigger mounting.
 */
export default function LazySection({
  id,
  minHeight = '320px',
  rootMargin = '280px 0px',
  waitForScroll = false,
  className = 'w-full',
  children,
}) {
  const [shouldMount, setShouldMount] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(!waitForScroll);
  const holderRef = useRef(null);

  useEffect(() => {
    if (hasScrolled || shouldMount) return;
    if (window.scrollY > 0) {
      setHasScrolled(true);
      return;
    }
    const onScroll = () => setHasScrolled(true);
    window.addEventListener('scroll', onScroll, { passive: true, once: true });
    window.addEventListener('hashchange', onScroll, { once: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', onScroll);
    };
  }, [hasScrolled, shouldMount]);

  useEffect(() => {
    if (!hasScrolled || shouldMount) return;
    const node = holderRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasScrolled, shouldMount, rootMargin]);

  if (shouldMount) {
    return children;
  }

  return (
    <div
      id={id}
      ref={holderRef}
      className={className}
      style={{ minHeight }}
      aria-busy="true"
    />
  );
}
