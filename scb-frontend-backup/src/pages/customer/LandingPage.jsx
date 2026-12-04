import React from 'react';
import Hero from '../../components/landing/Hero';
import Cars from '../../components/landing/Cars';
import MarketplaceTrustSection from '../../components/landing/MarketplaceTrustSection';
import Features from '../../components/landing/Features';
import AboutSection from '../../components/landing/AboutSection';
import Testimonials from '../../components/landing/Testimonials';
import ContactSection from '../../components/landing/ContactSection';
import Footer from '../../components/landing/Footer';
import SEO from '../../components/SEO';

const LandingPage = ({ user, setIsAuthOpen }) => {
  const scrollToCars = () => {
    const carsSection = document.getElementById('cars-section');
    if (carsSection) {
      carsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-secondary min-h-screen overflow-x-hidden pb-20 md:pb-0">
      <SEO
        title="SafarSetu Nimad | Car Booking & Gaadi Bhade Par in Barwani, Khargone, Sendhwa & Manawar"
        description="SafarSetu Nimad connects customers with independent car owners and drivers across Barwani, Khargone, Sendhwa, Manawar & Nimad MP for family trips, weddings, religious tours, and outstation travel."
        path="/"
      />
      <Hero user={user} setIsAuthOpen={setIsAuthOpen} onExploreCars={scrollToCars} />
      <div id="cars-section">
        <Cars user={user} setIsAuthOpen={setIsAuthOpen} />
      </div>
      <MarketplaceTrustSection />
      <Features />
      <AboutSection />
      <Testimonials />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default LandingPage;
