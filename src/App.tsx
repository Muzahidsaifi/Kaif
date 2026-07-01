import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertySlider from './components/PropertySlider';
import Services from './components/Services';
import FeaturedProperties from './components/FeaturedProperties';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ParticlesBackground from './components/ParticlesBackground';
import CursorGlow from './components/CursorGlow';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'properties', 'services', 'featured', 'about', 'why-us', 'contact'];

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 160; // offset trigger

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            // Map 'featured' section back to 'properties' for Navbar active link highlighted state
            if (section === 'featured') {
              setActiveSection('properties');
            } else {
              setActiveSection(section);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    // Initial trigger
    handleScrollSpy();

    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-brand-gold selection:text-brand-blue-dark">
      {/* 1. Interactive Star particles constellation in deep background */}
      <ParticlesBackground />

      {/* 2. Custom spring-inertia Cursor Glow tracking lens */}
      <CursorGlow />

      {/* 3. Sticky glassmorphic header navbar */}
      <Navbar activeSection={activeSection} />

      {/* 4. Core sections layout */}
      <main className="relative z-10">
        {/* Hero Segment */}
        <Hero />

        {/* Property Carousel slider segment */}
        <PropertySlider />

        {/* Premium Gold features grid showcase (with 3D Mouse Tilt cards) */}
        <FeaturedProperties />

        {/* High prestige corporate services segment */}
        <Services />

        {/* Executive biographical and stat counters segment */}
        <About />

        {/* Advantage / Why Us segment */}
        <WhyChooseUs />

        {/* Coordinates Map and secure intake consultation form */}
        <Contact />
      </main>

      {/* 5. Luxury Brand Footer with top-scroll actions */}
      <Footer />

      {/* 6. Active Global Floating WhatsApp Hotline Widget */}
      <FloatingWhatsApp />
    </div>
  );
}
