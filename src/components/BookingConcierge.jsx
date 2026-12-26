import React, { useState, useEffect, useMemo } from 'react';
import { servicesData, serviceCategories } from '../data/servicesData';
import { stylistsData } from '../data/stylistsData';
import { SALON_INFO } from '../data/salonInfo';
import {
  X,
  Check,
  Scissors,
  Sparkles,
  Download,
  Phone,
  ChevronRight,
  ArrowLeft,
  FileText,
  AlertCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import AasthaLogo from './AasthaLogo';
import { audioManager } from '../utils/audioManager';

function buildUpcomingDays(count = 7) {
  const days = [];
  const weekdayFmt = new Intl.DateTimeFormat('en-IN', { weekday: 'short' });
  const dayMonthFmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short' });
  const now = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const shortDate = dayMonthFmt.format(d);
    const wd = weekdayFmt.format(d);
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : wd;
    days.push({
      label,
      shortDate,
      full: i <= 1 ? `${label}, ${wd} ${shortDate}` : `${wd}, ${shortDate}`,
      isoDate: d,
    });
  }
  return days;
}

export default function BookingConcierge({
  isOpen,
  onClose,
  preselectedServiceId,
  preselectedStylistId,
}) {
  const upcomingDays = useMemo(() => buildUpcomingDays(7), []);
  const [step, setStep] = useState(1);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState('all');

  const [selectedServices, setSelectedServices] = useState(
    preselectedServiceId ? [preselectedServiceId] : ['hc-creative-bob']
  );
  const [selectedStylist, setSelectedStylist] = useState(preselectedStylistId || 'any');
  const [selectedDate, setSelectedDate] = useState(upcomingDays[1]?.full || 'Tomorrow');
  const [selectedTime, setSelectedTime] = useState('04:30 PM');

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [stylingNotes, setStylingNotes] = useState('');
  const [silentAppointment, setSilentAppointment] = useState(false);
  const [sensitiveSkinNote, setSensitiveSkinNote] = useState(false);
  const [formError, setFormError] = useState('');
  const [bookingPassCode, setBookingPassCode] = useState('');

  // Sync preselected values and reset flow whenever modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setBookingPassCode('');
      if (preselectedServiceId && servicesData.some((s) => s.id === preselectedServiceId)) {
        setSelectedServices([preselectedServiceId]);
      }
      if (preselectedStylistId) {
        setSelectedStylist(preselectedStylistId);
      }
      setFormError('');
    }
  }, [isOpen, preselectedServiceId, preselectedStylistId]);

  // Escape key closes modal
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredServices =
    activeCategoryFilter === 'all'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategoryFilter);

  const handleToggleService = (id) => {
    audioManager.playClick();
    setSelectedServices((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((s) => s !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const chosenServices = servicesData.filter((s) => selectedServices.includes(s.id));
  const totalPrice = chosenServices.reduce((acc, curr) => acc + curr.price, 0);
  const chosenStylistObj = stylistsData.find((st) => st.id === selectedStylist);

  const handleDownloadCalendar = () => {
    audioManager.playClick();
    const matchedDay = upcomingDays.find((d) => d.full === selectedDate) || upcomingDays[1];
    const startDt = new Date(matchedDay.isoDate);
    const match = selectedTime.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (match) {
      let hour = parseInt(match[1], 10);
      const minute = parseInt(match[2], 10);
      const ampm = match[3].toUpperCase();
      if (ampm === 'PM' && hour !== 12) hour += 12;
      if (ampm === 'AM' && hour === 12) hour = 0;
      startDt.setHours(hour, minute, 0, 0);
    }
    const endDt = new Date(startDt.getTime() + 60 * 60 * 1000);
    const fmt = (d) =>
      `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;

    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Aastha Unisex Salon//Shyamal Ahmedabad//EN
BEGIN:VEVENT
UID:${bookingPassCode}@asthasalon.in
DTSTAMP:${fmt(new Date())}
DTSTART:${fmt(startDt)}
DTEND:${fmt(endDt)}
SUMMARY:Appointment at Aastha Salon (Shangrila Arcade)
DESCRIPTION:Rituals: ${chosenServices.map((s) => s.title).join(', ')}. Artist: ${
      chosenStylistObj ? chosenStylistObj.name : 'First Available Artist'
    }. Ref: ${bookingPassCode}
LOCATION:${SALON_INFO.address.line1}, ${SALON_INFO.address.line2}, ${SALON_INFO.address.locality}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `AasthaSalon-Appointment-${bookingPassCode}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleFinalizeBooking = (e) => {
    if (e) e.preventDefault();
    if (!guestName.trim() || guestPhone.replace(/\D/g, '').length < 8) {
      setFormError('Please enter your full name and a valid phone number to confirm your request.');
      return;
    }

    setFormError('');
    audioManager.playScissorSnip(1.1);
    const passCode = `AS-SHY-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingPassCode(passCode);
    setStep(5);

    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#F4E295', '#1e6b5e', '#C95B6B', '#FFFFFF'],
      });
    } catch {}
  };

  const timeSlots = [
    { period: 'Morning (09:30 AM – 01:00 PM)', slots: ['09:45 AM', '10:30 AM', '11:30 AM', '12:15 PM'] },
    { period: 'Afternoon (01:00 PM – 05:00 PM)', slots: ['01:30 PM', '02:30 PM', '03:30 PM', '04:30 PM'] },
    { period: 'Evening (05:00 PM – 09:00 PM)', slots: ['05:30 PM', '06:30 PM', '07:30 PM', '08:15 PM'] },
  ];

  const whatsappText = encodeURIComponent(
    `Hello Aastha Salon! I have requested an appointment.\nPass Code: ${bookingPassCode}\nName: ${guestName}\nRituals: ${chosenServices
      .map((s) => s.title)
      .join(', ')}\nArtist: ${
      chosenStylistObj ? chosenStylistObj.name : 'First Available Artist'
    }\nPreferred Slot: ${selectedDate} at ${selectedTime}${
      sensitiveSkinNote ? '\nNote: Sensitive skin patch check requested.' : ''
    }${silentAppointment ? '\nNote: Quiet appointment preferred.' : ''}${
      stylingNotes ? `\nHair/Skin Notes: ${stylingNotes}` : ''
    }`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/85 backdrop-blur-2xl overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Aastha Salon Booking Concierge"
    >
      <div className="animate-fade-modal relative w-full max-w-5xl rounded-2xl sm:rounded-3xl bg-[#091110] border border-[#D4AF37]/42 shadow-[0_30px_100px_rgba(0,0,0,0.98)] overflow-hidden my-auto flex flex-col max-h-[96svh] sm:max-h-[92vh]">
        {/* Header Bar */}
        <div className="px-5 sm:px-8 py-4 sm:py-5 bg-[#0d1917] border-b border-[#D4AF37]/25 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <AasthaLogo className="w-8 h-8 sm:w-9 sm:h-9" glow={false} />
            <div>
              <h3 className="font-cinzel text-sm sm:text-lg font-bold text-white tracking-wide">
                Aastha Booking Concierge
              </h3>
              <span className="text-[10.5px] sm:text-xs text-[#F4E295] font-mono whitespace-nowrap">
                Shangrila Arcade · 9:30 AM–9 PM
              </span>
            </div>
          </div>

          {step < 5 && (
            <div className="hidden md:flex items-center gap-2 font-mono text-[11px]">
              {['01 Rituals', '02 Artist', '03 Slot', '04 Guest'].map((label, i) => {
                const idx = i + 1;
                return (
                  <React.Fragment key={label}>
                    <span
                      className={`px-3 py-1 rounded-full font-bold transition-all ${
                        step === idx
                          ? 'bg-[#D4AF37] text-[#060808]'
                          : step > idx
                          ? 'text-[#F4E295] bg-[#0f3a34]/50'
                          : 'bg-white/5 text-[#8C9893]'
                      }`}
                    >
                      {label}
                    </span>
                    {i < 3 && <span className="text-white/15">/</span>}
                  </React.Fragment>
                );
              })}
            </div>
          )}

          <button
            onClick={() => {
              audioManager.playClick();
              onClose();
            }}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[#CBD4D0] hover:text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close booking concierge"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mobile Step Progress */}
        {step < 5 && (
          <div className="md:hidden px-4 py-2.5 bg-[#0b1514] border-b border-white/5 flex flex-col gap-1.5 shrink-0">
            <div className="flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#D4AF37] font-bold">Step {step} of 4</span>
              <span className="text-[#CBD4D0]">
                {step === 1 ? 'Rituals' : step === 2 ? 'Artist' : step === 3 ? 'Schedule' : 'Guest'}
              </span>
            </div>
            <div className="w-full h-1 bg-[#132220] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#1e6b5e] via-[#D4AF37] to-[#F4E295] transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {step < 5 ? (
          <div className="flex flex-col flex-1 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto flex-1 divide-y lg:divide-y-0 lg:divide-x divide-[#D4AF37]/18">
              {/* Left Workspace */}
              <div className="lg:col-span-7 p-4 sm:p-8 space-y-5 overflow-y-auto max-h-[58vh] lg:max-h-[70vh]">
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-cinzel text-xl font-bold text-white mb-1">
                        Select Your Rituals
                      </h4>
                      <p className="text-xs sm:text-sm text-[#A6B0AC]">
                        Estimated starting prices shown below — exact quote confirmed upfront in studio.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                      {serviceCategories.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => {
                            audioManager.playClick();
                            setActiveCategoryFilter(tab.id);
                          }}
                          className={`px-3.5 py-2 rounded-full text-[10.5px] font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                            activeCategoryFilter === tab.id
                              ? 'bg-[#D4AF37] text-[#060808] font-bold'
                              : 'bg-[#0e1a18] text-[#A6B0AC] border border-white/8'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-3">
                      {filteredServices.map((s) => {
                        const isChecked = selectedServices.includes(s.id);
                        return (
                          <div
                            key={s.id}
                            role="button"
                            tabIndex={0}
                            onClick={() => handleToggleService(s.id)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                handleToggleService(s.id);
                              }
                            }}
                            className={`p-4 rounded-2xl border cursor-pointer transition-all focus-ring-luxury flex items-center justify-between gap-3 ${
                              isChecked
                                ? 'bg-[#112421] border-[#D4AF37] shadow-[0_0_16px_rgba(212,175,55,0.16)]'
                                : 'bg-[#0c1615] border-white/10 hover:border-[#D4AF37]/35'
                            }`}
                          >
                            <div className="flex items-start gap-3.5 min-w-0">
                              <div
                                className={`w-5 h-5 rounded-md border flex items-center justify-center mt-0.5 shrink-0 ${
                                  isChecked
                                    ? 'bg-[#D4AF37] border-[#D4AF37]'
                                    : 'border-white/30 bg-white/5'
                                }`}
                              >
                                {isChecked && <Check className="w-3.5 h-3.5 text-black stroke-[3]" />}
                              </div>
                              <div className="min-w-0">
                                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                                  <span className="text-sm font-bold text-white">{s.title}</span>
                                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono bg-[#D4AF37]/14 text-[#F4E295]">
                                    {s.duration}
                                  </span>
                                </div>
                                <p className="text-xs text-[#A6B0AC] line-clamp-1">{s.subtitle}</p>
                              </div>
                            </div>
                            <span className="font-cinzel font-bold text-white text-sm sm:text-base shrink-0">
                              ₹{s.price.toLocaleString('en-IN')}+
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-cinzel text-xl font-bold text-white mb-1">
                        Choose Your Artist
                      </h4>
                      <p className="text-xs sm:text-sm text-[#A6B0AC]">
                        Request a favourite Aastha specialist or select first available.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          audioManager.playClick();
                          setSelectedStylist('any');
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedStylist('any');
                          }
                        }}
                        className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3.5 transition-all ${
                          selectedStylist === 'any'
                            ? 'bg-[#112421] border-[#D4AF37]'
                            : 'bg-[#0c1615] border-white/10 hover:border-[#D4AF37]/35'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-xl bg-[#0f3a34]/50 border border-[#D4AF37]/35 flex items-center justify-center text-[#F4E295] shrink-0">
                          <Sparkles className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-sm font-bold text-white block">
                            First Available Artist
                          </span>
                          <span className="text-[11px] text-[#A6B0AC]">Fastest slot match</span>
                        </div>
                      </div>

                      {stylistsData.map((st) => (
                        <div
                          key={st.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => {
                            audioManager.playClick();
                            setSelectedStylist(st.id);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedStylist(st.id);
                            }
                          }}
                          className={`p-4 rounded-2xl border cursor-pointer flex items-center gap-3.5 transition-all ${
                            selectedStylist === st.id
                              ? 'bg-[#112421] border-[#D4AF37]'
                              : 'bg-[#0c1615] border-white/10 hover:border-[#D4AF37]/35'
                          }`}
                        >
                          <img
                            src={st.avatar}
                            alt={st.name}
                            className="w-12 h-12 rounded-xl object-cover border border-[#D4AF37]/30 shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="text-sm font-bold text-white block truncate">
                              {st.name}
                            </span>
                            <span className="text-[11px] text-[#D9929D] block truncate">
                              {st.role}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="font-cinzel text-xl font-bold text-white mb-1">
                        Preferred Date &amp; Time
                      </h4>
                      <p className="text-xs sm:text-sm text-[#A6B0AC]">
                        Open every day: {SALON_INFO.hours.label}.
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                      {upcomingDays.map((d) => (
                        <button
                          key={d.full}
                          onClick={() => {
                            audioManager.playClick();
                            setSelectedDate(d.full);
                          }}
                          className={`px-4 py-3 rounded-2xl text-center min-w-[96px] border cursor-pointer shrink-0 transition-all ${
                            selectedDate === d.full
                              ? 'bg-[#D4AF37] border-[#D4AF37] text-[#060808] font-bold'
                              : 'bg-[#0c1615] border-white/10 text-[#CBD4D0]'
                          }`}
                        >
                          <span className="text-[10.5px] uppercase font-mono block font-bold">
                            {d.label}
                          </span>
                          <span className="text-[10px] opacity-80">{d.shortDate}</span>
                        </button>
                      ))}
                    </div>

                    <div className="space-y-4">
                      {timeSlots.map((group) => (
                        <div key={group.period} className="space-y-2">
                          <span className="text-[11px] text-[#A6B0AC] font-mono block">
                            {group.period}
                          </span>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {group.slots.map((slot) => (
                              <button
                                key={slot}
                                onClick={() => {
                                  audioManager.playClick();
                                  setSelectedTime(slot);
                                }}
                                className={`py-2.5 px-3 rounded-xl text-xs font-mono border cursor-pointer transition-all ${
                                  selectedTime === slot
                                    ? 'bg-[#F4E295] text-[#060808] font-bold border-[#F4E295]'
                                    : 'bg-[#0d1716] border-white/10 text-[#CBD4D0] hover:border-[#D4AF37]/35'
                                }`}
                              >
                                {slot}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <form id="aastha-booking-form" onSubmit={handleFinalizeBooking} className="space-y-4">
                    <div>
                      <h4 className="font-cinzel text-xl font-bold text-white mb-1">
                        Guest Details &amp; Care Notes
                      </h4>
                      <p className="text-xs sm:text-sm text-[#A6B0AC]">
                        Share preferences so our artists prepare your exact consultation upfront.
                      </p>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="flex items-center gap-2.5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/40 text-xs text-rose-200"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{formError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="guest-name"
                          className="text-[11px] text-[#F4E295] block mb-1.5 font-semibold font-mono uppercase tracking-wider"
                        >
                          Full Name *
                        </label>
                        <input
                          id="guest-name"
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => {
                            setGuestName(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="e.g. Priya Shah"
                          className="input-luxury"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="guest-phone"
                          className="text-[11px] text-[#F4E295] block mb-1.5 font-semibold font-mono uppercase tracking-wider"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="guest-phone"
                          type="tel"
                          required
                          value={guestPhone}
                          onChange={(e) => {
                            setGuestPhone(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="+91 98980 00000"
                          className="input-luxury"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="guest-email"
                        className="text-[11px] text-[#F4E295] block mb-1.5 font-semibold font-mono uppercase tracking-wider"
                      >
                        Email (Optional)
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="you@email.com"
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="styling-notes"
                        className="text-[11px] text-[#F4E295] flex items-center gap-1.5 mb-1.5 font-semibold font-mono uppercase tracking-wider"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Hair / Skin Goal or History</span>
                      </label>
                      <textarea
                        id="styling-notes"
                        value={stylingNotes}
                        onChange={(e) => setStylingNotes(e.target.value)}
                        placeholder="Desired length, balayage shade, allergies, or previous colour treatments…"
                        className="textarea-luxury"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setSensitiveSkinNote((v) => !v)}
                        className={`p-3.5 rounded-xl border text-left flex items-start gap-3 cursor-pointer transition-colors ${
                          sensitiveSkinNote
                            ? 'bg-[#112421] border-[#9CE2D5]/55'
                            : 'bg-[#0c1615] border-white/10'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center mt-0.5 shrink-0 ${
                            sensitiveSkinNote
                              ? 'bg-[#9CE2D5] border-[#9CE2D5]'
                              : 'border-white/30'
                          }`}
                        >
                          {sensitiveSkinNote && <Check className="w-3 h-3 text-black stroke-[3]" />}
                        </div>
                        <span className="text-xs text-[#E6ECEA] leading-snug">
                          Sensitive skin — request patch check &amp; gentle care
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSilentAppointment((v) => !v)}
                        className={`p-3.5 rounded-xl border text-left flex items-start gap-3 cursor-pointer transition-colors ${
                          silentAppointment
                            ? 'bg-[#112421] border-[#D4AF37]/55'
                            : 'bg-[#0c1615] border-white/10'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center mt-0.5 shrink-0 ${
                            silentAppointment
                              ? 'bg-[#D4AF37] border-[#D4AF37]'
                              : 'border-white/30'
                          }`}
                        >
                          {silentAppointment && <Check className="w-3 h-3 text-black stroke-[3]" />}
                        </div>
                        <span className="text-xs text-[#E6ECEA] leading-snug">
                          Quiet appointment — minimal chat after consultation
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Ticket Summary (Desktop) */}
              <div className="hidden lg:flex lg:col-span-5 p-7 bg-[#0c1615] flex-col justify-between gap-5" aria-live="polite">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] font-mono font-bold">
                      Booking Summary
                    </span>
                    <span className="text-[10px] text-[#9CE2D5] font-mono">Shyamal Studio</span>
                  </div>

                  <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                    {chosenServices.map((s) => (
                      <div key={s.id} className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-white font-medium truncate">{s.title}</span>
                        <span className="font-cinzel text-[#F4E295] font-bold shrink-0">
                          ₹{s.price.toLocaleString('en-IN')}+
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#091211] border border-white/8 space-y-2 text-xs font-mono">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8C9893]">Artist</span>
                      <span className="text-[#F4E295] font-semibold text-right">
                        {chosenStylistObj ? chosenStylistObj.name : 'First Available Artist'}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8C9893]">When</span>
                      <span className="text-white text-right">
                        {selectedDate} · {selectedTime}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#8C9893]">Quote</span>
                      <span className="text-emerald-400">Confirmed upfront</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-baseline justify-between">
                    <span className="text-[11px] uppercase tracking-wider text-[#A6B0AC] font-mono">
                      Est. Starting From
                    </span>
                    <span className="font-cinzel text-2xl sm:text-3xl font-bold gold-gradient-text">
                      ₹{totalPrice.toLocaleString('en-IN')}+
                    </span>
                  </div>
                </div>

                <div className="hidden lg:flex flex-col gap-2.5 pt-2">
                  {step < 4 ? (
                    <button
                      onClick={() => {
                        audioManager.playClick();
                        setStep(step + 1);
                      }}
                      className="btn-gold py-3.5 rounded-full text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
                    >
                      <span>
                        {step === 1
                          ? 'Choose Artist'
                          : step === 2
                          ? 'Choose Date & Time'
                          : 'Guest Details'}
                      </span>
                      <ChevronRight className="w-4 h-4 text-black" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="aastha-booking-form"
                      className="btn-gold py-3.5 rounded-full text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
                    >
                      <Scissors className="w-4 h-4 text-black" />
                      <span>Generate Booking Pass</span>
                    </button>
                  )}

                  {step > 1 && (
                    <button
                      onClick={() => {
                        audioManager.playClick();
                        setStep(step - 1);
                      }}
                      className="btn-outline-gold py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous Step</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Sticky Footer */}
            <div className="lg:hidden px-4 py-3 bg-[#0a1413]/98 border-t border-[#D4AF37]/28 flex items-center justify-between gap-3 shrink-0 backdrop-blur-lg">
              <div>
                <span className="text-[9px] uppercase font-mono text-[#8C9893] block">
                  Est. Starting
                </span>
                <span className="font-cinzel text-base font-bold text-[#F4E295]">
                  ₹{totalPrice.toLocaleString('en-IN')}+
                </span>
              </div>
              <div className="flex items-center gap-2">
                {step > 1 && (
                  <button
                    onClick={() => {
                      audioManager.playClick();
                      setStep(step - 1);
                    }}
                    className="px-3.5 py-2.5 rounded-full border border-white/20 text-xs font-mono text-[#CBD4D0]"
                  >
                    Back
                  </button>
                )}
                {step < 4 ? (
                  <button
                    onClick={() => {
                      audioManager.playClick();
                      setStep(step + 1);
                    }}
                    className="btn-gold px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <span>{step === 1 ? 'Artist' : step === 2 ? 'Slot' : 'Details'}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-black" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="aastha-booking-form"
                    className="btn-gold px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <span>Confirm</span>
                    <Scissors className="w-3.5 h-3.5 text-black" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Confirmation Pass */
          <div className="p-6 sm:p-12 text-center space-y-6 overflow-y-auto">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0f3a34]/60 border-2 border-[#D4AF37] flex items-center justify-center mx-auto shadow-[0_0_35px_rgba(212,175,55,0.45)]">
              <Sparkles className="w-8 h-8 sm:w-10 sm:h-10 text-[#F4E295]" />
            </div>

            <div>
              <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#9CE2D5] font-mono font-bold block mb-1">
                Ready for WhatsApp Confirmation
              </span>
              <h3 className="font-cinzel text-xl sm:text-3xl font-bold text-white">
                See You at Aastha Salon, {guestName}
              </h3>
            </div>

            <div className="max-w-md mx-auto p-5 sm:p-6 rounded-3xl glass-panel text-left space-y-3.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <span className="text-[10px] text-[#8C9893] uppercase font-mono block">
                    Pass Reference
                  </span>
                  <span className="font-mono text-base font-bold text-[#F4E295]">
                    {bookingPassCode}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-[10px] font-mono font-bold">
                  PASS READY
                </span>
              </div>

              <div className="space-y-2 text-xs text-[#CBD4D0]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#8C9893]">Rituals</span>
                  <span className="text-white font-medium text-right">
                    {chosenServices.map((s) => s.title).join(', ')}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#8C9893]">Schedule</span>
                  <span className="text-white font-medium text-right">
                    {selectedDate} · {selectedTime}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#8C9893]">Artist</span>
                  <span className="text-white font-medium">
                    {chosenStylistObj ? chosenStylistObj.name : 'First Available Artist'}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pt-2 border-t border-white/10 font-bold">
                  <span className="text-white">Est. Starting</span>
                  <span className="text-[#F4E295] font-cinzel text-base">
                    ₹{totalPrice.toLocaleString('en-IN')}+
                  </span>
                </div>
              </div>
            </div>

            <p className="text-xs text-[#A6B0AC] max-w-md mx-auto">
              Tap below to send your pass straight to Aastha Salon on WhatsApp to lock in your exact time slot.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <button
                onClick={handleDownloadCalendar}
                className="btn-outline-gold pill-large w-full sm:w-auto font-bold tracking-wider uppercase"
              >
                <Download className="w-4 h-4 text-[#D4AF37]" />
                <span>Add to Calendar</span>
              </button>

              <a
                href={`https://wa.me/${SALON_INFO.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold pill-large w-full sm:w-auto font-bold tracking-wider uppercase inline-flex items-center justify-center gap-2.5"
              >
                <Phone className="w-4 h-4 text-black" />
                <span>Confirm on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
