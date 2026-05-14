import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Phone from 'lucide-react/icons/phone';
import Mail from 'lucide-react/icons/mail';
import MapPin from 'lucide-react/icons/map-pin';
import Menu from 'lucide-react/icons/menu';
import X from 'lucide-react/icons/x';
import { motion, AnimatePresence } from 'framer-motion';

import logo from '../../assets/logo.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tractors & Spare Parts', path: '/products' },
    { name: 'About us', path: '/about' },
    { name: 'Events', path: '/events' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact us', path: '/contact' },
  ];

  return (
    <header className="w-full z-50">
      {/* Top Bar */}
      <div className="bg-primary-red text-white py-2 text-sm hidden md:block">
        <div className="container-custom flex justify-between items-center">
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>THE GOLDEN WHEELS, MAIDAN CHOGAL, HANDWARA, KUPWARA, J&K - 193221</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone size={14} />
              <span>+91 70061 08083</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={14} />
              <span>goldenwheelskmr@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Container */}
      <nav className={`transition-all duration-300 w-full z-40 ${isScrolled ? 'bg-white shadow-md py-2 fixed top-0 left-0' : 'bg-white py-4 relative'}`}>
        <div className="container-custom">
          <div className="flex justify-between items-center">
            {/* Logo & Brand */}
            <Link to="/" className="flex items-center gap-4 group">
              <img src={logo} alt="TGW Logo" className={`${isScrolled ? 'h-12' : 'h-16 md:h-20'} w-auto transition-all duration-300 group-hover:scale-110`} />
              <div className="flex flex-col">
                <span className={`font-heading font-bold text-primary-red leading-none transition-all ${isScrolled ? 'text-lg' : 'text-xl md:text-2xl'}`}>The Golden</span>
                <span className={`font-heading font-bold text-secondary-slate leading-none transition-all ${isScrolled ? 'text-lg' : 'text-xl md:text-2xl'}`}>Wheels</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-semibold uppercase tracking-wider transition-colors relative group ${
                    location.pathname === link.path ? 'text-accent-teal' : 'text-secondary-slate hover:text-accent-teal'
                  }`}
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 w-full h-0.5 bg-accent-teal transition-transform duration-300 ${
                    location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}></span>
                </Link>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden text-secondary-slate z-[60]" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} className="text-primary-red" /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Menu Overlay - FIXED to screen */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-secondary-black/60 backdrop-blur-sm z-[50] lg:hidden"
            />
            {/* Menu Content */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-[80%] max-w-[300px] bg-white z-[55] lg:hidden shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <span className="font-heading font-bold text-primary-red">MENU</span>
              </div>
              <div className="p-8 flex flex-col gap-6 overflow-y-auto">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-lg font-bold uppercase tracking-wider transition-colors ${
                      location.pathname === link.path ? 'text-primary-red' : 'text-secondary-slate'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
              <div className="mt-auto p-8 bg-gray-50">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-4">Quick Contact</p>
                <a href="tel:+917006108083" className="flex items-center gap-3 text-sm font-bold text-secondary-slate mb-3">
                  <div className="w-8 h-8 bg-primary-red/10 text-primary-red rounded-lg flex items-center justify-center">
                    <Phone size={14} />
                  </div>
                  +91 70061 08083
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
