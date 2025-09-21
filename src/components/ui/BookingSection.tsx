import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BookingStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const steps: BookingStep[] = [
  {
    id: 1,
    title: "Sélectionnez votre service",
    description: "Choisissez parmi notre gamme de services premium adaptés à vos besoins.",
    icon: "M17 8l4 4m0 0l-4 4m4-4H3"
  },
  {
    id: 2,
    title: "Choisissez votre véhicule",
    description: "Berline, SUV ou van de luxe, sélectionnez le véhicule parfait pour votre trajet.",
    icon: "M19 9l-7 7-7-7"
  },
  {
    id: 3,
    title: "Planifiez votre trajet",
    description: "Indiquez les lieux de prise en charge, de dépose et vos horaires préférés.",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
  },
  {
    id: 4,
    title: "Confirmez et payez",
    description: "Finalisez votre réservation en toute sécurité via notre plateforme de paiement.",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
  }
];

const BookingSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    vehicle: "",
    pickup: "",
    dropoff: "",
    date: "",
    time: "",
    passengers: "1",
    specialRequests: ""
  });
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement[]>([]);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleNextStep = () => {
    if (activeStep < 4) {
      setActiveStep(activeStep + 1);
    }
  };
  
  const handlePrevStep = () => {
    if (activeStep > 1) {
      setActiveStep(activeStep - 1);
    }
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dans une application réelle, ici on enverrait les données au backend
    console.log("Réservation soumise:", formData);
    // Affichage d'une confirmation
    alert("Votre demande de réservation a été enregistrée avec succès !");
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
    
    // Animation du formulaire
    gsap.fromTo(
      formRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        scrollTrigger: {
          trigger: formRef.current,
          start: "top bottom-=50",
          toggleActions: "play none none reverse"
        }
      }
    );
    
    // Animation des étapes
    stepsRef.current.forEach((step, index) => {
      gsap.fromTo(
        step,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.2 * index,
          ease: "power3.out",
          scrollTrigger: {
            trigger: step,
            start: "top bottom-=20",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Animation pour les transitions entre les étapes du formulaire
  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, x: -50, transition: { duration: 0.5 } }
  };

  return (
    <section ref={sectionRef} id="reservation" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Réservez votre chauffeur</h2>
          <div className="w-20 h-1 bg-gold mx-auto mb-6"></div>
          <p className="max-w-2xl mx-auto text-gray-600 text-lg">
            Un processus simple et rapide pour réserver votre service de chauffeur privé en quelques clics
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Étapes de réservation */}
          <div className="w-full lg:w-1/3">
            <div className="bg-gray-100 rounded-xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6">Comment ça marche</h3>
              <div className="space-y-8">
                {steps.map((step, index) => (
                  <div 
                    key={step.id}
                    ref={(el) => { if (el) stepsRef.current[index] = el; }}
                    className={`flex ${activeStep === step.id ? 'opacity-100' : 'opacity-70'} transition-opacity duration-300`}
                  >
                    <div className={`relative flex items-center justify-center w-12 h-12 rounded-full mr-4 ${
                      activeStep === step.id ? 'bg-gold text-black' : 
                      activeStep > step.id ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'
                    } transition-colors duration-300`}>
                      {activeStep > step.id ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <span className="text-xl font-bold">{step.id}</span>
                      )}
                      {index < steps.length - 1 && (
                        <div className={`absolute top-12 left-1/2 transform -translate-x-1/2 w-1 h-8 ${
                          activeStep > step.id ? 'bg-green-600' : 'bg-gray-300'
                        } transition-colors duration-300`}></div>
                      )}
                    </div>
                    <div className="pt-2">
                      <h4 className="text-lg font-semibold">{step.title}</h4>
                      <p className="text-gray-600 text-sm mt-1">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Formulaire de réservation */}
          <div className="w-full lg:w-2/3" ref={formRef}>
            <div className="bg-white shadow-xl rounded-xl p-6 md:p-10 border border-gray-200">
              <form onSubmit={handleSubmit}>
                <div className="mb-8 flex justify-between items-center">
                  <h3 className="text-2xl font-bold">
                    {steps.find(step => step.id === activeStep)?.title || "Réserver"}
                  </h3>
                  <div className="flex space-x-2">
                    {steps.map(step => (
                      <div
                        key={step.id}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          activeStep === step.id ? 'bg-gold w-8' : 
                          activeStep > step.id ? 'bg-green-600' : 'bg-gray-300'
                        }`}
                      ></div>
                    ))}
                  </div>
                </div>

                {/* Étape 1 : Sélection du service */}
                {activeStep === 1 && (
                  <motion.div 
                    key="step1"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={formVariants}
                  >
                    <div className="mb-6">
                      <label className="block text-gray-700 text-sm font-bold mb-2">
                        Type de service
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
                        required
                      >
                        <option value="">Sélectionnez un service</option>
                        <option value="airport">Transfert aéroport</option>
                        <option value="business">Événements professionnels</option>
                        <option value="wedding">Mariages & cérémonies</option>
                        <option value="tourism">Circuits touristiques</option>
                        <option value="vip">Service VIP</option>
                        <option value="hotel">Navettes hôtels</option>
                      </select>
                    </div>
                    <div className="flex justify-end mt-8">
                      <motion.button
                        type="button"
                        onClick={handleNextStep}
                        className="bg-gold hover:bg-opacity-80 text-black font-semibold py-3 px-8 rounded-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!formData.service}
                      >
                        Suivant
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Étape 2 : Choix du véhicule */}
                {activeStep === 2 && (
                  <motion.div 
                    key="step2"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={formVariants}
                  >
                    <div className="mb-6">
                      <label className="block text-gray-700 text-sm font-bold mb-2">
                        Type de véhicule
                      </label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                          { id: "berline", name: "Berline de luxe", desc: "Mercedes Classe S, BMW Série 7" },
                          { id: "suv", name: "SUV Premium", desc: "Range Rover, Audi Q7" },
                          { id: "electric", name: "Véhicule électrique", desc: "Tesla Model S/X, Porsche Taycan" },
                          { id: "van", name: "Van de luxe", desc: "Mercedes Classe V, jusqu'à 7 passagers" }
                        ].map(vehicle => (
                          <motion.div
                            key={vehicle.id}
                            whileHover={{ scale: 1.03 }}
                            className={`border ${formData.vehicle === vehicle.id ? 'border-gold bg-gold bg-opacity-10' : 'border-gray-200'} rounded-lg p-4 cursor-pointer transition-all duration-300`}
                            onClick={() => setFormData(prev => ({ ...prev, vehicle: vehicle.id }))}
                          >
                            <div className="flex items-center">
                              <input
                                type="radio"
                                name="vehicle"
                                id={vehicle.id}
                                value={vehicle.id}
                                checked={formData.vehicle === vehicle.id}
                                onChange={handleInputChange}
                                className="mr-3 h-4 w-4 text-gold"
                              />
                              <div>
                                <label htmlFor={vehicle.id} className="text-lg font-medium">
                                  {vehicle.name}
                                </label>
                                <p className="text-sm text-gray-500">{vehicle.desc}</p>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between mt-8">
                      <motion.button
                        type="button"
                        onClick={handlePrevStep}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-8 rounded-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Précédent
                      </motion.button>
                      <motion.button
                        type="button"
                        onClick={handleNextStep}
                        className="bg-gold hover:bg-opacity-80 text-black font-semibold py-3 px-8 rounded-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!formData.vehicle}
                      >
                        Suivant
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Étape 3 : Planification du trajet */}
                {activeStep === 3 && (
                  <motion.div 
                    key="step3"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={formVariants}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                          Adresse de prise en charge
                        </label>
                        <input
                          type="text"
                          name="pickup"
                          value={formData.pickup}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
                          placeholder="Adresse complète"
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                          Adresse de destination
                        </label>
                        <input
                          type="text"
                          name="dropoff"
                          value={formData.dropoff}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
                          placeholder="Adresse complète"
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                          Date
                        </label>
                        <input
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                          Heure
                        </label>
                        <input
                          type="time"
                          name="time"
                          value={formData.time}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2">
                          Nombre de passagers
                        </label>
                        <select
                          name="passengers"
                          value={formData.passengers}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
                        >
                          {[1, 2, 3, 4, 5, 6, 7].map(num => (
                            <option key={num} value={num.toString()}>
                              {num} {num === 1 ? 'passager' : 'passagers'}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="mb-4 mt-2">
                      <label className="block text-gray-700 text-sm font-bold mb-2">
                        Demandes spéciales (optionnel)
                      </label>
                      <textarea
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gold"
                        rows={3}
                        placeholder="Siège bébé, arrêt supplémentaire, etc."
                      ></textarea>
                    </div>
                    <div className="flex justify-between mt-8">
                      <motion.button
                        type="button"
                        onClick={handlePrevStep}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-8 rounded-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Précédent
                      </motion.button>
                      <motion.button
                        type="button"
                        onClick={handleNextStep}
                        className="bg-gold hover:bg-opacity-80 text-black font-semibold py-3 px-8 rounded-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!formData.pickup || !formData.dropoff || !formData.date || !formData.time}
                      >
                        Suivant
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {/* Étape 4 : Confirmation et paiement */}
                {activeStep === 4 && (
                  <motion.div 
                    key="step4"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={formVariants}
                  >
                    <div className="bg-gray-100 rounded-lg p-6 mb-6">
                      <h4 className="text-lg font-semibold mb-3">Récapitulatif de votre réservation</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Service :</span>
                          <span className="font-medium">
                            {
                              formData.service === "airport" ? "Transfert aéroport" :
                              formData.service === "business" ? "Événements professionnels" :
                              formData.service === "wedding" ? "Mariages & cérémonies" :
                              formData.service === "tourism" ? "Circuits touristiques" :
                              formData.service === "vip" ? "Service VIP" :
                              formData.service === "hotel" ? "Navettes hôtels" : ""
                            }
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Véhicule :</span>
                          <span className="font-medium">
                            {
                              formData.vehicle === "berline" ? "Berline de luxe" :
                              formData.vehicle === "suv" ? "SUV Premium" :
                              formData.vehicle === "electric" ? "Véhicule électrique" :
                              formData.vehicle === "van" ? "Van de luxe" : ""
                            }
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Date et heure :</span>
                          <span className="font-medium">{formData.date} à {formData.time}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Prise en charge :</span>
                          <span className="font-medium">{formData.pickup}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Destination :</span>
                          <span className="font-medium">{formData.dropoff}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Passagers :</span>
                          <span className="font-medium">{formData.passengers}</span>
                        </div>
                        {formData.specialRequests && (
                          <div className="flex justify-between">
                            <span className="text-gray-600">Demandes spéciales :</span>
                            <span className="font-medium">{formData.specialRequests}</span>
                          </div>
                        )}
                        <div className="border-t border-gray-300 my-3 pt-3">
                          <div className="flex justify-between font-bold">
                            <span>Prix estimé :</span>
                            <span>240,00 €</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1">
                            *Le prix final peut varier en fonction de la durée exacte et de la distance parcourue
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between mt-8">
                      <motion.button
                        type="button"
                        onClick={handlePrevStep}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-8 rounded-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Précédent
                      </motion.button>
                      <motion.button
                        type="submit"
                        className="bg-gold hover:bg-opacity-80 text-black font-semibold py-3 px-8 rounded-md transition-all duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Confirmer et payer
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
