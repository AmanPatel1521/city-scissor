import React, { useState, useRef } from 'react';
import { lookbookTransformations } from '../data/lookbookData';
import { SlidersHorizontal, Scissors, MoveHorizontal } from 'lucide-react';
import { audioManager } from '../utils/audioManager';
import { useGSAPReveal } from '../hooks/useGSAPReveal';

export default function LookbookGallery({ onOpenBooking }) {
  const [activeTransIndex, setActiveTransIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [hasInteracted, setHasInteracted] = useState(false);
  const isDraggingRef = useRef(false);
  const sliderContainerRef = useRef(null);

  const headerRef = useGSAPReveal('up', 0);
  const currentTrans = lookbookTransformations[activeTransIndex];

  const handleMove = (clientX) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(4, Math.min(96, (x / rect.width) * 100));
    setSliderPos(percentage);
    if (!hasInteracted) setHasInteracted(true);
  };

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    handleMove(e.clientX);
  };
  const handlePointerMove = (e) => {
    if (isDraggingRef.current) handleMove(e.clientX);
  };
  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 5));
      setHasInteracted(true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 5));
      setHasInteracted(true);
    }
  };

  return (
    <section
      id="lookbook"
      className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16"
      style={{
        background: '#080e0d',
        borderTop: '1px solid rgba(212,175,55,0.14)',
        overflow: 'hidden',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="flex flex-col items-center text-center mb-10 sm:mb-14">
          <p className="text-[10px] uppercase tracking-[0.35em] font-mono font-semibold mb-3 text-[#D4AF37]">
            Transformations &amp; Lookbook
          </p>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            The Art of the <span className="emerald-gold-text">Glow-Up</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="font-cormorant italic text-base sm:text-xl max-w-xl text-[#A6B0AC] leading-relaxed">
            Drag the golden divider (or use left/right arrow keys) to compare before &amp; after transformations crafted at Astha Salon.
          </p>
        </div>

        {/* Transformation Tabs */}
        <div className="flex justify-start sm:justify-center mb-8 sm:mb-12 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0">
          <div className="inline-flex p-1.5 rounded-2xl gap-1.5 shrink-0 bg-[#0d1917] border border-white/10">
            {lookbookTransformations.map((trans, idx) => (
              <button
                key={trans.id}
                onClick={() => {
                  audioManager.playClick();
                  setActiveTransIndex(idx);
                  setSliderPos(50);
                  setHasInteracted(false);
                }}
                className="px-4 py-2 rounded-xl text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer shrink-0"
                style={
                  activeTransIndex === idx
                    ? {
                        background: 'linear-gradient(135deg, #F6E9A8, #D4AF37)',
                        color: '#060808',
                        fontWeight: 700,
                      }
                    : { color: '#A6B0AC', background: 'transparent' }
                }
              >
                {trans.title.split(' & ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Slider */}
        <div className="max-w-4xl mx-auto">
          <div
            ref={sliderContainerRef}
            role="slider"
            tabIndex={0}
            aria-label={`Before and after comparison for ${currentTrans.title}`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(sliderPos)}
            onKeyDown={handleKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="focus-ring-luxury relative w-full h-[320px] xs:h-[380px] sm:h-[500px] rounded-3xl overflow-hidden border border-[#D4AF37]/38 shadow-[0_30px_70px_rgba(0,0,0,0.75)] cursor-ew-resize select-none bg-[#0d1615]"
            style={{ touchAction: 'pan-y' }}
          >
            {/* After Image */}
            <img
              src={currentTrans.afterImg}
              alt={`${currentTrans.title} — After`}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
            <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 px-3 py-1.5 rounded-full bg-[#060908]/90 backdrop-blur-md border border-[#D4AF37]">
              <span className="text-[9px] font-bold text-[#F4E295] uppercase font-mono tracking-widest">
                After
              </span>
            </div>

            {/* Before Image Clipped */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img
                src={currentTrans.beforeImg}
                alt={`${currentTrans.title} — Before`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 px-3 py-1.5 rounded-full bg-[#060908]/90 backdrop-blur-md border border-white/20">
                <span className="text-[9px] font-semibold text-[#CBD4D0] uppercase font-mono tracking-widest">
                  Before
                </span>
              </div>
            </div>

            {/* Golden Divider Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-[#D4AF37] z-30 shadow-[0_0_18px_rgba(212,175,55,0.8)] pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#060a09] border-2 border-[#F4E295] shadow-[0_0_24px_rgba(212,175,55,0.7)] flex items-center justify-center text-[#F4E295]">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
            </div>

            {/* Drag Hint */}
            <div
              className="absolute inset-x-0 bottom-6 z-20 flex justify-center pointer-events-none transition-opacity duration-500"
              style={{ opacity: hasInteracted ? 0 : 1 }}
            >
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#060a09]/88 backdrop-blur-md border border-white/15">
                <MoveHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="text-[9.5px] font-mono text-[#E6ECEA] uppercase tracking-widest">
                  Drag to compare
                </span>
              </div>
            </div>
          </div>

          {/* Detail Panel */}
          <div className="glass-panel mt-5 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 p-5 sm:px-9 sm:py-7 rounded-2xl">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {currentTrans.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[9.5px] font-mono uppercase bg-[#0f3a34]/40 border border-[#9CE2D5]/25 text-[#9CE2D5]"
                  >
                    {tag}
                  </span>
                ))}
                <span className="text-[10px] font-mono text-[#A6B0AC]">
                  · {currentTrans.stylist} · {currentTrans.duration}
                </span>
              </div>
              <h3 className="font-cinzel text-lg font-bold text-white mb-1">
                {currentTrans.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#A6B0AC] leading-relaxed">
                {currentTrans.description}
              </p>
            </div>
            <button
              onClick={() => {
                audioManager.playScissorSnip();
                onOpenBooking?.();
              }}
              className="btn-gold w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap flex items-center justify-center gap-2.5 shrink-0"
            >
              <Scissors className="w-4 h-4 text-black shrink-0" />
              <span>Book This Look</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
