import React from 'react';
import { useGSAPReveal } from '../hooks/useGSAPReveal';
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle, Globe, ArrowRight, Scissors } from 'lucide-react';
import AsthaLogo from './AsthaLogo';
import MagneticButton from './MagneticButton';
import { SALON_INFO } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';

const instaImages = [
  '/images/balayage_after.webp',
  '/images/bob_after.webp',
  '/images/botox_after.webp',
  '/images/fade_haircut_after.webp',
  'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&fm=webp&w=240&h=240&q=68',
  'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&fm=webp&w=240&h=240&q=68',
];

export default function Footer({ onOpenBooking }) {
  const ctaRef = useGSAPReveal('up', 0);
  const gridRef = useGSAPReveal('up', 0);

  return (
    <footer
      className="bg-[#040706] text-[#98A4A0]"
      style={{ borderTop: '1px solid rgba(212,175,55,0.2)' }}
    >
      {/* CTA Strip */}
      <div
        ref={ctaRef}
        style={{
          borderBottom: '1px solid rgba(212,175,55,0.12)',
          background:
            'radial-gradient(ellipse at center, rgba(15,58,52,0.32) 0%, rgba(4,7,6,0.9) 70%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 py-14 sm:py-20 text-center">
          <p className="text-[10px] uppercase tracking-[0.38em] font-mono font-semibold mb-3 text-[#D4AF37]">
            Begin Your Transformation
          </p>
          <h2 className="font-cinzel text-2xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Ready for Your <span className="emerald-gold-text">Glow-Up?</span>
          </h2>
          <p className="font-cormorant italic text-base sm:text-xl mb-8 max-w-xl mx-auto leading-relaxed text-[#A6B0AC]">
            Visit {SALON_INFO.name} at Shangrila Arcade on 100 Feet Anand Nagar Road near Shyamal. Open every day from 9:30 AM to 9:00 PM.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 w-full max-w-xs sm:max-w-none mx-auto">
            <MagneticButton
              onClick={() => {
                audioManager.playScissorSnip();
                onOpenBooking?.();
              }}
              className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest"
            >
              <Scissors className="w-4 h-4 text-black" />
              <span>Book Your Chair</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="btn-outline-gold w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-widest"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>Call {SALON_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div ref={gridRef} className="pt-14 pb-24 sm:pb-12 px-5 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
            {/* Brand */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <AsthaLogo className="w-10 h-10" />
                <div>
                  <span className="font-cinzel text-lg font-bold text-white tracking-wider block leading-none">
                    ASTHA <span className="gold-gradient-text">SALON</span>
                  </span>
                  <span className="text-[10px] text-[#9CE2D5] font-mono">
                    {SALON_INFO.gujaratiName}
                  </span>
                </div>
              </div>
              <div className="w-12 h-px bg-gradient-to-r from-[#D4AF37]/60 to-transparent" />
              <p className="text-xs leading-relaxed text-[#98A4A0]">
                {SALON_INFO.tagline} in Shyamal, Ahmedabad. Haircuts, Blonde &amp; Balayage, Bluetox, Nanoplastia, Beard Grooming, Skin &amp; Authentic Retail Apothecary.
              </p>
              <div className="flex items-center gap-2.5">
                {[
                  { href: SALON_INFO.instagramUrl, Icon: Instagram, label: 'Instagram' },
                  { href: `https://wa.me/${SALON_INFO.whatsappNumber}`, Icon: MessageCircle, label: 'WhatsApp' },
                  { href: SALON_INFO.beaconsUrl, Icon: Globe, label: 'Beacons Link Hub' },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Astha Salon ${label}`}
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#0d1816] border border-white/10 text-[#A6B0AC] hover:text-[#F4E295] hover:border-[#D4AF37]/45 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Studio Contact */}
            <div className="flex flex-col gap-3">
              <h4 className="font-cinzel text-xs font-bold text-white uppercase tracking-wider mb-1">
                Shyamal Studio
              </h4>
              <div className="flex items-start gap-2.5 text-xs">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#D4AF37]" />
                <span className="leading-relaxed text-[#CBD4D0]">
                  {SALON_INFO.address.line1},<br />
                  {SALON_INFO.address.line2},<br />
                  {SALON_INFO.address.locality}
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Phone className="w-4 h-4 shrink-0 text-[#D4AF37]" />
                <a href={`tel:${SALON_INFO.phoneRaw}`} className="text-[#CBD4D0] hover:text-[#F4E295]">
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Mail className="w-4 h-4 shrink-0 text-[#D4AF37]" />
                <a
                  href={`mailto:${SALON_INFO.email}`}
                  className="text-[#CBD4D0] hover:text-[#F4E295] truncate"
                >
                  {SALON_INFO.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-xs pt-1">
                <Clock className="w-4 h-4 shrink-0 mt-0.5 text-[#D4AF37]" />
                <div>
                  <p className="text-white font-medium">Mon – Sun: 9:30 AM – 9 PM</p>
                  <p className="text-[#9CE2D5]">Open all 7 days</p>
                </div>
              </div>
            </div>

            {/* Rituals */}
            <div className="flex flex-col gap-2.5">
              <h4 className="font-cinzel text-xs font-bold text-white uppercase tracking-wider mb-1">
                Signature Rituals
              </h4>
              {[
                'Creative Bob Cut',
                'Blonde & Balayage',
                'Bluetox Frizz Control',
                'Nanoplastia & Protein',
                'Beard Grooming & Massage',
                'Skeyndor & Jeannot Skin',
              ].map((item) => (
                <a
                  key={item}
                  href="#services"
                  className="flex items-center gap-2 text-xs text-[#CBD4D0] hover:text-[#F4E295] transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60 shrink-0" />
                  {item}
                </a>
              ))}
            </div>

            {/* Instagram Wall */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h4 className="font-cinzel text-xs font-bold text-white uppercase tracking-wider">
                  {SALON_INFO.instagramHandle}
                </h4>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {instaImages.map((img, i) => (
                  <a
                    key={i}
                    href={SALON_INFO.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block rounded-xl overflow-hidden group aspect-square border border-white/8"
                  >
                    <img
                      src={img}
                      alt={`Astha Salon look ${i + 1}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      style={{ filter: 'brightness(0.75)' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/45">
                      <Instagram className="w-4 h-4 text-white" />
                    </div>
                  </a>
                ))}
              </div>
              <button
                onClick={() => {
                  audioManager.playScissorSnip();
                  onOpenBooking?.();
                }}
                className="btn-gold w-full py-2.5 rounded-xl text-[10.5px] font-bold uppercase tracking-wider mt-1"
              >
                Reserve a Chair
              </button>
            </div>
          </div>

          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#778580]"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <p>© {new Date().getFullYear()} {SALON_INFO.legalName} ({SALON_INFO.name}). All rights reserved.</p>
            <div className="flex items-center gap-4 font-mono">
              <span className="text-[#F4E295]">{SALON_INFO.ratings.google} ★ Google ({SALON_INFO.ratings.googleCount}+)</span>
              <span className="text-[#9CE2D5]">{SALON_INFO.ratings.justdial} ★ Justdial</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
