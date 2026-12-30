import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X, Volume2, VolumeX, Phone } from 'lucide-react';
import AsthaLogo from './AsthaLogo';
import MagneticButton from './MagneticButton';
import { SALON_INFO, isSalonOpenNow, getSalonLocalTime } from '../data/salonInfo';
import { audioManager } from '../utils/audioManager';

export default function Navbar({ onOpenBooking, isAudioActive, isAudioAwaiting = false, onToggleAudio }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(() => getSalonLocalTime());
  const [openNow, setOpenNow] = useState(() => isSalonOpenNow());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getSalonLocalTime());
      setOpenNow(isSalonOpenNow());
    }, 1000 * 30);
    return () => clearInterval(interval);
  }, []);

  const navLinks = [
    { label: 'RITUALS', href: '#services' },
    { label: 'THE JOURNEY', href: '#journey' },
    { label: 'APOTHECARY', href: '#apothecary' },
    { label: 'LOOKBOOK', href: '#lookbook' },
    { label: 'ARTISTS', href: '#stylists' },
    { label: 'LOCATION', href: '#location' },
  ];

  const handleNavClick = (href) => {
    setIsMobileMenuOpen(false);
    audioManager.playClick();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#060a09]/92 backdrop-blur-xl border-b border-[#D4AF37]/22 shadow-[0_12px_36px_rgba(0,0,0,0.8)] py-2.5'
          : 'bg-gradient-to-b from-[#060a09]/92 via-[#060a09]/65 to-transparent py-3.5 sm:py-4'
      }`}
    >
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            audioManager.playScissorSnip();
          }}
          className="flex items-center gap-3 group shrink-0"
          aria-label="Astha Salon Home"
        >
          <div className="group-hover:scale-105 transition-transform duration-300">
            <AsthaLogo className="w-9 h-9 sm:w-10 sm:h-10" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-cinzel text-sm sm:text-base font-bold tracking-wider text-white whitespace-nowrap">
              ASTHA <span className="gold-gradient-text">SALON</span>
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-[#9CE2D5]/80 uppercase font-mono whitespace-nowrap">
              Unisex Studio • Shyamal
            </span>
          </div>
        </a>

        {/* Right Menu Cluster */}
        <div className="flex items-center justify-end gap-2.5 sm:gap-3.5 lg:gap-4 shrink-0">
          <nav className="hidden xl:flex items-center gap-5" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-[11px] uppercase tracking-[0.15em] text-[#C8D0CC] hover:text-[#F4E295] transition-colors relative py-1 group font-medium whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-[#1e6b5e] to-[#D4AF37] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Live Status Pill on wide screens */}
          <div className="hidden 2xl:inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#0d1917] border border-[#D4AF37]/30 text-xs shrink-0">
            <span className="relative flex h-2 w-2 shrink-0 items-center justify-center">
              <span
                className={`animate-ping absolute inline-flex h-2 w-2 rounded-full opacity-75 ${
                  openNow ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  openNow ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
              />
            </span>
            <span className="font-mono text-[#F4E295] font-bold text-[10.5px] uppercase tracking-wider whitespace-nowrap">
              {openNow ? 'OPEN NOW' : 'OPENS 9:30 AM'}
            </span>
            <span className="text-white/20 text-[10px]">|</span>
            <span className="text-[#A6B0AC] font-mono text-[10.5px] whitespace-nowrap">
              {currentTime} IST
            </span>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              const active = onToggleAudio();
              if (active) audioManager.playScissorSnip(1.05);
            }}
            className={`relative w-10 h-10 rounded-full border transition-all flex items-center justify-center cursor-pointer shrink-0 ${
              isAudioActive
                ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F4E295] shadow-[0_0_15px_rgba(212,175,55,0.28)]'
                : 'border-white/10 bg-white/5 text-[#A6B0AC] hover:text-white hover:border-white/25'
            }`}
            title={
              !isAudioActive
                ? 'Enable sound'
                : isAudioAwaiting
                ? 'Tap to start lounge audio'
                : 'Mute sound'
            }
            aria-label={
              !isAudioActive
                ? 'Enable sound'
                : isAudioAwaiting
                ? 'Tap to start lounge audio'
                : 'Mute sound'
            }
          >
            {isAudioActive ? (
              <Volume2 className="w-4 h-4 text-[#D4AF37]" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
            {isAudioActive && isAudioAwaiting && (
              <span
                aria-hidden="true"
                className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#F4E295] border border-[#060808] animate-pulse"
              />
            )}
          </button>

          {/* Reserve Slot CTA */}
          <MagneticButton
            onClick={() => {
              audioManager.playClick();
              onOpenBooking();
            }}
            className="hidden sm:inline-flex btn-gold px-5 py-2.5 rounded-full text-[11px] font-bold tracking-wider uppercase items-center gap-2 cursor-pointer shrink-0"
          >
            <Calendar className="w-3.5 h-3.5 text-black shrink-0" />
            <span>Book Visit</span>
          </MagneticButton>

          {/* Mobile / Tablet Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-xl bg-[#0e1a18] border border-white/10 text-white cursor-pointer min-w-[42px] min-h-[42px] flex items-center justify-center"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-[#060a09]/98 backdrop-blur-2xl border-b border-[#D4AF37]/25 px-6 py-6 space-y-4 shadow-[0_24px_60px_rgba(0,0,0,0.95)]">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-xs uppercase tracking-widest text-[#DCE2DF] hover:text-[#F4E295] py-3 border-b border-white/5 font-mono flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[#D4AF37] text-[10px]">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="btn-gold w-full py-3.5 rounded-full text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4 text-black" />
              <span>Book Your Visit</span>
            </button>

            <a
              href={`tel:${SALON_INFO.phoneRaw}`}
              className="w-full py-3 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 border border-[#D4AF37]/35 text-[#F4E295] bg-[#0f3a34]/25"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call {SALON_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
