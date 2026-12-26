import React, { useState, useEffect, useRef } from 'react';
import { Clock, ChevronRight, Star, Sparkles, ShieldCheck } from 'lucide-react';
import { serviceCategories, servicesData } from '../data/servicesData';
import { audioManager } from '../utils/audioManager';
import { useGSAPReveal } from '../hooks/useGSAPReveal';
import { useTilt3D } from '../hooks/useTilt3D';
import { animate, stagger } from 'animejs';

// Local fast WebP transformation previews mapped to service categories
const CATEGORY_PREVIEW_MAP = {
  haircut: { image: '/images/bob_after.webp', label: 'Precision Cut Preview' },
  color: { image: '/images/balayage_after.webp', label: 'Blonde & Balayage Glow' },
  treatments: { image: '/images/botox_after.webp', label: 'Bluetox Mirror Finish' },
  grooming: { image: '/images/fade_haircut_after.webp', label: 'Clean Fade & Beard' },
  skin: { image: '/images/botox_after.webp', label: 'Clinical Radiance Care' },
};

function ServiceCard({ service, cardRef, onSelectService, onOpenBooking, onHoverStart, onHoverEnd }) {
  const tilt = useTilt3D(4);
  return (
    <div
      ref={cardRef}
      className="service-card-wrapper h-full flex flex-col will-change-transform"
    >
      <div
        {...tilt}
        onMouseEnter={() => onHoverStart?.(service)}
        onMouseLeave={() => onHoverEnd?.()}
        className="spotlight-card sheen-card group flex flex-col flex-1 h-full rounded-2xl overflow-hidden relative"
        style={
          service.featured
            ? {
                background: 'linear-gradient(145deg, #0f1e1c 0%, #090e0d 100%)',
                border: '1px solid rgba(212,175,55,0.34)',
                boxShadow: '0 0 28px rgba(15,58,52,0.25)',
              }
            : {
                background: '#0a1110',
                border: '1px solid rgba(255,255,255,0.08)',
              }
        }
      >
        {/* Top Bar */}
        <div
          className="relative z-10 flex items-center justify-between px-4 sm:px-6 py-2.5 border-b shrink-0"
          style={
            service.featured
              ? { background: 'rgba(212,175,55,0.08)', borderColor: 'rgba(212,175,55,0.2)' }
              : { background: 'rgba(255,255,255,0.02)', borderColor: 'rgba(255,255,255,0.05)' }
          }
        >
          {service.featured ? (
            <div className="flex items-center gap-2">
              <Star className="w-2.5 h-2.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="text-[10px] uppercase tracking-[0.22em] font-mono font-bold text-[#F4E295]">
                Signature Pick
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2 opacity-70">
              <Sparkles className="w-2.5 h-2.5 text-[#9CE2D5]" />
              <span className="text-[10px] uppercase tracking-[0.2em] font-mono text-[#A6B0AC]">
                Studio Ritual
              </span>
            </div>
          )}
          <span className="px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase whitespace-nowrap bg-[#D4AF37]/12 border border-[#D4AF37]/28 text-[#F4E295]">
            {service.badge}
          </span>
        </div>

        <div className="relative z-10 flex flex-col flex-1 p-5 sm:p-7">
          <div className="flex items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-[#CBD4D0]">
              <Clock className="w-2.5 h-2.5 text-[#D4AF37]" />
              {service.duration}
            </span>
            <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase bg-[#0f3a34]/35 border border-[#9CE2D5]/20 text-[#9CE2D5]">
              {service.gender}
            </span>
          </div>

          <h3 className="font-cinzel text-lg sm:text-xl font-bold text-white mb-2 leading-snug group-hover:text-[#F4E295] transition-colors">
            {service.title}
          </h3>

          <p className="text-[13px] leading-relaxed mb-5 text-[#A6B0AC] min-h-[42px]">
            {service.subtitle}
          </p>

          <ul className="space-y-2 mb-6 flex-1">
            {service.includes.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[12px] text-[#BFC8C4]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0 mt-1.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-4 flex items-center justify-between gap-3 border-t border-white/8">
            <div>
              <p className="text-[9px] uppercase font-mono tracking-widest text-[#778580] mb-0.5">
                {service.priceNote}
              </p>
              <p className="font-cinzel text-xl sm:text-2xl font-bold text-white leading-none">
                ₹{service.price.toLocaleString('en-IN')}
                <span className="text-xs font-sans font-normal text-[#A6B0AC] ml-1">+</span>
              </p>
            </div>
            <button
              onClick={() => {
                audioManager.playScissorSnip();
                onSelectService?.(service.id);
                onOpenBooking?.(service.id);
              }}
              className="btn-gold shrink-0 flex items-center gap-1.5 rounded-full font-bold uppercase tracking-wider px-5 py-2.5 text-[10.5px]"
            >
              <span>Reserve</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServicesAtelier({ onSelectService, onOpenBooking }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [preview, setPreview] = useState(null);
  const [canPeek, setCanPeek] = useState(false);
  const peekRef = useRef(null);
  const headerRef = useGSAPReveal('up', 0);
  const gridRef = useRef(null);
  const cardRefs = useRef([]);
  cardRefs.current = [];

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanPeek(fine && !reduced);
  }, []);

  const addToRefs = (el) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  const filtered =
    activeCategory === 'all'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const cards = cardRefs.current;
    if (!cards.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cards.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = 'none';
      });
      return;
    }

    try {
      animate(cards, {
        translateY: [24, 0],
        opacity: [0.35, 1],
        scale: [0.985, 1],
        delay: stagger(45, { start: 10 }),
        ease: 'outExpo',
        duration: 500,
      });
    } catch {}
  }, [activeCategory, filtered.length]);

  const handleGridMove = (e) => {
    if (!canPeek || !peekRef.current) return;
    const x = e.clientX + 26;
    const y = e.clientY - 110;
    peekRef.current.style.transform = `translate3d(${Math.min(x, window.innerWidth - 190)}px, ${Math.max(80, y)}px, 0) rotate(2deg)`;
  };

  return (
    <section
      id="services"
      onMouseMove={canPeek ? handleGridMove : undefined}
      onMouseLeave={canPeek ? () => setPreview(null) : undefined}
      className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16 relative"
      style={{
        background: '#060a09',
        borderTop: '1px solid rgba(212,175,55,0.14)',
      }}
    >
      {/* Floating Arched Cursor-Peek Preview (Desktop pointer-fine only) */}
      {canPeek && (
        <div
          ref={peekRef}
          aria-hidden="true"
          className="fixed top-0 left-0 z-40 pointer-events-none w-[160px] aspect-[3/4] arch-frame-sm overflow-hidden border border-[#F4E295]/55 shadow-[0_24px_60px_rgba(0,0,0,0.85)] bg-[#0b1514] transition-opacity duration-200"
          style={{
            opacity: preview ? 1 : 0,
            transform: 'translate3d(-999px, -999px, 0)',
          }}
        >
          {preview && (
            <>
              <img
                src={preview.image}
                alt=""
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(6,10,9,0.92) 0%, transparent 55%)',
                }}
              />
              <span className="absolute bottom-3 left-2 right-2 text-center text-[9px] font-mono uppercase tracking-wider text-[#F4E295]">
                {preview.label}
              </span>
            </>
          )}
        </div>
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-8 sm:mb-12">
          <p className="text-[10px] uppercase tracking-[0.35em] font-mono font-semibold text-[#D4AF37] mb-3">
            Everything Under One Roof
          </p>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-[46px] font-bold text-white mb-3">
            Aastha <span className="gold-gradient-text">Services Menu</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="font-cormorant italic text-base sm:text-xl max-w-xl text-[#A6B0AC] leading-relaxed">
            Blonde &amp; balayage, Bluetox &amp; Nanoplastia smoothing, creative haircuts, beard sculpting, clinical facials, brows &amp; nail care.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0d1d1a] border border-emerald-500/30 text-[11px] font-mono text-emerald-200/90">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span>Upfront consultation quote before every treatment &amp; sensitive-skin patch care</span>
          </div>
        </div>

        {/* Category Filter Track */}
        <div className="flex items-center sm:justify-center gap-2 mb-10 sm:mb-14 overflow-x-auto no-scrollbar py-2 -mx-4 px-4 sm:mx-0 sm:flex-wrap">
          {serviceCategories.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => {
                audioManager.playClick();
                setActiveCategory(id);
              }}
              className="rounded-full font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 px-5 py-2.5 text-[10.5px]"
              style={
                activeCategory === id
                  ? {
                      background: 'linear-gradient(135deg, #F6E9A8, #D4AF37)',
                      color: '#060808',
                      fontWeight: 700,
                      boxShadow: '0 0 18px rgba(212,175,55,0.3)',
                    }
                  : {
                      background: '#0d1615',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: '#A6B0AC',
                    }
              }
            >
              {label}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((service) => (
            <ServiceCard
              key={service.id}
              cardRef={addToRefs}
              service={service}
              onSelectService={onSelectService}
              onOpenBooking={onOpenBooking}
              onHoverStart={(s) => {
                if (!canPeek) return;
                const mapped = CATEGORY_PREVIEW_MAP[s.category];
                if (mapped) setPreview(mapped);
              }}
              onHoverEnd={() => setPreview(null)}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="font-cormorant italic text-base sm:text-lg mb-4 text-[#8C9893]">
            Final pricing varies by hair length &amp; density — always confirmed before we begin.
          </p>
          <button
            onClick={() => {
              audioManager.playClick();
              onOpenBooking?.();
            }}
            className="btn-outline-gold inline-flex items-center gap-2 rounded-full font-bold uppercase tracking-widest px-7 py-3 text-[10.5px]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Book Free Consultation</span>
          </button>
        </div>
      </div>
    </section>
  );
}
