import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const AuthorizedBadges = ({ isHero = false }) => {
  const navigate = useNavigate();

  const handleBrandClick = (brand, category = 'Tractors', doSearch = true) => {
    // Search by category and name (search query) if doSearch is true
    const searchParam = doSearch ? `&search=${encodeURIComponent(brand)}` : '';
    navigate(`/products?category=${encodeURIComponent(category)}${searchParam}`);
    
    // Smooth scroll to the products area if we're on or heading to the products page
    setTimeout(() => {
      const element = document.getElementById('products-display');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const content = (
    <div className={`grid grid-cols-3 md:flex md:flex-nowrap justify-center items-center gap-2 sm:gap-12 md:gap-24 max-w-5xl mx-auto px-4 ${isHero ? '' : 'relative z-10'}`}>
      
      {/* Powertrac */}
      <motion.div 
        whileHover={{ y: -5 }}
        onClick={() => handleBrandClick('Powertrac')}
        className="flex flex-col items-center gap-1 sm:gap-3 group cursor-pointer"
      >
        <div className="h-12 sm:h-16 flex items-center justify-center px-1 sm:px-8 rounded-lg sm:rounded-2xl bg-white shadow-sm group-hover:shadow-2xl group-hover:shadow-primary-red/10 transition-all duration-500 border border-gray-50 w-full">
          <span className="text-[12px] sm:text-2xl lg:text-3xl font-heading font-black text-secondary-slate group-hover:text-primary-red transition-all duration-300 tracking-tighter uppercase">POWERTRAC</span>
        </div>
        <span className={`text-[8px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.5em] font-black group-hover:text-primary-red transition-colors text-center ${isHero ? 'text-white/60' : 'text-secondary-slate/60'}`}>Premium Partner</span>
      </motion.div>

      {/* Digitrac */}
      <motion.div 
        whileHover={{ y: -5 }}
        onClick={() => handleBrandClick('Digitrac')}
        className="flex flex-col items-center gap-1 sm:gap-3 group cursor-pointer"
      >
        <div className="h-12 sm:h-16 flex items-center justify-center px-1 sm:px-8 rounded-lg sm:rounded-2xl bg-white shadow-sm group-hover:shadow-2xl group-hover:shadow-accent-teal/10 transition-all duration-500 border border-gray-50 w-full">
          <span className="text-[12px] sm:text-2xl lg:text-3xl font-heading font-black text-secondary-slate group-hover:text-accent-teal transition-all duration-300 tracking-tighter uppercase">DIGITRAC</span>
        </div>
        <span className={`text-[8px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.5em] font-black group-hover:text-accent-teal transition-colors text-center ${isHero ? 'text-white/60' : 'text-secondary-slate/60'}`}>Authorized Partner</span>
      </motion.div>

      {/* Greaves 3 Wheeler */}
      <motion.div 
        whileHover={{ y: -5 }}
        onClick={() => handleBrandClick('Greaves', 'Greaves 3 Wheeler', false)}
        className="flex flex-col items-center gap-1 sm:gap-3 group cursor-pointer"
      >
        <div className="h-12 sm:h-16 flex items-center justify-center px-1 sm:px-8 rounded-lg sm:rounded-2xl bg-white shadow-sm group-hover:shadow-2xl group-hover:shadow-primary-red/10 transition-all duration-500 border border-gray-50 w-full">
          <div className="flex flex-col items-center">
             <span className="text-[11px] sm:text-xl lg:text-2xl font-heading font-black text-secondary-slate uppercase leading-none">Greaves</span>
             <span className="text-[7px] sm:text-[10px] font-heading font-bold text-primary-red uppercase tracking-widest mt-0.5">3 Wheeler</span>
          </div>
        </div>
        <span className={`text-[8px] sm:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.5em] font-black group-hover:text-primary-red transition-colors text-center ${isHero ? 'text-white/60' : 'text-secondary-slate/60'}`}>Authorized Dealer</span>
      </motion.div>

    </div>
  );

  if (isHero) return content;

  return (
    <div className="bg-surface-variant/20 py-6 md:py-10 border-y border-gray-100 relative overflow-hidden">
      <div className="container-custom relative z-10">
        {content}
      </div>
      
      {/* Decorative background accents */}
      <div className="hidden md:block absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-white to-transparent pointer-events-none opacity-50"></div>
      <div className="hidden md:block absolute top-0 left-0 w-64 h-full bg-gradient-to-r from-white to-transparent pointer-events-none opacity-50"></div>
    </div>
  );
};

export default AuthorizedBadges;
