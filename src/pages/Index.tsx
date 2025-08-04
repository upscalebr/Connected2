
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import AboutUs from '../components/AboutUs';
import Booking from '../components/Booking';
import Team from '../components/Team';
import Space from '../components/Space';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Location from '../components/Location';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-barbershop-dark text-white">
      <Header />
      <Hero />
      <Booking />
      <AboutUs />
      <Gallery />
      <Testimonials />
      <Team />
      <Space />
      <Services />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
