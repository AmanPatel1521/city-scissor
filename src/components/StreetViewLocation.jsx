import React, { useState, useRef, useEffect } from 'react';
import { useGSAPReveal } from '../hooks/useGSAPReveal';
import { MapPin, ExternalLink, Clock, Navigation, Phone, Layers } from 'lucide-react';
import { SALON_INFO, isSalonOpenNow } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';

export default function StreetViewLocation() {
  const headerRef = useGSAPReveal('up', 0);
  const [loadMap, setLoadMap] = useState(false);
  const [openNow] = useState(() => isSalonOpenNow());
  const mapContainerRef = useRef(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(mapContainerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="location"
      className="w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-10 lg:px-16"
      style={{
        background: '#080e0d',
        borderTop: '1px solid rgba(212,175,55,0.14)',
        overflow: 'hidden',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#0d1c19] border border-[#D4AF37]/30 text-[10.5px] uppercase tracking-[0.22em] font-mono font-semibold mb-4 text-[#D4AF37]">
            <MapPin className="w-3.5 h-3.5" />
            <span>Visit Our Sanctuary</span>
          </div>

          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Shangrila Arcade, <span className="gold-gradient-text">Shyamal</span>
          </h2>
          <div className="gold-rule mb-4" />
          <p className="text-xs sm:text-sm max-w-xl text-center leading-relaxed text-[#A6B0AC]">
            {SALON_INFO.address.line1}, {SALON_INFO.address.line2}, {SALON_INFO.address.locality}.
          </p>
          <p className="text-[11px] font-mono text-[#9CE2D5] mt-2">
            Plus Code: {SALON_INFO.address.plusCode}
          </p>
        </div>

        <div className="flex justify-center mb-7">
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[11px] font-mono bg-[#0d1917] border border-[#D4AF37]/28 text-[#F4E295]">
            <Layers className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Interactive Dark Map</span>
            <span className="text-white/20">·</span>
            <span className={openNow ? 'text-emerald-400' : 'text-amber-300'}>
              {openNow ? 'Open until 9:00 PM' : 'Opens 9:30 AM'}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Map Window (8 cols) */}
          <div className="lg:col-span-8">
            <div
              ref={mapContainerRef}
              className="relative w-full rounded-3xl overflow-hidden bg-[#0a1211] shadow-2xl h-[340px] sm:h-[460px] border border-[#D4AF37]/30"
            >
              <div className="absolute inset-0 w-full h-full bg-[#060908]">
                {loadMap ? (
                  <iframe
                    title="Aastha Unisex Salon location map at Shangrila Arcade, Shyamal, Ahmedabad"
                    src={SALON_INFO.mapEmbedUrl}
                    className="w-full h-full border-0"
                    style={{
                      filter:
                        'grayscale(1) invert(0.92) hue-rotate(155deg) brightness(0.76) contrast(1.08) saturate(0.75)',
                    }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-[#A6B0AC] gap-3">
                    <MapPin className="w-8 h-8 text-[#D4AF37] animate-pulse" />
                    <p className="text-[11px] font-mono uppercase tracking-widest text-[#F4E295]">
                      Loading Shangrila Arcade Map…
                    </p>
                  </div>
                )}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ boxShadow: 'inset 0 0 48px rgba(6,9,8,0.95)' }}
                />
              </div>

              {/* Studio Location Overlay Card */}
              <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 z-20 flex items-center gap-3 p-3 sm:px-4 sm:py-3 rounded-2xl pointer-events-none max-w-[calc(100%-1.5rem)] glass-panel">
                <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#D4AF37]/50 shrink-0 bg-[#0b1816] flex items-center justify-center p-1">
                  <img
                    src="/aastha-salon-logo.svg"
                    alt="Aastha Salon Emblem"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-white text-[11px] sm:text-xs font-bold font-cinzel truncate">
                    AASTHA UNISEX SALON ({SALON_INFO.gujaratiName})
                  </p>
                  <p className="text-[9.5px] sm:text-[10.5px] font-mono truncate text-[#F4E295]">
                    Shop 9, Shangrila Arcade, Anand Nagar Rd
                  </p>
                </div>
              </div>

              {/* Directions Button */}
              <div className="absolute top-3 right-3 sm:top-5 sm:right-5 z-30">
                <a
                  href={SALON_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => audioManager.playClick()}
                  className="btn-gold inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Panel: Transit, Hours & Popular Times (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="glass-panel flex flex-col h-full gap-5 p-5 sm:p-7 rounded-3xl">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase tracking-[0.26em] font-mono font-semibold text-[#D4AF37]">
                    Drive Times
                  </span>
                  <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
                </div>
                <div className="flex flex-col gap-2">
                  {SALON_INFO.transitBenchmarks.map((b) => (
                    <div
                      key={b.from}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs bg-[#0c1615] border border-white/6"
                    >
                      <span className="font-medium text-[#E6ECEA]">{b.from}</span>
                      <div className="flex items-center gap-2.5 font-mono">
                        <span className="text-[10px] text-[#8C9893]">{b.dist}</span>
                        <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-[#D4AF37]/14 text-[#F4E295] border border-[#D4AF37]/25">
                          {b.time}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Times Mini Bar Chart */}
              <div className="pt-3 border-t border-white/8">
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-[10px] uppercase tracking-[0.22em] font-mono text-[#9CE2D5]">
                    Popular Times
                  </span>
                  <span className="text-[9.5px] font-mono text-[#A6B0AC]">Peak ~ 7 PM</span>
                </div>
                <div className="flex items-end gap-2 h-14 px-1">
                  {SALON_INFO.popularTimes.map((bar) => (
                    <div key={bar.label} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full rounded-t-md transition-all"
                        style={{
                          height: `${Math.round(bar.load * 0.42)}px`,
                          background: bar.peak
                            ? 'linear-gradient(180deg, #F4E295, #C95B6B)'
                            : 'linear-gradient(180deg, #1e6b5e, #0f3a34)',
                        }}
                      />
                      <span className="text-[8.5px] font-mono text-[#8C9893]">{bar.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hours & Call */}
              <div className="mt-auto pt-3 border-t border-white/8 flex flex-col gap-2.5 text-xs">
                <div className="flex items-center gap-2.5 text-[#E6ECEA]">
                  <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>{SALON_INFO.hours.label}</span>
                </div>
                <a
                  href={`tel:${SALON_INFO.phoneRaw}`}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#0f3a34]/45 border border-[#D4AF37]/30 text-[#F4E295] font-mono text-xs font-semibold hover:bg-[#13463e] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
