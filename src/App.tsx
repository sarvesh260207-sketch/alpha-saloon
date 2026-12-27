import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { WhyChooseAlpha } from './components/WhyChooseAlpha';
import { ServicesShowcase } from './components/ServicesShowcase';
import { BridalStudio } from './components/BridalStudio';
import { Gallery } from './components/Gallery';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationSection } from './components/LocationSection';
import { BookingSection } from './components/BookingSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import {
  ALL_BOOKABLE_SERVICES,
  type ServiceDivision,
} from './data/salonData';

export default function App() {
  const [activeDivision, setActiveDivision] = useState<ServiceDivision>('women');
  const [selectedService, setSelectedService] = useState<string>(ALL_BOOKABLE_SERVICES[0]);
  const [bookingDivision, setBookingDivision] = useState<ServiceDivision>('women');

  const scrollToElement = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectDivision = (division: ServiceDivision) => {
    setActiveDivision(division);
    scrollToElement('#services');
  };

  const handleBookService = (serviceTitle: string, division: ServiceDivision) => {
    setSelectedService(serviceTitle);
    setBookingDivision(division);
    scrollToElement('#book');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F7F5F2]">
      <Header
        onBookClick={() => scrollToElement('#book')}
        onSelectDivision={handleSelectDivision}
      />
      <main>
        <Hero
          onBookClick={() => scrollToElement('#book')}
          onSelectDivisionJump={handleSelectDivision}
        />
        <WhyChooseAlpha />
        <ServicesShowcase
          activeDivision={activeDivision}
          onDivisionChange={setActiveDivision}
          onBookService={handleBookService}
        />
        <BridalStudio
          onBookBridal={() => handleBookService('Bridal & Reception Makeup', 'bridal')}
        />
        <Gallery />
        <ReviewsSection />
        <LocationSection onBookClick={() => scrollToElement('#book')} />
        <BookingSection
          preselectedService={selectedService}
          preselectedDivision={bookingDivision}
        />
      </main>
      <FinalCtaFooter
        onBookClick={() => scrollToElement('#book')}
        onSelectDivision={handleSelectDivision}
      />
    </div>
  );
}
