import React, { useEffect, useRef } from 'react';
import { Sparkles, Droplets, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react';
import { SALON_INFO } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';
import { useGSAPReveal } from '../hooks/useGSAPReveal';
import MagneticButton from './MagneticButton';

const SPACES = [
  {
    id: 'floor',
    num: '01',
    tag: 'Ground Floor · Shangrila Arcade',
    title: 'Main Archway Styling Floor',
    desc: 'Tall black-framed arched glass doors open into deep emerald-teal walls, vertical backlit mirrors, and sculpted leather chairs calibrated for natural colour accuracy.',
    highlights: ['True-daylight mirror glow', 'Arched doorway sanctuary', 'Precision cutting stations'],
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=640&q=70',
    imageSrcSet:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=640&q=70 640w, https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=1080&q=72 1080w',
    accent: '#D4AF37',
    bg: 'linear-gradient(145deg, #0f221f 0%, #09100f 100%)',
    icon: Sparkles,
  },
  {
    id: 'wash',
    num: '02',
    tag: 'Relaxation Sanctuary',
    title: 'Bluetox & Reclining Wash Lounge',
    desc: 'Plush reclining shampoo chairs designed for deep-conditioning masks, Bluetox & Nanoplastia rinses, and pressure-point head massages that melt away city fatigue.',
    highlights: ['Reclining ergonomic basins', 'Head massage therapy', 'Bluetox & Nanoplastia care'],
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&fm=webp&w=640&q=70',
    imageSrcSet:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&fm=webp&w=640&q=70 640w, https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&fm=webp&w=1080&q=72 1080w',
    accent: '#9CE2D5',
    bg: 'linear-gradient(145deg, #0d2625 0%, #081010 100%)',
    icon: Droplets,
  },
  {
    id: 'skin',
    num: '03',
    tag: 'Private Room',
    title: 'Skin, Facial & Brow Suite',
    desc: 'A quiet, hygienic cabin dedicated to European Skeyndor & Jeannot clinical facials, gentle corrective brow threading, and sensitive-skin patch care.',
    highlights: ['Ring-light brow precision', 'Skeyndor & Jeannot rituals', 'Sanitised single-use hygiene'],
    image:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&fm=webp&w=640&q=70',
    imageSrcSet:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&fm=webp&w=640&q=70 640w, https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&fm=webp&w=1080&q=72 1080w',
    accent: '#D9929D',
    bg: 'linear-gradient(145deg, #1d1518 0%, #0b0e0e 100%)',
    icon: ShieldCheck,
  },
  {
    id: 'retail',
    num: '04',
    tag: '48+ Authentic Formulas',
    title: 'The Illuminated Retail Apothecary',
    desc: 'Explore verified originals from Olaplex, Biotop, Nashi Argan, L’Oréal Professionnel, Schwarzkopf OSiS+, Skeyndor, and Jeannot — open to inspect anytime.',
    highlights: ['Direct salon MRP transparency', 'Verified authentic batches', 'Custom 3-step homecare trios'],
    image:
      'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&fm=webp&w=640&q=70',
    imageSrcSet:
      'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&fm=webp&w=640&q=70 640w, https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&fm=webp&w=1080&q=72 1080w',
    accent: '#F4E295',
    bg: 'linear-gradient(145deg, #191d14 0%, #090e0d 100%)',
    icon: ShoppingBag,
  },
];

/**
 * Stacked Glassmorphic Card Deck ("Inside Shangrila Arcade")
 * Uses native position: sticky with progressive scale/dimming driven inside rAF
 * for a silky iOS-style playing-card stack on both desktop & mobile.
 */
export default function VIPTourExperience({ onOpenBooking }) {
  const headerRef = useGSAPReveal('up', 0);
  const cardRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = null;
    const update = () => {
      raf = null;
      const cards = cardRefs.current.filter(Boolean);
      const vh = window.innerHeight;
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) {
          card.style.transform = 'scale(1) translateZ(0)';
          card.style.filter = 'brightness(1)';
          return;
        }
        const nextTop = next.getBoundingClientRect().top;
        // As next card approaches this card's sticky top (~96px–160px), gently push back & dim
        const overlap = Math.max(0, Math.min(1, (vh * 0.72 - nextTop) / (vh * 0.45)));
        const scale = 1 - overlap * 0.055;
        const bright = 1 - overlap * 0.28;
        card.style.transform = `scale(${scale.toFixed(3)}) translateZ(0)`;
        card.style.filter = `brightness(${bright.toFixed(3)})`;
      });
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

  const jumpToSpace = (idx) => {
    audioManager.playClick();
    cardRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="vip-experience"
      className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16 relative"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(15,58,52,0.28) 0%, transparent 55%), #070b0a',
        borderTop: '1px solid rgba(212,175,55,0.14)',
      }}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <p className="text-[10px] uppercase tracking-[0.35em] font-mono font-semibold mb-3 text-[#D4AF37]">
            Inside Shangrila Arcade
          </p>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            A Sanctuary <span className="emerald-gold-text">In Four Spaces</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="font-cormorant italic text-base sm:text-xl max-w-xl text-[#A6B0AC] leading-relaxed mb-6">
            Scroll to deal through our studio deck — each space crafted for calm privacy, hygiene, and standout results.
          </p>

          {/* Quick Jump Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SPACES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => jumpToSpace(idx)}
                className="px-3.5 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#0d1917] border border-white/12 text-[#CBD4D0] hover:border-[#D4AF37]/50 hover:text-[#F4E295] transition-colors cursor-pointer"
              >
                {s.num} · {s.title.split(' ').slice(-2).join(' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Stacked Glassmorphic Deck */}
        <div className="flex flex-col gap-10 sm:gap-14 pb-8">
          {SPACES.map((space, idx) => {
            const Icon = space.icon;
            return (
              <article
                key={space.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="sticky rounded-3xl overflow-hidden shadow-[0_-10px_50px_rgba(0,0,0,0.65),0_28px_70px_rgba(0,0,0,0.85)] border border-[#D4AF37]/30 backdrop-blur-2xl origin-top will-change-transform"
                style={{
                  top: `calc(82px + ${idx * 18}px)`,
                  background: space.bg,
                  transition: 'transform 0.12s linear, filter 0.12s linear',
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[420px] sm:min-h-[460px]">
                  {/* Image Side (6 cols) */}
                  <div className="lg:col-span-6 relative h-[220px] sm:h-[290px] lg:h-auto overflow-hidden bg-[#081210]">
                    <img
                      src={space.image}
                      srcSet={space.imageSrcSet}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      alt={space.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      style={{ filter: 'brightness(0.78) contrast(1.06)' }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(135deg, rgba(6,10,9,0.2) 0%, rgba(6,10,9,0.75) 100%)',
                      }}
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/68 backdrop-blur-md border border-white/15">
                      <span className="font-mono text-[10px] font-bold" style={{ color: space.accent }}>
                        {space.num} / 04
                      </span>
                      <span className="text-white/25">·</span>
                      <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#E6ECEA]">
                        {space.tag}
                      </span>
                    </div>
                  </div>

                  {/* Narrative Side (6 cols) */}
                  <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className="w-11 h-11 rounded-2xl flex items-center justify-center border"
                          style={{
                            background: 'rgba(255,255,255,0.04)',
                            borderColor: `${space.accent}55`,
                          }}
                        >
                          <Icon className="w-5 h-5" style={{ color: space.accent }} />
                        </div>
                        <span
                          className="font-cinzel text-5xl font-black leading-none select-none"
                          style={{ color: `${space.accent}1f` }}
                        >
                          {space.num}
                        </span>
                      </div>

                      <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-white leading-tight mb-3">
                        {space.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#CBD4D0] leading-relaxed mb-6">
                        {space.desc}
                      </p>

                      <ul className="space-y-2.5">
                        {space.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2.5 text-xs text-[#E6ECEA]">
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ background: space.accent }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                      <MagneticButton
                        onClick={() => {
                          audioManager.playScissorSnip();
                          onOpenBooking?.();
                        }}
                        className="btn-gold px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2"
                      >
                        <span>Book Visit</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                      <a
                        href={SALON_INFO.beaconsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-mono uppercase tracking-wider text-[#A6B0AC] hover:text-[#F4E295] transition-colors px-2"
                      >
                        Official Links ↗
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
