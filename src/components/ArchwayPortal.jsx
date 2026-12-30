import React, { useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

/**
 * Expanding Archway Portal ("Keyhole" Scroll Reveal)
 * Mirrors Astha Salon's real arched black-framed glass doorway at Shangrila Arcade.
 * Uses pure GPU clip-path + transform scrubbed inside rAF — silky 60fps on desktop & mobile.
 */
export default function ArchwayPortal() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const borderRef = useRef(null);
  const imgRef = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);
  const revealRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const applyProgress = (p) => {
      // Smooth cubic ease for architectural expansion
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

      const insetY = (1 - eased) * (isMobile ? 13 : 11);
      const insetX = (1 - eased) * (isMobile ? 16 : 30);
      const radiusTop = (1 - eased) * (isMobile ? 180 : 420);
      const radiusBottom = (1 - eased) * 26;

      const clip = `inset(${insetY.toFixed(2)}% ${insetX.toFixed(2)}% ${insetY.toFixed(2)}% ${insetX.toFixed(2)}% round ${radiusTop.toFixed(0)}px ${radiusTop.toFixed(0)}px ${radiusBottom.toFixed(0)}px ${radiusBottom.toFixed(0)}px)`;

      if (frameRef.current) {
        frameRef.current.style.clipPath = clip;
      }
      if (borderRef.current) {
        borderRef.current.style.top = `${insetY.toFixed(2)}%`;
        borderRef.current.style.bottom = `${insetY.toFixed(2)}%`;
        borderRef.current.style.left = `${insetX.toFixed(2)}%`;
        borderRef.current.style.right = `${insetX.toFixed(2)}%`;
        borderRef.current.style.borderRadius = `${radiusTop.toFixed(0)}px ${radiusTop.toFixed(0)}px ${radiusBottom.toFixed(0)}px ${radiusBottom.toFixed(0)}px`;
        borderRef.current.style.opacity = `${Math.max(0, 1 - eased * 1.15).toFixed(3)}`;
      }
      if (imgRef.current) {
        const scale = 1.2 - eased * 0.2;
        imgRef.current.style.transform = `scale(${scale.toFixed(3)}) translateZ(0)`;
      }

      const flankOut = eased * (isMobile ? 40 : 180);
      const flankOpacity = Math.max(0, 1 - eased * 2.1);
      if (leftTextRef.current) {
        leftTextRef.current.style.transform = `translate3d(-${flankOut.toFixed(1)}px, 0, 0)`;
        leftTextRef.current.style.opacity = `${flankOpacity.toFixed(3)}`;
      }
      if (rightTextRef.current) {
        rightTextRef.current.style.transform = `translate3d(${flankOut.toFixed(1)}px, 0, 0)`;
        rightTextRef.current.style.opacity = `${flankOpacity.toFixed(3)}`;
      }

      const revealP = Math.max(0, Math.min(1, (p - 0.42) / 0.42));
      if (revealRef.current) {
        revealRef.current.style.opacity = `${revealP.toFixed(3)}`;
        revealRef.current.style.transform = `translate3d(0, ${((1 - revealP) * 28).toFixed(1)}px, 0) scale(${(0.95 + revealP * 0.05).toFixed(3)})`;
      }
      if (hintRef.current) {
        hintRef.current.style.opacity = `${Math.max(0, 1 - p * 3.2).toFixed(3)}`;
      }
    };

    if (prefersReduced) {
      applyProgress(1);
      return;
    }

    let raf = null;
    const update = () => {
      raf = null;
      const rect = section.getBoundingClientRect();
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -rect.top / total));
      applyProgress(p);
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
    <section
      ref={sectionRef}
      id="portal"
      aria-label="Enter Astha Salon Sanctuary"
      className="relative w-full bg-[#060808]"
      style={{ height: '195vh' }}
    >
      <div className="sticky top-0 w-full h-[100svh] overflow-hidden flex items-center justify-center">
        {/* Ambient Emerald Glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(19,78,70,0.42) 0%, rgba(6,8,8,1) 68%)',
          }}
        />

        {/* Expanding Clipped Sanctuary Image */}
        <div
          ref={frameRef}
          className="absolute inset-0 overflow-hidden bg-[#0c1a17] will-change-[clip-path]"
          style={{
            clipPath: 'inset(11% 30% 11% 30% round 420px 420px 26px 26px)',
          }}
        >
          <img
            ref={imgRef}
            src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=1080&q=72"
            srcSet="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=640&q=70 640w, https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=1080&q=72 1080w, https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=1440&q=74 1440w"
            sizes="100vw"
            alt="Inside Astha Salon sanctuary at Shangrila Arcade"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover will-change-transform"
            style={{
              filter: 'brightness(0.62) contrast(1.08) saturate(0.95)',
              transform: 'scale(1.2) translateZ(0)',
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(6,16,14,0.18) 0%, rgba(6,10,9,0.78) 100%)',
            }}
          />
        </div>

        {/* Gold Architectural Doorway Rim */}
        <div
          ref={borderRef}
          aria-hidden="true"
          className="absolute pointer-events-none border border-[#D4AF37]/65 shadow-[0_0_50px_rgba(212,175,55,0.22),inset_0_0_40px_rgba(15,58,52,0.35)]"
          style={{
            top: '11%',
            bottom: '11%',
            left: '30%',
            right: '30%',
            borderRadius: '420px 420px 26px 26px',
          }}
        />

        {/* Flanking Editorial Labels (part as the arch opens) */}
        <div
          ref={leftTextRef}
          aria-hidden="true"
          className="hidden md:flex absolute left-8 lg:left-14 top-1/2 -translate-y-1/2 flex-col items-start gap-2 pointer-events-none z-10 will-change-transform"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#D4AF37]">
            Doorway 09
          </span>
          <span className="font-cinzel text-2xl lg:text-4xl font-bold tracking-widest text-white/90">
            STEP
          </span>
          <span className="w-12 h-px bg-gradient-to-r from-[#D4AF37] to-transparent" />
        </div>

        <div
          ref={rightTextRef}
          aria-hidden="true"
          className="hidden md:flex absolute right-8 lg:right-14 top-1/2 -translate-y-1/2 flex-col items-end gap-2 pointer-events-none z-10 will-change-transform"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-[#9CE2D5]">
            Shyamal · Ground
          </span>
          <span className="font-cinzel text-2xl lg:text-4xl font-bold tracking-widest text-white/90">
            INSIDE
          </span>
          <span className="w-12 h-px bg-gradient-to-l from-[#D4AF37] to-transparent" />
        </div>

        {/* Center Reveal Typography once Arch Expands */}
        <div
          ref={revealRef}
          className="relative z-20 max-w-3xl mx-auto px-6 text-center pointer-events-none will-change-transform"
          style={{ opacity: 0, transform: 'translate3d(0, 28px, 0) scale(0.95)' }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-[#D4AF37]/45 text-[10px] sm:text-xs font-mono uppercase tracking-[0.26em] text-[#F4E295] mb-5">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            Shangrila Arcade · Shop 09
          </span>
          <h2 className="font-cinzel text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)] mb-4">
            Welcome Inside <br />
            <span className="emerald-gold-text">The Archway Sanctuary</span>
          </h2>
          <p className="font-cormorant italic text-lg sm:text-2xl text-[#E6ECEA] max-w-xl mx-auto drop-shadow-[0_6px_18px_rgba(0,0,0,0.9)]">
            Where Blonde &amp; Balayage mastery, Bluetox shine, and tranquil unisex care meet under one roof.
          </p>
        </div>

        {/* Subtle Scroll Prompt */}
        <div
          ref={hintRef}
          aria-hidden="true"
          className="absolute bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-[9.5px] font-mono uppercase tracking-[0.3em] text-[#F4E295]/85">
            Scroll to enter
          </span>
          <span className="w-px h-7 bg-gradient-to-b from-[#D4AF37] to-transparent" />
        </div>
      </div>
    </section>
  );
}
