import React, { useEffect } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroCarousel from '../components/ui/HeroCarousel';
import ServicesSection from '../components/ui/ServicesSection';
import FleetSection from '../components/ui/FleetSection';
import TestimonialsSection from '../components/ui/TestimonialsSection';
import BookingSection from '../components/ui/BookingSection';
import ContactSection from '../components/ui/ContactSection';
import { motion, useScroll } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    // Smooth scroll pour les liens d'ancrage
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = target.getAttribute('href');
        const targetElement = document.querySelector(targetId || '');
        if (targetElement) {
          window.scrollTo({
            top: targetElement.getBoundingClientRect().top + window.pageYOffset - 100,
            behavior: 'smooth'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Animations au chargement de la page
    gsap.fromTo(
      '.page-transition',
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out'
      }
    );

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Indicateur de progression de défilement */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold origin-left z-50"
        style={{ scaleX: scrollYProgress }}
      />

      <Header />
      
      <main>
        <div className="page-transition">
          <HeroCarousel />
        </div>
        
        <div className="page-transition">
          <ServicesSection />
        </div>
        
        <div className="page-transition">
          <FleetSection />
        </div>
        
        <div className="page-transition">
          <TestimonialsSection />
        </div>
        
        <div className="page-transition">
          <BookingSection />
        </div>
        
        <div className="page-transition">
          <ContactSection />
        </div>
      </main>
      
      <Footer />
      
      {/* Bouton de retour en haut */}
      <motion.button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 bg-gold hover:bg-opacity-80 text-black p-3 rounded-full shadow-lg z-40"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: scrollYProgress.get() > 0.2 ? 1 : 0,
          scale: scrollYProgress.get() > 0.2 ? 1 : 0
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </div>
  );
};

export default HomePage;
