import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  id: number;
  name: string;
  position: string;
  avatar: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sophie Laurent",
    position: "Directrice Marketing",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Un service irréprochable ! Mon chauffeur était ponctuel, courtois et professionnel. La voiture était impeccable et confortable. Je recommande EliteDriver pour tous vos déplacements d'affaires.",
    rating: 5
  },
  {
    id: 2,
    name: "Thomas Mercier",
    position: "Chef d'entreprise",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Je fais appel à EliteDriver depuis plus de 2 ans pour mes déplacements professionnels. La qualité du service est toujours au rendez-vous. Les chauffeurs connaissent parfaitement la ville et sont toujours à l'heure.",
    rating: 5
  },
  {
    id: 3,
    name: "Emma Dubois",
    position: "Organisatrice d'événements",
    avatar: "https://images.unsplash.com/photo-1499952127939-9bbf5af6c51c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Pour l'organisation des transports lors de notre gala annuel, nous avons fait confiance à EliteDriver. Une coordination parfaite, des véhicules luxueux et des chauffeurs aux petits soins avec nos invités VIP.",
    rating: 5
  },
  {
    id: 4,
    name: "Antoine Moreau",
    position: "Directeur commercial",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Un service premium qui correspond parfaitement aux besoins de notre entreprise. Les réservations sont simples et le suivi est parfait. Même en cas d'imprévu, l'équipe s'adapte rapidement.",
    rating: 4
  },
  {
    id: 5,
    name: "Juliette Petit",
    position: "Responsable Relations Clients",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80",
    content: "Pour notre mariage, nous avons opté pour la flotte de véhicules EliteDriver. Un service sur mesure qui a contribué à rendre cette journée encore plus spéciale. Merci pour votre professionnalisme !",
    rating: 5
  }
];

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const testimonialRefs = useRef<HTMLDivElement[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    // Animation du titre
    gsap.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top bottom-=100",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Auto rotation des témoignages
    intervalRef.current = setInterval(() => {
      nextTestimonial();
    }, 6000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const fadeVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut" 
      } 
    },
    exit: { 
      opacity: 0, 
      y: -30,
      transition: { 
        duration: 0.6,
        ease: "easeIn" 
      } 
    }
  };

  return (
    <section ref={sectionRef} id="temoignages" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Ce que disent nos clients</h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            La satisfaction de nos clients est notre priorité. Découvrez leurs expériences avec notre service de chauffeur privé.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-xl shadow-xl p-6 md:p-10 mb-10">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="flex justify-center items-center w-12 h-12 bg-gold rounded-full">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.81.41-2.593.31-.78.72-1.459 1.25-2.036.53-.577 1.17-1.052 1.91-1.42.74-.36 1.51-.6 2.31-.71.7-.11 1.3.07 1.78.52.47.46.67 1.02.59 1.7-.06.6-.22 1.23-.48 1.89-.25.66-.54 1.29-.86 1.9-.31.61-.65 1.17-1.02 1.69-.36.53-.7 1-.99 1.42-.29.42-.5.79-.61 1.06h-2.98c-.1-.59-.09-1.2.02-1.84.12-.65.31-1.27.58-1.86.27-.58.6-1.13 1-1.62.42-.49.9-.92 1.42-1.29.44-.31.74-.58.91-.82.16-.24.24-.52.24-.82 0-.37-.11-.68-.32-.93-.22-.25-.5-.38-.85-.38-.35 0-.68.16-.99.48-.31.31-.55.75-.71 1.29-.16.55-.28.98-.37 1.29h-3.01c.02-.77.19-1.55.5-2.33.31-.78.72-1.47 1.24-2.06.52-.6 1.14-1.08 1.86-1.42.72-.36 1.5-.54 2.33-.54.87 0 1.64.18 2.33.54.69.36 1.23.87 1.62 1.53.39.65.59 1.39.59 2.21 0 .7-.16 1.36-.48 1.97-.32.61-.76 1.18-1.32 1.69-.56.52-1.21.97-1.97 1.36-.76.39-1.54.68-2.36.87v2.13h3.89c.44 0 .83.18 1.17.55.33.37.5.8.5 1.29 0 .66-.27 1.2-.81 1.62-.54.42-1.17.63-1.89.63h-2.63c.01-.5-.02-.93-.07-1.29zm3.812-10.202c-.35.26-.8.39-1.37.39-.57 0-1.04-.13-1.4-.4-.36-.27-.54-.63-.54-1.08 0-.46.18-.85.54-1.17.36-.31.83-.47 1.4-.47.58 0 1.05.16 1.41.47.36.31.53.71.53 1.17 0 .45-.18.82-.53 1.08zm3.846 4.714c-.46.36-1.04.54-1.75.54-.71 0-1.3-.18-1.76-.54-.46-.36-.69-.81-.69-1.35 0-.54.24-.98.73-1.32.48-.34 1.07-.51 1.75-.51.69 0 1.26.17 1.73.51.47.34.7.78.7 1.32 0 .53-.23.99-.69 1.35z" />
                </svg>
              </div>
            </div>

            <motion.div
              key={testimonials[currentIndex].id}
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={fadeVariants}
              className="pt-6"
            >
              <p className="text-gray-700 text-lg md:text-xl italic mb-8 text-center">
                {testimonials[currentIndex].content}
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-gold mr-0 md:mr-4 mb-3 md:mb-0">
                  <img 
                    src={testimonials[currentIndex].avatar} 
                    alt={testimonials[currentIndex].name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center md:text-left">
                  <h4 className="text-xl font-bold">{testimonials[currentIndex].name}</h4>
                  <p className="text-gray-500">{testimonials[currentIndex].position}</p>
                  <div className="flex items-center justify-center md:justify-start mt-2">
                    {[...Array(5)].map((_, i) => (
                      <svg 
                        key={i}
                        className={`w-5 h-5 ${i < testimonials[currentIndex].rating ? 'text-gold' : 'text-gray-300'}`}
                        fill="currentColor" 
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex justify-center mt-6 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index ? 'bg-gold w-8' : 'bg-gray-300'
                }`}
                aria-label={`Témoignage ${index + 1}`}
              />
            ))}
          </div>

          <div className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-6 md:-translate-x-12">
            <motion.button
              onClick={prevTestimonial}
              className="bg-white hover:bg-gold text-gray-800 hover:text-white p-3 rounded-full shadow-lg transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
          </div>
          <div className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-6 md:translate-x-12">
            <motion.button
              onClick={nextTestimonial}
              className="bg-white hover:bg-gold text-gray-800 hover:text-white p-3 rounded-full shadow-lg transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
