import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingModal, SavedBooking } from './components/BookingModal';
import { FaqSection } from './components/FaqSection';
import { FooterSection } from './components/FooterSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import {
  GalleryLightbox,
  ServiceDetailModal,
  UtilityInfoModal,
  VideoModal,
} from './components/StudioModals';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PRICING_PLANS, SERVICES, ServiceItem } from './data/studioData';

const BOOKINGS_STORAGE_KEY = 'deepak_raj_saved_bookings';

function loadSavedBookings(): SavedBooking[] {
  try {
    const raw = localStorage.getItem(BOOKINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  // Pricing Row 02 active by default matching the Stitch screenshot
  const [activePlanId, setActivePlanId] = useState<string>(PRICING_PLANS[1].id);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [utilityModalKey, setUtilityModalKey] = useState<string | null>(null);
  const [bookingState, setBookingState] = useState<{
    open: boolean;
    packageId?: string;
    mode: 'book' | 'saved';
  }>({ open: false, mode: 'book' });
  const [savedBookings, setSavedBookings] = useState<SavedBooking[]>(loadSavedBookings);

  // Scroll-reveal IntersectionObserver matching original HTML behavior
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal-up');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const persistBookings = (next: SavedBooking[]) => {
    setSavedBookings(next);
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const handleSaveBooking = (booking: SavedBooking) => {
    persistBookings([booking, ...savedBookings]);
  };

  const handleDeleteBooking = (id: string) => {
    persistBookings(savedBookings.filter((item) => item.id !== id));
  };

  const openBooking = (packageId?: string) => {
    setBookingState({ open: true, packageId, mode: 'book' });
  };

  const handleSelectServiceById = (serviceId: string) => {
    const found = SERVICES.find((s) => s.id === serviceId);
    if (found) {
      setSelectedService(found);
    }
  };

  return (
    <div className="w-full bg-white text-ink">
      <HeroSection
        onOpenBooking={openBooking}
        onSelectService={handleSelectServiceById}
        savedBookingsCount={savedBookings.length}
        onOpenMyBookings={() => setBookingState({ open: true, mode: 'saved' })}
      />

      <main>
        <AboutSection onOpenVideo={() => setVideoModalOpen(true)} />
        <ProcessSection />
        <ServicesSection onSelectService={setSelectedService} />
        <PricingSection
          activePlanId={activePlanId}
          onSetActivePlan={setActivePlanId}
          onBookPlan={(plan) => {
            setActivePlanId(plan.id);
            openBooking(plan.id);
          }}
        />
        <TestimonialsSection />
        <FaqSection onOpenContact={() => openBooking(activePlanId)} />
        <GallerySection onOpenLightbox={setLightboxIndex} />
      </main>

      <FooterSection
        onOpenUtility={setUtilityModalKey}
        onOpenContact={() => openBooking(activePlanId)}
      />

      {videoModalOpen && (
        <VideoModal
          onClose={() => setVideoModalOpen(false)}
          onBookNow={() => openBooking(activePlanId)}
        />
      )}

      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookPackage={(packageId) => {
            setActivePlanId(packageId);
            openBooking(packageId);
          }}
        />
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          index={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}

      {utilityModalKey && (
        <UtilityInfoModal
          utilityKey={utilityModalKey}
          onClose={() => setUtilityModalKey(null)}
          onOpenContact={() => openBooking(activePlanId)}
        />
      )}

      {bookingState.open && (
        <BookingModal
          initialPackageId={bookingState.packageId || activePlanId}
          initialMode={bookingState.mode}
          savedBookings={savedBookings}
          onSaveBooking={handleSaveBooking}
          onDeleteBooking={handleDeleteBooking}
          onClose={() => setBookingState({ open: false, mode: 'book' })}
        />
      )}
    </div>
  );
}
