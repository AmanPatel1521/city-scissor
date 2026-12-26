import React, { useState } from 'react';
import { useGSAPReveal } from '../hooks/useGSAPReveal';
import { Sparkles, Droplets, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react';
import { SALON_INFO } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';

const SPACES = [
  {
    id: 'floor',
    label: 'Styling Floor',
    title: 'Main Archway Styling Floor',
    caption: 'Tall vertical backlit mirrors, deep emerald walls & sculpted chairs bathed in warm gold.',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80',
    badge: 'Shangrila Arcade · Ground Floor',
  },
  {
    id: 'wash',
    label: 'Wash & Spa',
    title: 'Reclining Hair-Wash & Bluetox Lounge',
    caption: 'Peaceful reclining basins crafted for deep-conditioning masks, Nanoplastia rinses & head massage.',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    badge: 'Relaxation Zone',
  },
  {
    id: 'skin',
    label: 'Skin & Brow',
    title: 'Private Facial & Brow Suite',
    caption: 'Calm, hygienic room dedicated to Skeyndor & Jeannot clinical facials and gentle brow artistry.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80',
    badge: 'Private Sanctuary',
  },
  {
    id: 'retail',
    label: 'Apothecary',
    title: 'Illuminated Retail Care Wall',
    caption: 'Curated genuine homecare from Olaplex, Nashi Argan, Biotop, L’Oréal Pro, OSiS+ & Skeyndor.',
    image: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=80',
    badge: '48+ Authentic Formulas',
  },
];

const pillars = [
  {
    icon: Sparkles,
    title: 'Arched Modern Sanctuary',
    desc: 'Black-framed arched glass doors, emerald accent walls, and calm lighting right on Anand Nagar Road.',
  },
  {
    icon: Droplets,
    title: 'Salon-Grade Purity',
    desc: 'Authentic Olaplex, L’Oréal Pro, Biotop & Nashi formulas — open for guests to verify anytime.',
  },
  {
    icon: ShoppingBag,
    title: 'Complete Unisex Care',
    desc: 'Haircuts, Blonde & Balayage, Bluetox, beard grooming, clinical facials, mani-pedi & brows under one roof.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest & Hygienic',
    desc: 'Sanitised tools, polite care, patch-test guidance for sensitive skin, and transparent quotes upfront.',
  },
];

export default function VIPTourExperience({ onOpenBooking }) {
  const [activeSpace, setActiveSpace] = useState(0);
  const leftRef = useGSAPReveal('left', 0);
  const rightRef = useGSAPReveal('right', 0);
  const space = SPACES[activeSpace];

  return (
    <section
      id="vip-experience"
      className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16"
      style={{
        background: '#080e0d',
        borderTop: '1px solid rgba(212,175,55,0.14)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Left: Interactive Studio Space Switcher */}
          <div ref={leftRef} className="space-y-4">
            <div className="rounded-3xl overflow-hidden relative h-[300px] xs:h-[360px] sm:h-[460px] bg-[#0b1514] border border-[#D4AF37]/28 shadow-[0_24px_70px_rgba(0,0,0,0.7)]">
              {SPACES.map((s, idx) => (
                <img
                  key={s.id}
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                  style={{
                    opacity: idx === activeSpace ? 1 : 0,
                    transform: idx === activeSpace ? 'scale(1.01)' : 'scale(1.07)',
                    filter: 'brightness(0.76) contrast(1.06)',
                  }}
                />
              ))}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(6,10,9,0.92) 0%, rgba(15,58,52,0.18) 50%, transparent 100%)',
                }}
              />

              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-[#D4AF37]/40">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#F4E295]">
                  {space.badge}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 glass-panel rounded-2xl p-4">
                <p className="font-cinzel text-sm sm:text-base font-bold text-white mb-1">
                  {space.title}
                </p>
                <p className="text-[11px] sm:text-xs text-[#CBD4D0] leading-relaxed">
                  {space.caption}
                </p>
              </div>
            </div>

            {/* Space Switcher Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SPACES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => {
                    audioManager.playClick();
                    setActiveSpace(idx);
                  }}
                  className="py-2.5 px-3 rounded-xl text-[10.5px] font-mono uppercase tracking-wider cursor-pointer transition-all"
                  style={
                    idx === activeSpace
                      ? {
                          background: 'linear-gradient(135deg, #F6E9A8, #D4AF37)',
                          color: '#060808',
                          fontWeight: 700,
                        }
                      : {
                          background: '#0d1716',
                          border: '1px solid rgba(255,255,255,0.08)',
                          color: '#A6B0AC',
                        }
                  }
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Sanctuary Pillars */}
          <div ref={rightRef} className="flex flex-col gap-6 sm:gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] font-mono font-semibold mb-3 text-[#D4AF37]">
                Inside Shangrila Arcade
              </p>
              <div className="pl-4 mb-4 border-l-2 border-[#D4AF37]/55">
                <h2 className="font-cinzel text-2xl sm:text-4xl font-bold text-white leading-tight">
                  Step In for the Luxury,<br />
                  <span className="emerald-gold-text">Stay for the Glow-Up</span>
                </h2>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#A6B0AC]">
                Located on the ground floor of Shangrila Arcade along 100 Feet Anand Nagar Road near Shyamal Cross Road — designed as a welcoming, hygienic sanctuary for families, professionals, and style connoisseurs alike.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pillars.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="glass-panel flex flex-col gap-3 p-5 rounded-2xl border border-white/8 hover:border-[#D4AF37]/35 transition-colors group"
                  >
                    <div className="flex items-start justify-between">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#0f3a34]/45 border border-[#D4AF37]/25">
                        <Icon className="w-4 h-4 text-[#F4E295]" />
                      </div>
                      <span className="font-cinzel text-2xl font-bold text-[#D4AF37]/15 select-none">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="font-cinzel text-sm font-bold text-white group-hover:text-[#F4E295] transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[#A6B0AC]">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => {
                  audioManager.playScissorSnip();
                  onOpenBooking?.();
                }}
                className="btn-gold px-8 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-widest inline-flex items-center gap-2.5"
              >
                <span>Reserve Your Visit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={SALON_INFO.beaconsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold px-6 py-3.5 rounded-full text-[11px] font-semibold uppercase tracking-widest inline-flex items-center gap-2"
              >
                <span>Official Links</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
