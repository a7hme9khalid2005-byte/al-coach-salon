import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AtmosphereSection } from './components/AtmosphereSection';
import { BookingModal } from './components/BookingModal';
import { CraftSection } from './components/CraftSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { SignatureExperienceSection } from './components/SignatureExperienceSection';
import type { Lang } from './data/translations';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'صالون الكوتش | للحلاقة الرجالية الفاخرة'
        : 'THE COACH | Luxury Barbershop';
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const handleOpenBooking = (serviceId?: string) => {
    setBookingServiceId(serviceId);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060606] text-white selection:bg-[#D4AF72]/30 selection:text-[#F5E0B7]">
        <Navbar
          lang={lang}
          onToggleLang={handleToggleLang}
          onOpenBooking={handleOpenBooking}
        />

        <main>
          <HeroSection lang={lang} onOpenBooking={handleOpenBooking} />
          <SignatureExperienceSection
            lang={lang}
            onOpenBooking={handleOpenBooking}
          />
          <ServicesSection lang={lang} onOpenBooking={handleOpenBooking} />
          <CraftSection lang={lang} onOpenBooking={handleOpenBooking} />
          <AtmosphereSection lang={lang} onOpenBooking={handleOpenBooking} />
          <FinalCtaSection lang={lang} onOpenBooking={handleOpenBooking} />
        </main>

        <Footer lang={lang} onOpenBooking={handleOpenBooking} />

        <BookingModal
          isOpen={bookingOpen}
          initialServiceId={bookingServiceId}
          lang={lang}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
