import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const AuthorizedBadges = () => {
  const navigate = useNavigate();

  const handleBrandClick = (brand) => {
    if (brand === 'Escorts Kubota') {
      // Search by category, name, and brand to be safe
      navigate(`/products?category=Tractors&search=${brand}&brand=${brand}`);
    } else {
      // Search by category and name (search query)
      navigate(`/products?category=Tractors&search=${brand}`);
    }
  };

  return (
    <div className="bg-surface-variant/20 py-10 border-y border-gray-100 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-32 max-w-6xl mx-auto">
          {/* Escorts Kubota */}
          <motion.div 
            whileHover={{ y: -5 }}
            onClick={() => handleBrandClick('Escorts Kubota')}
            className="flex flex-col items-center gap-3 group cursor-pointer"
          >
            <div className="h-16 flex items-center justify-center px-6 rounded-2xl bg-white shadow-sm group-hover:shadow-2xl group-hover:shadow-primary-red/10 transition-all duration-500 border border-gray-50">
              <img 
                src="https://www.escorts.co.in/images/logos/escorts-kubota-logo.png" 
                alt="Escorts Kubota" 
                className="h-10 object-contain group-hover:scale-110 transition-transform duration-500"
                onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
              />
              <div className="flex flex-col items-center">
                 <span className="text-xl font-heading font-black text-secondary-slate">ESCORTS <span className="text-primary-red">KUBOTA</span></span>
              </div>
            </div>
            <span className="text-[10px] uppercase tracking-[0.5em] font-black text-secondary-slate/60 group-hover:text-primary-red transition-colors">Authorized Dealer</span>
          </motion.div>

          {/* Powertrac */}
          <motion.div 
            whileHover={{ y: -5 }}
            onClick={() => handleBrandClick('Powertrac')}
            className="flex flex-col items-center gap-3 group cursor-pointer"
          >
            <div className="h-16 flex items-center justify-center px-8 rounded-2xl bg-white shadow-sm group-hover:shadow-2xl group-hover:shadow-primary-red/10 transition-all duration-500 border border-gray-50">
              <span className="text-3xl font-heading font-black text-secondary-slate group-hover:text-primary-red transition-all duration-300 tracking-tighter">POWERTRAC</span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.5em] font-black text-secondary-slate/60 group-hover:text-primary-red transition-colors">Premium Partner</span>
          </motion.div>

          {/* Digitrac */}
          <motion.div 
            whileHover={{ y: -5 }}
            onClick={() => handleBrandClick('Digitrac')}
            className="flex flex-col items-center gap-3 group cursor-pointer"
          >
            <div className="h-16 flex items-center justify-center px-8 rounded-2xl bg-white shadow-sm group-hover:shadow-2xl group-hover:shadow-accent-teal/10 transition-all duration-500 border border-gray-50">
              <span className="text-3xl font-heading font-black text-secondary-slate group-hover:text-accent-teal transition-all duration-300 tracking-tighter">DIGITRAC</span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.5em] font-black text-secondary-slate/60 group-hover:text-accent-teal transition-colors">Authorized Partner</span>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative background accents */}
      <div className="absolute top-0 right-0 w-96 h-full bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-96 h-full bg-gradient-to-r from-white to-transparent pointer-events-none"></div>
    </div>
  );
};

export default AuthorizedBadges;
