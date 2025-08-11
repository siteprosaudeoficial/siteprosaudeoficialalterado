import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import BookingSection from './components/BookingSection';
import CheckupSection from './components/CheckupSection';
import BenefitsSection from './components/BenefitsSection';
import EnterpriseSection from './components/EnterpriseSection';
import AppDownloadSection from './components/AppDownloadSection';
import SpecialtiesSection from './components/SpecialtiesSection';
import PartnersSection from './components/PartnersSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <BookingSection />
        <CheckupSection />
        <BenefitsSection />
        <EnterpriseSection />
        <AppDownloadSection />
        <SpecialtiesSection />
        <PartnersSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;