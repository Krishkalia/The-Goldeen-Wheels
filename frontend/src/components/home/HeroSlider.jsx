import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import ChevronLeft from 'lucide-react/icons/chevron-left';
import ChevronRight from 'lucide-react/icons/chevron-right';

const slides = [
  {
    id: 1,
    title: "North Kashmir’s Trusted Tractor Dealer",
    subtitle: "Powering Farmers Since 2010",
    description: "Your trusted partner for premium Escorts Kubota machinery, genuine spare parts, and unmatched professional service.",
    image: "/photos/hero1.jpg",
    cta: "Explore Now",
    link: "#featured-products"
  },
  {
    id: 2,
    title: "Driving Trust, Power & Progress",
    subtitle: "Authorized Dealer for Escorts Kubota Limited",
    description: "Experience the power and durability of Powertrac and Digitrac tractors, designed to handle the toughest terrains.",
    image: "/photos/hero2.jpg",
    cta: "About Us",
    link: "/about"
  },
  {
    id: 3,
    title: "Your Trusted Partner in Agriculture",
    subtitle: "Genuine Spare Parts & Expert Service",
    description: "We stock a comprehensive range of genuine Escorts Kubota parts to ensure your machinery stays in peak condition.",
    image: "/photos/reduced.jpg",
    cta: "Browse Parts",
    link: "/products"
  },
  {
    id: 4,
    title: "North Kashmir's Finest Showroom",
    subtitle: "Visit Us Today",
    description: "Come visit our state-of-the-art showroom in Handwara and explore the latest in agricultural technology.",
    image: "/photos/hero-showroom.jpg",
    cta: "Get Directions",
    link: "https://www.google.com/maps/dir/?api=1&destination=The+Golden+Wheels+Handwara"
  },
  {
    id: 5,
    title: "Built for Every Field & Farmer",
    subtitle: "Welcome to The Golden Wheels Family",
    description: "Discover our complete lineup of Powertrac and Digitrac tractors engineered for superior mileage, unmatched power, and dependable after-sales support.",
    image: "/photos/hero-family-fleet.jpg",
    cta: "Explore Tractors",
    link: "/products"
  }
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <section className="relative h-[45vh] md:h-[65vh] overflow-hidden bg-secondary-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          {/* Background Image with Overlay */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10s] md:scale-110"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-secondary-black/90 md:from-secondary-black/80 via-secondary-black/40 to-transparent"></div>
          </div>

          {/* Content */}
          <div className="relative h-full container-custom flex items-center px-6">
            <div className="max-w-2xl text-white">
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-accent-teal font-heading font-bold uppercase tracking-widest text-[10px] md:text-base block mb-3 md:mb-4"
              >
                {slides[current].subtitle}
              </motion.span>
              <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-2xl md:text-6xl font-heading font-bold mb-4 md:mb-6 leading-tight uppercase"
              >
                {slides[current].title}
              </motion.h1>
              <motion.p
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-sm md:text-lg text-gray-300 mb-8 md:mb-10 leading-relaxed max-w-xl line-clamp-3 md:line-clamp-none"
              >
                {slides[current].description}
              </motion.p>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.8, type: 'spring', stiffness: 100 }}
              >
                {slides[current].link.startsWith('http') ? (
                  <a 
                    href={slides[current].link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary-red text-white px-6 md:px-8 py-3 md:py-4 rounded-sm font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 group hover:bg-secondary-black transition-colors w-fit"
                  >
                    {slides[current].cta}
                    <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </a>
                ) : slides[current].link.startsWith('#') ? (
                  <button 
                    onClick={() => document.getElementById(slides[current].link.substring(1))?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-primary-red text-white px-6 md:px-8 py-3 md:py-4 rounded-sm font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 group hover:bg-secondary-black transition-colors w-fit"
                  >
                    {slides[current].cta}
                    <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </button>
                ) : (
                  <Link 
                    to={slides[current].link}
                    className="bg-primary-red text-white px-6 md:px-8 py-3 md:py-4 rounded-sm font-bold uppercase tracking-widest text-[10px] md:text-xs flex items-center gap-2 group hover:bg-secondary-black transition-colors w-fit"
                  >
                    {slides[current].cta}
                    <ChevronRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <div className="absolute bottom-10 right-10 flex gap-4 z-10">
        <button 
          onClick={prevSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-secondary-black transition-all"
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-secondary-black transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-2 md:gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`transition-all duration-300 rounded-full ${
              current === index ? 'w-6 md:w-8 h-1.5 md:h-2 bg-accent-teal' : 'w-1.5 md:w-2 h-1.5 md:h-2 bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;
