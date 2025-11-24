import React from 'react';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import EventsSection from '@/components/sections/EventsSection';
import CategoriesSection from '@/components/sections/CategoriesSection';
import Footer from '@/components/layout/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <EventsSection />
      <CategoriesSection />
      <Footer />
    </div>
  );
};

export default HomePage;