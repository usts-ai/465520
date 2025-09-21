import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const menuItems = [
    { name: 'Accueil', href: '#accueil' },
    { name: 'Services', href: '#services' },
    { name: 'Véhicules', href: '#vehicules' },
    { name: 'Tarifs', href: '#tarifs' },
    { name: 'Réservation', href: '#reservation' },
    { name: 'Contact', href: '#contact' },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const menuVariants = {
    closed: { opacity: 0, x: '100%' },
    open: { opacity: 1, x: 0, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: i => ({ 
      opacity: 1, 
      x: 0, 
      transition: { delay: i * 0.1, duration: 0.3 } 
    })
  };

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black bg-opacity-90 py-2' : 'bg-transparent py-4'}`}
      initial="hidden"
      animate="visible"
      variants={headerVariants}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center">
          <motion.div 
            className="text-2xl md:text-3xl font-bold text-white mr-2" 
            whileHover={{ scale: 1.05 }}
          >
            EliteDriver
          </motion.div>
          <motion.span 
            className="hidden md:block text-gold text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Service de chauffeur privé
          </motion.span>
        </div>
        
        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center space-x-6">
          {menuItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className="text-white hover:text-gold transition-colors duration-300 text-sm lg:text-base"
              whileHover={{ scale: 1.1, color: '#D4AF37' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              {item.name}
            </motion.a>
          ))}
          <motion.button
            className="bg-gold hover:bg-opacity-80 text-black font-medium py-2 px-4 rounded-md transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Réserver
          </motion.button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <motion.button 
            className="text-white p-2"
            onClick={toggleMenu}
            whileTap={{ scale: 0.9 }}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div
        className="md:hidden fixed top-0 right-0 w-3/4 h-full bg-black bg-opacity-95 z-50 pt-20 px-6"
        initial="closed"
        animate={menuOpen ? "open" : "closed"}
        variants={menuVariants}
      >
        <div className="flex flex-col space-y-6">
          {menuItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.href}
              className="text-white hover:text-gold py-2 text-xl border-b border-gray-800"
              custom={index}
              variants={itemVariants}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </motion.a>
          ))}
          <motion.button
            className="bg-gold hover:bg-opacity-80 text-black font-medium py-3 px-6 rounded-md mt-4"
            variants={itemVariants}
            custom={menuItems.length}
            whileTap={{ scale: 0.95 }}
          >
            Réserver
          </motion.button>
        </div>
      </motion.div>
    </motion.header>
  );
};

export default Header;
