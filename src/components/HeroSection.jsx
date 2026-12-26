import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Scissors, ArrowRight, Star, Sparkles } from 'lucide-react';
import AasthaLogo from './AasthaLogo';
import MagneticButton from './MagneticButton';
import { SALON_INFO, isSalonOpenNow } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';
import { useTilt3D } from '../hooks/useTilt3D';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onOpenBooking, onExploreServices }) {
  const container = useRef(null);
  const word1Ref = useRef([]);
  const word2Ref = useRef([]);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const crestRef = useRef(null);
  const quoteRef = useRef(null);
  const proofRef = useRef(null);
  const bg1Ref = useRef(null);
  const bg2Ref = useRef(null);
  const archRef = useRef(null);
  const crestTilt = useTilt3D(6);
  const [openNow, setOpenNow] = useState(() => isSalonOpenNow());

  useEffect(() => {
    const id = setInterval(() => setOpenNow(isSalonOpenNow()), 60000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const isMobile = window.innerWidth < 768;

      gsap.to(bg1Ref.current, {
        scale: 1.12,
        duration: 8,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });
      gsap.to(bg2Ref.current, {
        scale: 1.16,
        rotation: 8,
        duration: 11,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
      });

      gsap.set(
        [
          crestRef.current,
          ...word1Ref.current,
          ...word2Ref.current,
          subtitleRef.current,
          quoteRef.current,
          proofRef.current,
          buttonsRef.current,
        ],
        { opacity: 1, y: 0, x: 0 }
      );

      if (isMobile) return;

      gsap.to(bg1Ref.current, {
        y: 180,
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(bg2Ref.current, {
        y: -140,
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(archRef.current, {
        y: 65,
        scale: 1.04,
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0 });
      tl.from(crestRef.current, { y: -12, duration: 0.45 })
        .from(
          word1Ref.current,
          { y: (i) => (i % 2 === 0 ? -18 : 18), duration: 0.5, stagger: 0.03 },
          '-=0.35'
        )
        .from(
          word2Ref.current,
          { y: (i) => (i % 2 === 0 ? 18 : -18), duration: 0.5, stagger: 0.03 },
          '-=0.4'
        )
        .from(subtitleRef.current, { y: 10, duration: 0.4 }, '-=0.3')
        .from(quoteRef.current, { y: 10, duration: 0.4 }, '-=0.3')
        .from(buttonsRef.current, { y: 10, duration: 0.4 }, '-=0.25')
        .from(proofRef.current, { y: 8, duration: 0.35 }, '-=0.2');
    },
    { scope: container }
  );

  const word1 = 'AASTHA';
  const word2 = 'SALON';

  return (
    <section
      ref={container}
      className="w-full relative min-h-[100svh] flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-10 sm:pt-22 sm:pb-12 text-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 25%, rgba(15,58,52,0.42) 0%, rgba(6,8,8,1) 66%)',
      }}
    >
      {/* Atmospheric Emerald / Gold Orbs & Architectural Archway Backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={bg1Ref}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[720px] rounded-full blur-[170px]"
          style={{ background: 'rgba(19, 78, 70, 0.34)' }}
        />
        <div
          ref={bg2Ref}
          className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[160px]"
          style={{ background: 'rgba(212, 175, 55, 0.11)' }}
        />

        {/* Monumental Arched Sanctuary Portal echoing Shangrila Arcade doorway */}
        <div
          ref={archRef}
          aria-hidden="true"
          className="hidden sm:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[46%] w-[min(78vw,660px)] h-[min(82vh,760px)] arch-frame border border-[#D4AF37]/20 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(19,70,62,0.12) 0%, rgba(6,8,8,0.02) 60%, transparent 100%)',
            boxShadow: 'inset 0 1px 0 rgba(244,226,149,0.22)',
          }}
        >
          <div className="absolute inset-4 arch-frame border border-[#9CE2D5]/10" />
        </div>

        {/* Fine Architectural Grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(244,226,149,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(156,226,213,0.04) 1px, transparent 1px)',
            backgroundSize: '88px 88px',
            maskImage:
              'linear-gradient(to bottom, transparent, black 22%, black 78%, transparent)',
          }}
        />

        {/* Subtle Gujarati Heritage Watermark */}
        <p
          aria-hidden="true"
          className="absolute left-1/2 top-[28%] -translate-x-1/2 text-[clamp(3rem,11vw,9rem)] font-bold tracking-widest text-[#D4AF37]/[0.035] whitespace-nowrap select-none"
        >
          {SALON_INFO.gujaratiName}
        </p>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center justify-center text-center my-auto w-full">
        {/* 1. Location & Live Open Pill */}
        <div
          ref={crestRef}
          {...crestTilt}
          className="inline-flex items-center gap-2.5 pill-status bg-[#0b1715]/90 border border-[#D4AF37]/38 shadow-[0_0_28px_rgba(15,58,52,0.45)] mb-6 sm:mb-8 max-w-[94vw] transition-transform"
        >
          <AasthaLogo className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" glow={false} />
          <span className="text-[9.5px] xs:text-[10px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.22em] text-[#F4E295] font-mono font-semibold truncate sm:whitespace-normal">
            {SALON_INFO.address.badge}
          </span>
          <span className="hidden xs:inline-flex items-center gap-1.5 pl-2 border-l border-white/15 text-[9.5px] font-mono">
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                openNow ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
            />
            <span className={openNow ? 'text-emerald-300' : 'text-amber-300'}>
              {openNow ? 'OPEN' : '9:30 AM'}
            </span>
          </span>
        </div>

        {/* 2. Monumental Kinetic Title */}
        <div className="relative w-full mb-4 sm:mb-6 text-center flex flex-col items-center justify-center px-2">
          <h1 className="font-cinzel text-4xl xs:text-5xl sm:text-6xl md:text-7xl lg:text-[7.2rem] font-black tracking-tight select-none py-1 text-center mx-auto leading-[0.98]">
            <span className="inline-block mr-2.5 sm:mr-6 whitespace-nowrap">
              {word1.split('').map((char, index) => (
                <span
                  key={index}
                  ref={(el) => (word1Ref.current[index] = el)}
                  className="inline-block text-white hover:text-[#9CE2D5] transition-colors duration-300"
                >
                  {char}
                </span>
              ))}
            </span>
            <span className="inline-block whitespace-nowrap">
              {word2.split('').map((char, index) => (
                <span
                  key={index}
                  ref={(el) => (word2Ref.current[index] = el)}
                  className="inline-block gold-gradient-text"
                >
                  {char}
                </span>
              ))}
            </span>
          </h1>

          <p
            ref={subtitleRef}
            className="text-[10px] xs:text-[10.5px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.4em] text-[#D9929D] font-mono mt-3 font-semibold text-center mx-auto flex items-center gap-2"
          >
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>{SALON_INFO.tagline}</span>
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          </p>
        </div>

        {/* 3. Signature Brand Quote */}
        <p
          ref={quoteRef}
          className="font-cormorant text-lg xs:text-xl sm:text-2xl md:text-[26px] italic text-[#DCE2DF] max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed font-light text-center px-4"
        >
          &ldquo;{SALON_INFO.subTagline}&rdquo;
        </p>

        {/* 4. Centered Luxury CTAs */}
        <div
          ref={buttonsRef}
          className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 mx-auto w-full max-w-[320px] sm:max-w-none px-2 mb-6 sm:mb-7"
        >
          <MagneticButton
            onClick={() => {
              audioManager.playScissorSnip();
              onOpenBooking();
            }}
            className="btn-gold pill-large w-full sm:w-[290px] font-bold tracking-wider sm:tracking-widest uppercase cursor-pointer shadow-2xl flex items-center justify-center gap-2.5 text-xs sm:text-sm"
          >
            <Scissors className="w-4 h-4 text-black shrink-0" />
            <span>Reserve Chair</span>
          </MagneticButton>

          <MagneticButton
            onClick={() => {
              audioManager.playClick();
              onExploreServices?.();
            }}
            className="btn-outline-gold pill-large w-full sm:w-[290px] font-semibold tracking-wider sm:tracking-widest uppercase cursor-pointer flex items-center justify-center gap-2.5 text-xs sm:text-sm"
          >
            <span>Explore Rituals</span>
            <ArrowRight className="w-4 h-4 text-[#D4AF37] shrink-0" />
          </MagneticButton>
        </div>

        {/* 5. Live Social Proof Micro-Strip */}
        <div
          ref={proofRef}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] font-mono"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d1816]/85 border border-white/10">
            <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span className="text-white font-bold">{SALON_INFO.ratings.google}</span>
            <span className="text-[#A6B0AC]">Google ({SALON_INFO.ratings.googleCount}+)</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0d1816]/85 border border-white/10">
            <Star className="w-3.5 h-3.5 fill-[#9CE2D5] text-[#9CE2D5]" />
            <span className="text-white font-bold">{SALON_INFO.ratings.justdial}</span>
            <span className="text-[#A6B0AC]">Justdial ({SALON_INFO.ratings.justdialCount} votes)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
