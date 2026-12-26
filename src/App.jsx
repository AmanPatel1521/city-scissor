import React, { useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import { audioManager } from './utils/audioManager';

// Code-split below-the-fold sections & modal for ultra-fast mobile first paint
const AmbientEffects = lazy(() => import('./components/AmbientEffects'));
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

  return (
    <div className="min-h-screen bg-[#060808] text-[#F7F5F0] selection:bg-[#D4AF37] selection:text-black font-sans relative">
      {/* Scroll Progress Ribbon & Desktop Spotlight Aura */}
      <Suspense fallback={null}>
        <AmbientEffects />
      </Suspense>

      {/* Glassmorphic Navigation Bar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        isAudioActive={isAudioActive}
        onToggleAudio={handleToggleAudio}
      />

      {/* Main Sanctuary Experience */}
      <main className="w-full relative z-10 flex flex-col">
        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onExploreServices={handleExploreServices}
        />

        <Suspense fallback={<div className="w-full min-h-[120px]" />}>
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

      {/* Luxury Footer */}
      <Suspense fallback={null}>
        <Footer onOpenBooking={() => handleOpenBooking()} />
      </Suspense>

      {/* Mobile Quick Action Bar */}
      {!isBookingOpen && (
        <Suspense fallback={null}>
          <MobileBottomBar onOpenBooking={() => handleOpenBooking()} />
        </Suspense>
      )}

      {/* Bespoke Booking Concierge Modal */}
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
