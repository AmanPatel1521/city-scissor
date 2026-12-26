import React, { useEffect, useRef, useState } from 'react';
import { Star, Clock, Sparkles, Award } from 'lucide-react';
import { SALON_INFO } from '../data/salonInfo';
import { useTilt3D } from '../hooks/useTilt3D';

function AnimatedCounter({ value, decimals = 0, suffix = '' }) {
  const [display, setDisplay] = useState(value);
  const ref = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true;
          const start = performance.now();
          const duration = 900;
          const tick = (now) => {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplay(value * eased);
            if (t < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toLocaleString('en-IN');

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

const metrics = [
  {
    icon: Star,
    value: SALON_INFO.ratings.google,
    decimals: 1,
    suffix: ' / 5.0',
    subtitle: `${SALON_INFO.ratings.googleCount}+ Google Reviews`,
    accent: '#D4AF37',
    note: '610 Five-Star Ratings',
  },
  {
    icon: Award,
    value: SALON_INFO.ratings.justdial,
    decimals: 1,
    suffix: ' / 5.0',
    subtitle: `${SALON_INFO.ratings.justdialCount} Justdial Votes`,
    accent: '#9CE2D5',
    note: 'Trusted Across Shyamal',
  },
  {
    icon: Clock,
    value: 7,
    decimals: 0,
    suffix: ' Days Open',
    subtitle: '9:30 AM – 9:00 PM Daily',
    accent: '#D4AF37',
    note: 'Mon through Sun',
  },
  {
    icon: Sparkles,
    value: 48,
    decimals: 0,
    suffix: '+ Formulas',
    subtitle: 'Authentic Studio Retail',
    accent: '#D9929D',
    note: 'Olaplex · L’Oréal · Skeyndor',
  },
];

function MetricCard({ m }) {
  const Icon = m.icon;
  const tilt = useTilt3D(4);
  return (
    <div
      {...tilt}
      className="spotlight-card flex flex-col items-center justify-center text-center px-3 sm:px-8 py-8 sm:py-14 group border border-white/5"
      style={{ background: '#091110' }}
    >
      <div
        className="relative z-10 w-11 h-11 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-3 sm:mb-5 group-hover:scale-110 transition-transform duration-300 shrink-0"
        style={{
          background: 'rgba(15,58,52,0.32)',
          border: `1px solid ${m.accent}55`,
        }}
      >
        <Icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: m.accent }} />
      </div>
      <div className="relative z-10 font-cinzel text-white font-bold text-lg sm:text-2xl mb-1 group-hover:text-[#F4E295] transition-colors">
        <AnimatedCounter value={m.value} decimals={m.decimals} suffix={m.suffix} />
      </div>
      <div className="relative z-10 text-[11px] sm:text-sm font-medium text-[#CBD4D0] leading-tight">
        {m.subtitle}
      </div>
      <div className="relative z-10 text-[9.5px] sm:text-[10.5px] font-mono uppercase tracking-wider text-[#778580] mt-1.5">
        {m.note}
      </div>
    </div>
  );
}

export default function TrustMetricsStrip() {
  return (
    <section
      className="w-full relative z-10 py-12 sm:py-20 px-3 sm:px-6 lg:px-8"
      style={{ background: '#060908' }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-3xl overflow-hidden"
          style={{
            background: 'rgba(212,175,55,0.14)',
            border: '1px solid rgba(212,175,55,0.22)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
          }}
        >
          {metrics.map((m) => (
            <MetricCard key={m.subtitle} m={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
