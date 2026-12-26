import React, { useState, lazy, Suspense } from 'react';
import PreHeroCutComb from './components/PreHeroCutComb';
import { audioManager } from './utils/audioManager';

// Code-split every secondary/offscreen section for ultra-fast mobile first paint
const AmbientEffects = lazy(() => import('./components/AmbientEffects'));
const Navbar = lazy(() => import('./components/Navbar'));
const HeroSection = lazy(() => import('./components/HeroSection'));
const KineticMarquee = lazy(() => import('./components/KineticMarquee'));
const TrustMetricsStrip = lazy(() => import('./components/TrustMetricsStrip'));
const ScrollytellingJourney = lazy(() => import('./components/ScrollytellingJourney'));
const ServicesAtelier = lazy(() => import('./components/ServicesAtelier'));
const ApothecaryShelf = lazy(() => import('./components/ApothecaryShelf'));
const LookbookGallery = lazy(() => import('./components/LookbookGallery'));
const MasterStylists = lazy(() => import('./components/MasterStylists'));
const VIPTourExperience = lazy(() => import('./components/VIPTourExperience'));
const ReviewsPress = lazy(() => import('./components/ReviewsPress'));
const StreetViewLocation = lazy(() => import('./components/StreetViewLocation'));
const Footer = lazy(() => import('./components/Footer'));
const MobileBottomBar = lazy(() => import('./components/MobileBottomBar'));
const BookingConcierge = lazy(() => import('./components/BookingConcierge'));

export default function App() {
  const [introProgress, setIntroProgress] = useState(0);
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState('hc-creative-bob');
  const [selectedStylistId, setSelectedStylistId] = useState('any');
  const [isAudioActive, setIsAudioActive] = useState(true);

  const handleToggleAudio = () => {
    const nextState = !isAudioActive;
    if (nextState) {
      audioManager.unmute();
    } else {
      audioManager.mute();
    }
    setIsAudioActive(nextState);
    return nextState;
  };

  const handleOpenBooking = (serviceId = null, stylistId = null) => {
    if (serviceId) setSelectedServiceId(serviceId);
    if (stylistId) setSelectedStylistId(stylistId);
    setIsBookingOpen(true);
  };

  const handleExploreServices = () => {
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isSequenceFinished = introProgress >= 0.95 || isIntroDone;
  const shouldMountOffscreen = isSequenceFinished || introProgress > 0.05;

  return (
    <div className="min-h-screen bg-[#060808] text-[#F7F5F0] selection:bg-[#D4AF37] selection:text-black font-sans relative">
      {/* 1. Pre-Hero 3D Archway Curtain Reveal */}
      <PreHeroCutComb
        onIntroProgress={(p) => setIntroProgress(p)}
        onIntroComplete={() => setIsIntroDone(true)}
      />

      {/* 2. Scroll Progress Ribbon & Desktop Spotlight Aura */}
      {shouldMountOffscreen && (
        <Suspense fallback={null}>
          <AmbientEffects />
        </Suspense>
      )}

      {/* 3. Glassmorphic Navigation Bar */}
      {shouldMountOffscreen && (
        <div
          className="transition-opacity duration-700 ease-out"
          style={{
            opacity: isSequenceFinished ? 1 : 0,
            pointerEvents: isSequenceFinished ? 'auto' : 'none',
            visibility: isSequenceFinished ? 'visible' : 'hidden',
          }}
        >
          <Suspense fallback={null}>
            <Navbar
              onOpenBooking={() => handleOpenBooking()}
              isAudioActive={isAudioActive}
              onToggleAudio={handleToggleAudio}
            />
          </Suspense>
        </div>
      )}

      {/* 4. Main Sanctuary Narrative Flow */}
      {shouldMountOffscreen && (
        <main
          className="w-full relative z-10 flex flex-col"
          style={{
            pointerEvents: isSequenceFinished ? 'auto' : 'none',
          }}
        >
          <Suspense fallback={null}>
            <HeroSection
              onOpenBooking={() => handleOpenBooking()}
              onExploreServices={handleExploreServices}
            />
            <KineticMarquee />
            <TrustMetricsStrip />
          </Suspense>

          <Suspense fallback={<div className="w-full min-h-[300px]" />}>
            <ScrollytellingJourney onOpenBooking={() => handleOpenBooking()} />
          </Suspense>

          <Suspense fallback={<div className="w-full min-h-[300px]" />}>
            <ServicesAtelier
              onSelectService={(id) => setSelectedServiceId(id)}
              onOpenBooking={(serviceId) => handleOpenBooking(serviceId || selectedServiceId)}
            />
          </Suspense>

          <Suspense fallback={<div className="w-full min-h-[300px]" />}>
            <ApothecaryShelf />
          </Suspense>

          <Suspense fallback={<div className="w-full min-h-[300px]" />}>
            <LookbookGallery onOpenBooking={() => handleOpenBooking()} />
            <MasterStylists
              onSelectStylist={(id) => {
                setSelectedStylistId(id);
                handleOpenBooking(null, id);
              }}
              onOpenBooking={() => handleOpenBooking()}
            />
            <VIPTourExperience onOpenBooking={() => handleOpenBooking()} />
            <ReviewsPress />
            <StreetViewLocation />
          </Suspense>
        </main>
      )}

      {/* 5. Luxury Footer */}
      {shouldMountOffscreen && (
        <div
          className="transition-opacity duration-700 ease-out"
          style={{
            opacity: isSequenceFinished ? 1 : 0,
            pointerEvents: isSequenceFinished ? 'auto' : 'none',
            visibility: isSequenceFinished ? 'visible' : 'hidden',
          }}
        >
          <Suspense fallback={null}>
            <Footer onOpenBooking={() => handleOpenBooking()} />
          </Suspense>
        </div>
      )}

      {/* 6. Mobile Quick Action Bar */}
      {isSequenceFinished && !isBookingOpen && (
        <Suspense fallback={null}>
          <MobileBottomBar onOpenBooking={() => handleOpenBooking()} />
        </Suspense>
      )}

      {/* 7. Bespoke Booking Concierge Modal */}
      {isBookingOpen && (
        <Suspense fallback={null}>
          <BookingConcierge
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            preselectedServiceId={selectedServiceId}
            preselectedStylistId={selectedStylistId}
          />
        </Suspense>
      )}
    </div>
  );
}
