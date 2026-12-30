import React, { useEffect, useRef, useState } from 'react';
import { stylistsData, extendedTeamNote } from '../data/stylistsData';
import { Star, Calendar, Quote, Sparkles } from 'lucide-react';
import { audioManager } from '../utils/audioManager';
import { useTilt3D } from '../hooks/useTilt3D';

function useCardReveal(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('visible');
            observer.disconnect();
          }
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, delay);
    return () => clearTimeout(timer);
  }, [delay]);
  return ref;
}

function StylistCard({ stylist, delay = 0, onSelectStylist }) {
  const [showPhilosophy, setShowPhilosophy] = useState(false);
  const ref = useCardReveal(delay);
  const tilt = useTilt3D(5);

  return (
    <div ref={ref} className="reveal-grid-item h-full" style={{ transitionDelay: `${delay}ms` }}>
      <div
        {...tilt}
        onMouseEnter={() => setShowPhilosophy(true)}
        onMouseLeave={() => setShowPhilosophy(false)}
        onClick={() => setShowPhilosophy((v) => !v)}
        className="spotlight-card group flex flex-col h-full rounded-3xl overflow-hidden cursor-pointer border border-white/10 hover:border-[#D4AF37]/40"
        style={{ background: '#0a1211' }}
      >
        {/* Portrait */}
        <div className="relative overflow-hidden h-[250px] bg-[#101c1a]">
          <img
            src={stylist.avatar}
            alt={stylist.name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover object-top transition-transform duration-700"
            style={{
              filter: 'brightness(0.86)',
              transform: showPhilosophy ? 'scale(1.06)' : 'scale(1)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, #0a1211 0%, rgba(10,18,17,0.18) 50%, transparent 100%)',
            }}
          />

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
            <span className="px-2.5 py-1 rounded-full text-[9.5px] font-mono font-bold uppercase bg-[#0f3a34]/85 backdrop-blur-md border border-[#9CE2D5]/35 text-[#F4E295]">
              {stylist.experience}
            </span>
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full font-mono bg-black/75 border border-white/15">
              <Star className="w-2.5 h-2.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="text-[10px] font-semibold text-[#F4E295]">{stylist.rating}</span>
            </span>
          </div>

          {/* Philosophy Overlay (hover desktop / tap mobile) */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-300"
            style={{
              background: 'rgba(6,13,12,0.93)',
              backdropFilter: 'blur(8px)',
              opacity: showPhilosophy ? 1 : 0,
            }}
          >
            <Quote className="w-5 h-5 mb-2 text-[#D4AF37]/50" />
            <p className="font-cormorant italic text-sm leading-relaxed text-[#E9EEEB]">
              &ldquo;{stylist.philosophy}&rdquo;
            </p>
            {stylist.instagram && (
              <span className="mt-3 text-[10px] font-mono text-[#9CE2D5]">
                {stylist.instagram}
              </span>
            )}
          </div>

          <div className="absolute bottom-0 left-0 right-0 px-5 pb-3">
            <p className="text-[9px] uppercase tracking-[0.22em] font-mono font-semibold mb-0.5 text-[#D9929D]">
              {stylist.role}
            </p>
            <h3 className="font-cinzel text-base font-bold text-white leading-snug group-hover:text-[#F4E295] transition-colors">
              {stylist.name}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="relative z-10 p-5 sm:p-6 flex flex-col gap-4 flex-1">
          <div className="flex flex-wrap gap-1.5">
            {stylist.specialties.slice(0, 2).map((spec, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-full text-[9.5px] font-mono uppercase bg-white/5 border border-white/10 text-[#BFC8C4]"
              >
                {spec}
              </span>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-[#8C9893]">
            Signature — <span className="text-[#E6ECEA]">{stylist.signature}</span>
          </p>

          <button
            onClick={(e) => {
              e.stopPropagation();
              audioManager.playScissorSnip();
              onSelectStylist?.(stylist.id);
            }}
            className="mt-auto w-full rounded-xl font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 py-2.5 px-4 text-[10.5px] border border-[#D4AF37]/35 text-[#F4E295] hover:bg-[#D4AF37] hover:text-[#060808]"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book {stylist.name.split(' ')[0]}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MasterStylists({ onSelectStylist, onOpenBooking }) {
  const headerRef = useRef(null);
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stylists"
      className="w-full relative py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16"
      style={{ background: '#060908', borderTop: '1px solid rgba(212,175,55,0.14)' }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={headerRef} className="reveal-grid-item flex flex-col items-center text-center mb-12 sm:mb-16">
          <p className="text-[10px] uppercase tracking-[0.35em] font-mono font-semibold mb-3 text-[#D4AF37]">
            The People Behind the Craft
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-[46px] font-bold text-white mb-3">
            Astha <span className="gold-gradient-text">Artist Collective</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="font-cormorant italic text-lg sm:text-xl max-w-xl text-[#A6B0AC] leading-relaxed">
            Loved by Ahmedabad guests for patience, hygiene, and precision — hover or tap any artist to read their philosophy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {stylistsData.map((stylist, idx) => (
            <StylistCard
              key={stylist.id}
              stylist={stylist}
              delay={idx * 60}
              onSelectStylist={(id) => {
                onSelectStylist?.(id);
                onOpenBooking?.();
              }}
            />
          ))}
        </div>

        {/* Dedicated Care Specialists Strip */}
        <div className="mt-10 glass-panel rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-4 border border-[#9CE2D5]/18">
          <div className="flex items-center gap-3 text-left">
            <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0" />
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#9CE2D5]">
                Also Praised in Guest Reviews
              </p>
              <p className="text-xs sm:text-sm text-[#DCE2DF]">
                Our specialist treatment &amp; brow care team keeps every visit effortless.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {extendedTeamNote.map((member) => (
              <span
                key={member.name}
                className="px-3.5 py-1.5 rounded-full text-[10.5px] font-mono bg-[#0b1816] border border-white/10 text-[#F4E295]"
              >
                {member.name} <span className="text-[#8C9893]">· {member.craft}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
