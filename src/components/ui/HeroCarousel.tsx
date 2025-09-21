import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1571987502227-9231b837d92a?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80",
    title: "Service de chauffeur privé haut de gamme",
    subtitle: "Confort, élégance et ponctualité pour tous vos déplacements"
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80",
    title: "Une flotte de véhicules premium",
    subtitle: "Des voitures luxueuses pour tous vos besoins professionnels"
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1594495894542-a46cc73e081a?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80",
    title: "Chauffeurs expérimentés et professionnels",
    subtitle: "Sécurité et service irréprochables à chaque trajet"
  }
];

const HeroCarousel: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<HTMLDivElement[]>([]);
  const currentSlide = useRef(0);
  const totalSlides = slides.length;
  const autoplayDelay = 5000; // ms
  let autoplayTimeout: NodeJS.Timeout;
  
  const nextSlide = () => {
    clearTimeout(autoplayTimeout);
    gsap.to(slidesRef.current[currentSlide.current], {
      opacity: 0,
      scale: 1.1,
      duration: 1.5,
      ease: "power2.inOut",
    });

    currentSlide.current = (currentSlide.current + 1) % totalSlides;
    
    gsap.fromTo(
      slidesRef.current[currentSlide.current], 
      {
        opacity: 0,
        scale: 0.9,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power2.inOut",
      }
    );
    
    startAutoplay();
  };
  
  const prevSlide = () => {
    clearTimeout(autoplayTimeout);
    gsap.to(slidesRef.current[currentSlide.current], {
      opacity: 0,
      scale: 0.9,
      duration: 1.5,
      ease: "power2.inOut",
    });

    currentSlide.current = (currentSlide.current - 1 + totalSlides) % totalSlides;
    
    gsap.fromTo(
      slidesRef.current[currentSlide.current], 
      {
        opacity: 0,
        scale: 1.1,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power2.inOut",
      }
    );
    
    startAutoplay();
  };

  const startAutoplay = () => {
    clearTimeout(autoplayTimeout);
    autoplayTimeout = setTimeout(nextSlide, autoplayDelay);
  };

  const goToSlide = (index: number) => {
    if (index === currentSlide.current) return;
    
    clearTimeout(autoplayTimeout);
    gsap.to(slidesRef.current[currentSlide.current], {
      opacity: 0,
      scale: index > currentSlide.current ? 0.9 : 1.1,
      duration: 1.5,
      ease: "power2.inOut",
    });

    currentSlide.current = index;
    
    gsap.fromTo(
      slidesRef.current[currentSlide.current], 
      {
        opacity: 0,
        scale: index > currentSlide.current ? 1.1 : 0.9,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power2.inOut",
      }
    );
    
    startAutoplay();
  };

  useEffect(() => {
    // Configure les slides
    slidesRef.current.forEach((slide, index) => {
      if (index === 0) {
        gsap.set(slide, { opacity: 1, scale: 1 });
      } else {
        gsap.set(slide, { opacity: 0, scale: 0.9 });
      }
    });

    startAutoplay();

    return () => {
      clearTimeout(autoplayTimeout);
    };
  }, []);

  return (
    <div className="relative h-screen w-full overflow-hidden" ref={sliderRef}>
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          ref={el => el && (slidesRef.current[index] = el)}
          className="absolute top-0 left-0 w-full h-full bg-black"
          style={{ zIndex: index === 0 ? 2 : 1 }}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              filter: 'brightness(0.6)'
            }}
          />
          <div className="absolute inset-0 bg-black opacity-50" />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-4 md:p-10">
            <motion.h1 
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 max-w-4xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index === 0 ? 0.3 : 0 }}
            >
              {slide.title}
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-300 max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index === 0 ? 0.6 : 0 }}
            >
              {slide.subtitle}
            </motion.p>
            <motion.button 
              className="mt-8 bg-gold hover:bg-opacity-80 text-black font-semibold py-3 px-8 rounded-md text-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.5, delay: index === 0 ? 0.9 : 0 }}
            >
              Réserver maintenant
            </motion.button>
          </div>
        </div>
      ))}
      
      {/* Navigation buttons */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center space-x-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide.current === index ? 'bg-gold w-10' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>
      
      {/* Previous/Next buttons */}
      <button 
        onClick={prevSlide}
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full z-10 transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button 
        onClick={nextSlide}
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white p-3 rounded-full z-10 transition-all duration-300"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};

export default HeroCarousel;
