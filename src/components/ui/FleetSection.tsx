import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Vehicle {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
  features: string[];
  capacity: string;
  price: string;
}

const vehicles: Vehicle[] = [
  {
    id: 1,
    name: "Mercedes Classe S",
    category: "Berline de luxe",
    image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    description: "Élégance et confort pour vos déplacements professionnels",
    features: ["Intérieur cuir", "WiFi embarqué", "Minibar", "Sièges massants"],
    capacity: "3 passagers",
    price: "À partir de 120€"
  },
  {
    id: 2,
    name: "Tesla Model S",
    category: "Berline électrique",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    description: "Performance et écologie pour vos trajets urbains",
    features: ["100% électrique", "Autopilot", "Grand écran tactile", "Accélération fulgurante"],
    capacity: "4 passagers",
    price: "À partir de 110€"
  },
  {
    id: 3,
    name: "BMW Série 7",
    category: "Berline de prestige",
    image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    description: "Technologie de pointe et prestance pour vos rendez-vous importants",
    features: ["Sièges Executive", "Système audio Bowers & Wilkins", "Écrans arrière", "Ambiance lumineuse"],
    capacity: "3 passagers",
    price: "À partir de 130€"
  },
  {
    id: 4,
    name: "Mercedes Classe V",
    category: "Van de luxe",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
    description: "Spacieux et élégant pour vos déplacements en groupe",
    features: ["Intérieur modulable", "Tables de travail", "Prises USB et 220V", "Climatisation tri-zone"],
    capacity: "7 passagers",
    price: "À partir de 160€"
  }
];

const FleetSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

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

    // Animation des cartes de véhicules
    cardRefs.current.forEach((card, index) => {
      gsap.fromTo(
        card,
        {
          x: index % 2 === 0 ? -100 : 100,
          opacity: 0,
          scale: 0.8
        },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: 0.2 * index,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=50",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="vehicules" className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Notre Flotte Premium</h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg">
            Des véhicules haut de gamme rigoureusement entretenus pour votre confort et votre sécurité
          </p>
        </div>

        <div className="space-y-12">
          {vehicles.map((vehicle, index) => (
            <div
              key={vehicle.id}
              ref={el => el && (cardRefs.current[index] = el)}
              className={`flex flex-col ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              } bg-gray-800 rounded-lg overflow-hidden shadow-xl`}
            >
              <div className="w-full md:w-1/2 h-64 md:h-auto relative overflow-hidden">
                <motion.img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="absolute w-full h-full object-cover"
                  initial={{ scale: 1 }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.8 } }}
                />
                <div className="absolute inset-0 bg-black bg-opacity-30"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                  <span className="inline-block bg-gold text-black text-xs font-semibold px-3 py-1 rounded-full">
                    {vehicle.category}
                  </span>
                </div>
              </div>

              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
                <h3 className="text-2xl md:text-3xl font-bold mb-2 text-gold">{vehicle.name}</h3>
                <p className="text-gray-300 mb-4">{vehicle.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-2">Caractéristiques :</h4>
                  <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
                    {vehicle.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-gray-300">
                        <svg className="h-4 w-4 mr-2 text-gold" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-auto flex flex-wrap justify-between items-center">
                  <div>
                    <span className="block text-sm text-gray-400">Capacité</span>
                    <span className="font-medium">{vehicle.capacity}</span>
                  </div>
                  <div>
                    <span className="block text-sm text-gray-400">Tarif</span>
                    <span className="font-medium">{vehicle.price}</span>
                  </div>
                  <motion.button
                    className="mt-4 w-full bg-gold hover:bg-opacity-80 text-black font-medium py-2 px-4 rounded-md transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Réserver ce véhicule
                  </motion.button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FleetSection;
