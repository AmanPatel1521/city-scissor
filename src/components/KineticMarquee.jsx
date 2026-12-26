import React from 'react';

const ITEMS = [
  'BLONDE & BALAYAGE STUDIO',
  'BLUETOX MIRROR SHINE',
  'NANOPLASTIA SMOOTHING',
  'CREATIVE BOB GEOMETRY',
  'OLAPLEX BOND SCIENCE',
  'L’ORÉAL PROFESSIONNEL',
  'SKEYNDOR & JEANNOT SKIN',
  'NASHI ARGAN APOTHECARY',
  'BEARD ARCHITECTURE',
  'SHANGRILA ARCADE • SHYAMAL',
];

export default function KineticMarquee() {
  const row = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      className="w-full relative overflow-hidden py-4 sm:py-5 select-none"
      style={{
        background: 'linear-gradient(90deg, #060908 0%, #0b1c19 50%, #060908 100%)',
        borderTop: '1px solid rgba(212,175,55,0.2)',
        borderBottom: '1px solid rgba(212,175,55,0.2)',
      }}
    >
      <div className="marquee-track-fast flex items-center gap-8 sm:gap-12 whitespace-nowrap w-max">
        {row.map((item, i) => (
          <div key={i} className="inline-flex items-center gap-8 sm:gap-12">
            <span
              className={`font-cinzel text-xs sm:text-sm tracking-[0.28em] font-semibold transition-colors ${
                i % 2 === 0 ? 'text-[#F4E295]/90' : 'text-white/55'
              }`}
            >
              {item}
            </span>
            <span
              className="w-1.5 h-1.5 rotate-45 shrink-0"
              style={{
                background: i % 3 === 0 ? '#C95B6B' : '#D4AF37',
                boxShadow: '0 0 8px rgba(212,175,55,0.45)',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
