import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Scissors, Droplets, ShieldCheck, ArrowRight } from 'lucide-react';
import { audioManager } from '../utils/audioManager';
import { useGSAPReveal } from '../hooks/useGSAPReveal';

const CHAPTERS = [
  {
    id: '01',
    act: 'Act I',
    title: 'Listening & Hair Diagnosis',
    subtitle: 'Before a single scissor opens, we study face shape, porosity, and your real daily routine.',
    detail:
      'Every appointment at Shangrila Arcade begins with an unhurried consultation and transparent price quote upfront — zero surprises, pure clarity.',
    metrics: [
      { label: 'Focus', value: 'Bone Structure' },
      { label: 'Promise', value: 'Upfront Quote' },
    ],
    accent: '#1e6b5e',
    glow: 'rgba(30, 107, 94, 0.28)',
    image: '/images/bob_before.webp',
    icon: ShieldCheck,
    caption: 'Bespoke Consultation · Shyamal Studio',
  },
  {
    id: '02',
    act: 'Act II',
    title: 'Architectural Cut & Grooming',
    subtitle: 'Creative bobs, layered silhouettes, clean fades, and crisp beard symmetry built to grow out gracefully.',
    detail:
      'Crafted by Mrugesh Shishangiya, Bharat, and Sagar with disciplined precision cutting, relaxing hair washes, and hot-towel beard line-ups.',
    metrics: [
      { label: 'Specialty', value: 'Creative Bob' },
      { label: 'Men’s Bar', value: 'Beard Sculpt' },
    ],
    accent: '#D4AF37',
    glow: 'rgba(212, 175, 55, 0.25)',
    image: '/images/bob_after.webp',
    icon: Scissors,
    caption: 'Creative Geometry · Precision Finish',
  },
  {
    id: '03',
    act: 'Act III',
    title: 'Blonde, Balayage & Bluetox Alchemy',
    subtitle: 'Frizz leaves. Luminous shine stays. Dimensional colour backed by bond-care science.',
    detail:
      'From sun-lit balayage with L’Oréal Professionnel to Bluetox and Nanoplastia smoothing rituals, every step is explained clearly while keeping hair resilient.',
    metrics: [
      { label: 'Formulas', value: 'Olaplex & L’Oréal' },
      { label: 'Result', value: 'Mirror Shine' },
    ],
    accent: '#C95B6B',
    glow: 'rgba(201, 91, 107, 0.24)',
    image: '/images/balayage_after.webp',
    icon: Droplets,
    caption: 'Signature Balayage & Bluetox Craft',
  },
  {
    id: '04',
    act: 'Act IV',
    title: 'The Glow-Up & Homecare Ritual',
    subtitle: 'Walk out camera-ready — paired with authentic apothecary care tailored to Ahmedabad’s climate.',
    detail:
      'Extend your salon shine at home with genuine Olaplex, Nashi Argan, Biotop, OSiS+, Skeyndor, and Jeannot Ceuticals stocked right inside our studio.',
    metrics: [
      { label: 'Apothecary', value: '48+ Originals' },
      { label: 'Open Daily', value: '9:30 AM – 9 PM' },
    ],
    accent: '#F4E295',
    glow: 'rgba(244, 226, 149, 0.22)',
    image: '/images/botox_after.webp',
    icon: Sparkles,
    caption: 'Glass-Shine Finale · Lasting Care',
  },
];

export default function ScrollytellingJourney({ onOpenBooking }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef([]);
  const headerRef = useGSAPReveal('up', 0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.stepIndex);
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.1,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const jumpToChapter = (idx) => {
    audioManager.playClick();
    setActiveIdx(idx);
    const el = stepRefs.current[idx];
    if (el && window.innerWidth >= 1024) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const active = CHAPTERS[activeIdx];
  const ActiveIcon = active.icon;

  return (
    <section
      id="journey"
      className="w-full relative py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16"
      style={{
        background:
          'radial-gradient(ellipse at 20% 25%, rgba(15,58,52,0.22) 0%, transparent 50%), #060908',
        borderTop: '1px solid rgba(212,175,55,0.14)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-12 lg:mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0d1a18] border border-[#D4AF37]/30 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-mono font-semibold text-[#F4E295] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            The Astha Ritual
          </span>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Four Acts of a <span className="emerald-gold-text">Glow-Up</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="font-cormorant italic text-base sm:text-xl max-w-xl text-[#A6B0AC] leading-relaxed">
            Scroll through how every chair visit unfolds — from quiet diagnosis to luminous finish.
          </p>
        </div>

        {/* Mobile Interactive Story Switcher (Ultra-fast, no pinning jitter) */}
        <div className="lg:hidden space-y-5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4">
            {CHAPTERS.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => jumpToChapter(idx)}
                className="px-4 py-2 rounded-full text-[10.5px] font-mono font-bold uppercase tracking-wider whitespace-nowrap shrink-0 transition-all cursor-pointer"
                style={
                  activeIdx === idx
                    ? {
                        background: 'linear-gradient(135deg, #F6E9A8, #D4AF37)',
                        color: '#060808',
                        boxShadow: '0 0 18px rgba(212,175,55,0.35)',
                      }
                    : {
                        background: '#0d1615',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#A6B0AC',
                      }
                }
              >
                {ch.id} · {ch.act}
              </button>
            ))}
          </div>

          {/* Mobile Arched Visual Card */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#D4AF37]/25">
            <div className="relative h-[280px] xs:h-[320px] overflow-hidden bg-[#0a1210]">
              <img
                key={active.image}
                src={active.image}
                alt={active.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, rgba(6,9,8,0.92) 5%, ${active.glow} 48%, transparent 100%)`,
                }}
              />
              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#D4AF37]/35">
                <ActiveIcon className="w-3.5 h-3.5 text-[#F4E295]" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#F4E295]">
                  {active.id} / 04 · {active.act}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-cinzel text-xl font-bold text-white leading-snug mb-1">
                  {active.title}
                </p>
                <p className="text-[11px] font-mono text-[#D4AF37]">{active.caption}</p>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <p className="font-cormorant italic text-lg text-[#F6EFE0] leading-snug">
                {active.subtitle}
              </p>
              <p className="text-xs sm:text-sm text-[#A6B0AC] leading-relaxed">{active.detail}</p>
              <div className="grid grid-cols-2 gap-3 pt-1">
                {active.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-[#0a1412] border border-white/8"
                  >
                    <p className="text-[9px] font-mono uppercase tracking-widest text-[#778580]">
                      {m.label}
                    </p>
                    <p className="text-xs font-semibold text-[#F4E295] mt-0.5">{m.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Scrollytelling Split Stage */}
        <div className="hidden lg:grid grid-cols-12 gap-14 items-start relative">
          {/* Left Sticky Morphing Archway Stage (5 cols) */}
          <div className="col-span-5 sticky top-28">
            <div className="relative mx-auto max-w-md">
              {/* Ambient Glow Halo reacting to Active Act */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full blur-3xl transition-colors duration-700 pointer-events-none"
                style={{ background: active.glow }}
              />

              {/* Signature Architectural Archway Frame */}
              <div className="relative arch-frame overflow-hidden border border-[#D4AF37]/40 bg-[#0b1312] shadow-[0_30px_80px_rgba(0,0,0,0.85)] aspect-[3/4]">
                {CHAPTERS.map((ch, idx) => (
                  <img
                    key={ch.id}
                    src={ch.image}
                    alt={ch.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out"
                    style={{
                      opacity: idx === activeIdx ? 1 : 0,
                      transform: idx === activeIdx ? 'scale(1.02)' : 'scale(1.09)',
                    }}
                  />
                ))}

                {/* Arch Overlay Gradient */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(6,9,8,0.92) 0%, rgba(6,9,8,0.22) 42%, rgba(6,9,8,0.3) 100%)',
                  }}
                />

                {/* Inner Gold Hairline Arch */}
                <div className="absolute inset-3 arch-frame border border-[#F4E295]/22 pointer-events-none" />

                {/* Top Floating Chapter Counter */}
                <div className="absolute top-10 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-[#D4AF37]/40">
                  <ActiveIcon className="w-3.5 h-3.5 text-[#F4E295]" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#F4E295] whitespace-nowrap">
                    {active.id} / 04
                  </span>
                </div>

                {/* Bottom Stage Caption */}
                <div className="absolute bottom-7 left-7 right-7 text-center">
                  <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4AF37] mb-1">
                    {active.act}
                  </p>
                  <h3 className="font-cinzel text-2xl font-bold text-white leading-tight mb-2">
                    {active.title}
                  </h3>
                  <p className="text-[11px] font-mono text-[#A6B0AC]">{active.caption}</p>
                </div>
              </div>

              {/* Chapter Dot Progress Rail */}
              <div className="flex items-center justify-center gap-3 mt-6">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    onClick={() => jumpToChapter(idx)}
                    aria-label={`Jump to ${ch.act}: ${ch.title}`}
                    className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      width: idx === activeIdx ? '36px' : '12px',
                      background:
                        idx === activeIdx
                          ? 'linear-gradient(90deg, #F4E295, #D4AF37)'
                          : 'rgba(255,255,255,0.18)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Narrative Scroll Steps (7 cols) */}
          <div className="col-span-7 flex flex-col gap-10 py-6">
            {CHAPTERS.map((ch, idx) => {
              const Icon = ch.icon;
              const isActive = idx === activeIdx;
              return (
                <article
                  key={ch.id}
                  data-step-index={idx}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIdx(idx)}
                  className="p-8 xl:p-10 rounded-3xl transition-all duration-500 cursor-pointer min-h-[270px] flex flex-col justify-between"
                  style={{
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(16,32,29,0.92) 0%, rgba(10,16,15,0.96) 100%)'
                      : 'rgba(11,16,15,0.45)',
                    border: isActive
                      ? '1px solid rgba(212,175,55,0.48)'
                      : '1px solid rgba(255,255,255,0.06)',
                    opacity: isActive ? 1 : 0.45,
                    transform: isActive ? 'translateX(0) scale(1)' : 'translateX(10px) scale(0.98)',
                    boxShadow: isActive ? `0 24px 60px rgba(0,0,0,0.6), 0 0 40px ${ch.glow}` : 'none',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center border"
                          style={{
                            background: 'rgba(212,175,55,0.1)',
                            borderColor: 'rgba(212,175,55,0.35)',
                          }}
                        >
                          <Icon className="w-5 h-5 text-[#F4E295]" />
                        </div>
                        <span className="text-xs font-mono uppercase tracking-[0.28em] text-[#D4AF37]">
                          {ch.act}
                        </span>
                      </div>
                      <span
                        className="font-cinzel text-4xl font-bold select-none"
                        style={{ color: isActive ? 'rgba(212,175,55,0.28)' : 'rgba(255,255,255,0.06)' }}
                      >
                        {ch.id}
                      </span>
                    </div>

                    <h3 className="font-cinzel text-2xl xl:text-3xl font-bold text-white mb-3">
                      {ch.title}
                    </h3>
                    <p className="font-cormorant italic text-xl text-[#F4E295]/90 leading-snug mb-3">
                      {ch.subtitle}
                    </p>
                    <p className="text-sm text-[#A6B0AC] leading-relaxed">{ch.detail}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-6 mt-6 border-t border-white/8">
                    <div className="flex items-center gap-6">
                      {ch.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="text-[9px] font-mono uppercase tracking-widest text-[#778580]">
                            {m.label}
                          </p>
                          <p className="text-xs font-semibold text-white mt-0.5">{m.value}</p>
                        </div>
                      ))}
                    </div>

                    {idx === CHAPTERS.length - 1 && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          audioManager.playScissorSnip();
                          onOpenBooking?.();
                        }}
                        className="btn-gold px-5 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-2"
                      >
                        <span>Begin Act I</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
