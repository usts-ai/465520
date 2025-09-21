import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

const services: Service[] = [
  {
    id: 1,
    icon: "M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm0-2a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm-3-5h6v-1.5h-6V15zm1-3.5v1.5h4v-1.5h-4z",
    title: "Transfert Aéroport",
    description: "Service ponctuel de prise en charge depuis/vers tous les aéroports, avec suivi des vols en temps réel."
  },
  {
    id: 2,
    icon: "M19 22H5c-1.103 0-2-.897-2-2V6c0-1.103.897-2 2-2h14c1.103 0 2 .897 2 2v14c0 1.103-.897 2-2 2zM5 6v14h14V6H5zm5 2h4v4h-4V8zm-3 2h2v2H7v-2zm0 4h10v2H7v-2zm0 4h10v2H7v-2z",
    title: "Événements Professionnels",
    description: "Transport personnalisé pour vos réunions, conférences et événements d'entreprise avec chauffeurs bilingues."
  },
  {
    id: 3,
    icon: "M12 13.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm-6 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm12 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z",
    title: "Mariages & Cérémonies",
    description: "Faites de votre jour spécial un moment inoubliable avec nos services de transport de luxe entièrement décorés."
  },
  {
    id: 4,
    icon: "M18.364 17.364L12 23.728l-6.364-6.364a9 9 0 1 1 12.728 0zM12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0-2a2 2 0 1 1 0-4 2 2 0 0 1 0 4z",
    title: "Circuits Touristiques",
    description: "Découvrez les plus beaux sites avec nos chauffeurs-guides expérimentés pour une expérience sur mesure."
  },
  {
    id: 5,
    icon: "M17 9V7c0-2.757-2.243-5-5-5S7 4.243 7 7v2H4v10h16V9h-3zM9 7c0-1.654 1.346-3 3-3s3 1.346 3 3v2H9V7zm8 10H7v-6h10v6z",
    title: "Service de Sécurité VIP",
    description: "Protection et discrétion garanties avec nos chauffeurs formés aux protocoles de sécurité avancés."
  },
  {
    id: 6,
    icon: "M17.671 14.307C16.184 12.819 14.17 12 12 12s-4.184.819-5.671 2.307l1.414 1.414c1.11-1.11 2.621-1.722 4.257-1.722 1.636.001 3.147.612 4.257 1.722l1.414-1.414zM12 10c3.354 0 6.174 1.308 8.001 3.707l1.414-1.414C19.370 9.595 15.936 8 12 8s-7.37 1.595-9.415 4.293l1.414 1.414C5.826 11.308 8.646 10 12 10z",
    title: "Navettes Hôtels & Résidences",
    description: "Liaison régulière entre votre hôtel et les principaux centres d'intérêt, disponible 24/7."
  }
];

const ServicesSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Animation du titre
    gsap.fromTo(titleRef.current, 
      { y: 100, opacity: 0 },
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

    // Animation des cartes de service
    cardRefs.current.forEach((card, index) => {
      gsap.fromTo(card,
        { 
          y: 100,
          opacity: 0,
          scale: 0.8
        },
        { 
          y: 0, 
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.1 * index,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=50",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      // Cleanup des ScrollTriggers
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const cardVariants = {
    hover: {
      y: -15,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    }
  };

  return (
    <section ref={sectionRef} id="services" className="py-20 bg-gray-100">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Nos Services Premium</h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Des prestations sur mesure pour répondre à tous vos besoins de transport haut de gamme
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              ref={el => el && (cardRefs.current[index] = el)}
              className="bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center transition-all duration-300"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="w-16 h-16 bg-gold bg-opacity-20 rounded-full flex items-center justify-center mb-6">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-gold"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d={service.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <motion.button
                className="mt-auto text-gold font-medium flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                En savoir plus
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
