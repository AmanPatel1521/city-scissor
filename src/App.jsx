import React, { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import LazySection from './components/LazySection';
import { audioManager } from './utils/audioManager';

// Code-split below-the-fold cinematic sections & modal; mounted on scroll via LazySection
const AmbientEffects = lazy(() => import('./components/AmbientEffects'));
const GoldenSilkThread = lazy(() => import('./components/GoldenSilkThread'));
const ArchwayPortal = lazy(() => import('./components/ArchwayPortal'));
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
  const [audioState, setAudioState] = useState(() => audioManager.getPlaybackState());
  const [enableDesktopSilk, setEnableDesktopSilk] = useState(false);

  useEffect(() => audioManager.subscribe(setAudioState), []);

  // Wait for both Hero DOM mount AND async main stylesheet before parting Option D doors
  useEffect(() => {
    let cancelled = false;
    const signalReady = () => {
      if (cancelled) return;
      requestAnimationFrame(() => window.__asthaLoaderReady?.());
    };

    const mainSheet = document.querySelector('link[data-astha-css]');
    if (!mainSheet || mainSheet.media === 'all') {
      signalReady();
      return () => {
        cancelled = true;
      };
    }

    const onLoad = () => signalReady();
    mainSheet.addEventListener('load', onLoad, { once: true });
    mainSheet.addEventListener('error', onLoad, { once: true });
    const fallback = setTimeout(onLoad, 2400);

    return () => {
      cancelled = true;
      clearTimeout(fallback);
      mainSheet.removeEventListener('load', onLoad);
      mainSheet.removeEventListener('error', onLoad);
    };
  }, []);

  // Only load desktop silk thread & ambient spotlight on larger viewports after initial paint
  useEffect(() => {
    const id = setTimeout(() => {
      if (window.innerWidth >= 768) {
        setEnableDesktopSilk(true);
      }
    }, 350);
    return () => clearTimeout(id);
  }, []);

  const handleToggleAudio = () => {
    return audioManager.toggleMute();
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
      {/* Scroll Progress Ribbon & Desktop Spotlight Aura (deferred slightly) */}
      {enableDesktopSilk && (
        <Suspense fallback={null}>
          <AmbientEffects />
        </Suspense>
      )}

      {/* Glassmorphic Navigation Bar */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        isAudioActive={audioState !== 'muted'}
        isAudioAwaiting={audioState === 'awaiting'}
        onToggleAudio={handleToggleAudio}
      />

      {/* Main Sanctuary Experience (no overflow-hidden here so sticky portals & card decks work) */}
      <main className="w-full relative z-10 flex flex-col">
        {/* Continuous Molten-Gold Silk Thread (desktop only to save mobile per-frame work) */}
        {enableDesktopSilk && (
          <Suspense fallback={null}>
            <GoldenSilkThread />
          </Suspense>
        )}

        <HeroSection
          onOpenBooking={() => handleOpenBooking()}
          onExploreServices={handleExploreServices}
        />

        {/* Expanding Archway Keyhole Portal Reveal */}
        <LazySection id="portal" minHeight="195vh" rootMargin="180px 0px" waitForScroll>
          <Suspense fallback={<div className="w-full min-h-[195vh] bg-[#060808]" />}>
            <ArchwayPortal />
          </Suspense>
        </LazySection>

        <LazySection minHeight="180px" rootMargin="240px 0px" waitForScroll>
          <Suspense fallback={<div className="w-full min-h-[180px]" />}>
            <KineticMarquee />
            <TrustMetricsStrip />
          </Suspense>
        </LazySection>

        <LazySection id="journey" minHeight="520px" rootMargin="320px 0px" waitForScroll>
          <Suspense fallback={<div className="w-full min-h-[520px]" />}>
            <ScrollytellingJourney onOpenBooking={() => handleOpenBooking()} />
          </Suspense>
        </LazySection>

        <LazySection id="services" minHeight="600px" rootMargin="360px 0px">
          <Suspense fallback={<div className="w-full min-h-[600px]" />}>
            <ServicesAtelier
              onSelectService={(id) => setSelectedServiceId(id)}
              onOpenBooking={(serviceId) => handleOpenBooking(serviceId || selectedServiceId)}
            />
          </Suspense>
        </LazySection>

        <LazySection id="apothecary" minHeight="500px" rootMargin="360px 0px">
          <Suspense fallback={<div className="w-full min-h-[500px]" />}>
            <ApothecaryShelf />
          </Suspense>
        </LazySection>

        <LazySection id="lookbook" minHeight="560px" rootMargin="360px 0px">
          <Suspense fallback={<div className="w-full min-h-[560px]" />}>
            <LookbookGallery onOpenBooking={() => handleOpenBooking()} />
          </Suspense>
        </LazySection>

        <LazySection id="stylists" minHeight="500px" rootMargin="360px 0px">
          <Suspense fallback={<div className="w-full min-h-[500px]" />}>
            <MasterStylists
              onSelectStylist={(id) => {
                setSelectedStylistId(id);
                handleOpenBooking(null, id);
              }}
              onOpenBooking={() => handleOpenBooking()}
            />
          </Suspense>
        </LazySection>

        <LazySection id="vip-experience" minHeight="640px" rootMargin="360px 0px">
          <Suspense fallback={<div className="w-full min-h-[640px]" />}>
            <VIPTourExperience onOpenBooking={() => handleOpenBooking()} />
          </Suspense>
        </LazySection>

        <LazySection id="reviews" minHeight="420px" rootMargin="360px 0px">
          <Suspense fallback={<div className="w-full min-h-[420px]" />}>
            <ReviewsPress />
          </Suspense>
        </LazySection>

        <LazySection id="location" minHeight="480px" rootMargin="360px 0px">
          <Suspense fallback={<div className="w-full min-h-[480px]" />}>
            <StreetViewLocation />
          </Suspense>
        </LazySection>
      </main>

      {/* Luxury Footer */}
      <LazySection minHeight="280px" rootMargin="400px 0px">
        <Suspense fallback={null}>
          <Footer onOpenBooking={() => handleOpenBooking()} />
        </Suspense>
      </LazySection>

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
