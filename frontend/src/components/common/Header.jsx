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
      <nav className={`w-full z-[100] sticky top-0 transition-all duration-300 ${isScrolled || isOpen ? 'bg-white shadow-md py-2' : 'bg-white py-4'}`}>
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
            <button className="lg:hidden text-secondary-slate" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Nav Menu - Inside Nav to ensure sticky behavior */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-white border-t border-gray-100 mt-4 overflow-hidden"
              >
                <div className="py-6 flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      className="text-lg font-semibold text-secondary-slate border-b border-gray-50 pb-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </header>
  );
};

export default Header;
