import React from 'react';
import { useGSAPReveal } from '../hooks/useGSAPReveal';
import { Star, Quote, Award, CheckCircle } from 'lucide-react';
import { SALON_INFO } from '../data/salonInfo';
import { verifiedReviews, reviewTopicChips } from '../data/reviewsData';

const marqueeReviews = [...verifiedReviews, ...verifiedReviews];

export default function ReviewsPress() {
  const headerRef = useGSAPReveal('up', 0);
  const breakdownRef = useGSAPReveal('up', 0);
  const maxStars = Math.max(...SALON_INFO.ratings.starBreakdown.map((b) => b.count));

  return (
    <section
      className="w-full py-16 sm:py-24 lg:py-32"
      style={{
        background: '#060908',
        borderTop: '1px solid rgba(212,175,55,0.14)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-16 mb-10 sm:mb-14">
        <div ref={headerRef} className="flex flex-col items-center text-center">
          <p className="text-[10px] uppercase tracking-[0.38em] font-mono font-semibold mb-3 text-[#D4AF37]">
            Verified Guest Voices
          </p>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Loved Across <span className="gold-gradient-text">Shyamal &amp; Ahmedabad</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="font-cormorant italic text-base sm:text-xl max-w-xl text-[#A6B0AC] leading-relaxed">
            Rated {SALON_INFO.ratings.google} / 5 across {SALON_INFO.ratings.googleCount}+ Google reviews and {SALON_INFO.ratings.justdial} / 5 across {SALON_INFO.ratings.justdialCount} Justdial votes.
          </p>

          {/* Real Google Review Topic Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 max-w-3xl">
            {reviewTopicChips.map((chip) => (
              <span
                key={chip.label}
                className="px-3 py-1 rounded-full text-[10px] font-mono bg-[#0c1614] border border-white/10 text-[#CBD4D0]"
              >
                {chip.label} <span className="text-[#D4AF37] ml-1">{chip.count}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative mb-12 sm:mb-16 overflow-hidden">
        <div
          className="absolute left-0 top-0 bottom-0 z-10 w-10 sm:w-28 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #060908, transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 z-10 w-10 sm:w-28 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #060908, transparent)' }}
        />

        <div className="marquee-track gap-4 sm:gap-5 px-4 py-2 w-max">
          {marqueeReviews.map((rev, i) => (
            <div
              key={`${rev.name}-${i}`}
              className="glass-panel shrink-0 flex flex-col p-6 sm:p-7 rounded-3xl w-[285px] xs:w-[320px] sm:w-[360px]"
            >
              <div className="flex items-start justify-between mb-3">
                <Quote className="w-5 h-5 text-[#D4AF37]/30 shrink-0" />
                <div className="flex items-center gap-0.5">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
              </div>

              <p className="font-cormorant text-[15px] sm:text-base italic leading-relaxed mb-5 flex-1 text-[#E6ECEA]">
                &ldquo;{rev.text}&rdquo;
              </p>

              <div className="pt-3.5 flex items-center gap-3 border-t border-white/8">
                <div
                  className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-cinzel text-[11px] font-bold text-[#060808]"
                  style={{ background: 'linear-gradient(135deg, #F6E9A8, #D4AF37)' }}
                >
                  {rev.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-cinzel text-xs font-bold text-white truncate">
                      {rev.name}
                    </span>
                    <span className="flex items-center gap-1 shrink-0 text-[9px] font-mono text-emerald-400">
                      <CheckCircle className="w-2.5 h-2.5" />
                      Google
                    </span>
                  </div>
                  <p className="text-[10px] text-[#9CE2D5] font-mono truncate">{rev.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transparent Google Star Breakdown + Platform Recognition */}
      <div className="max-w-7xl mx-auto px-4 sm:px-10 lg:px-16">
        <div
          ref={breakdownRef}
          className="glass-panel p-6 sm:p-9 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Star Distribution Bars */}
          <div className="lg:col-span-6 space-y-2.5">
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-[10px] uppercase tracking-[0.28em] font-mono text-[#D4AF37] font-semibold">
                Google Rating Breakdown
              </span>
              <span className="font-mono text-xs text-[#A6B0AC]">
                {SALON_INFO.ratings.googleCount} total reviews
              </span>
            </div>
            {SALON_INFO.ratings.starBreakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-3 text-xs font-mono">
                <span className="w-8 text-[#CBD4D0] shrink-0">{row.stars} ★</span>
                <div className="flex-1 h-2 rounded-full bg-white/8 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(2, (row.count / maxStars) * 100)}%`,
                      background:
                        row.stars >= 4
                          ? 'linear-gradient(90deg, #1e6b5e, #D4AF37, #F4E295)'
                          : 'rgba(201,91,107,0.65)',
                    }}
                  />
                </div>
                <span className="w-10 text-right text-[#A6B0AC] shrink-0">{row.count}</span>
              </div>
            ))}
          </div>

          {/* Recognition Badges */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl p-5 bg-[#0b1514] border border-[#D4AF37]/25 flex flex-col gap-2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#D4AF37]/12 border border-[#D4AF37]/30">
                <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              </div>
              <span className="font-cinzel text-2xl font-bold text-white">
                {SALON_INFO.ratings.google} / 5.0
              </span>
              <span className="text-xs font-mono text-[#F4E295]">Google Verified</span>
              <span className="text-[11px] text-[#A6B0AC]">
                610 five-star ratings from Shyamal &amp; Jodhpur guests
              </span>
            </div>

            <div className="rounded-2xl p-5 bg-[#0b1514] border border-[#9CE2D5]/22 flex flex-col gap-2">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#0f3a34]/50 border border-[#9CE2D5]/30">
                <Award className="w-4 h-4 text-[#9CE2D5]" />
              </div>
              <span className="font-cinzel text-2xl font-bold text-white">
                {SALON_INFO.ratings.justdial} / 5.0
              </span>
              <span className="text-xs font-mono text-[#9CE2D5]">Justdial Rated</span>
              <span className="text-[11px] text-[#A6B0AC]">
                Backed by {SALON_INFO.ratings.justdialCount} community votes
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
