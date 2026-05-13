import React from 'react';
import { motion } from 'framer-motion';

const LoadingSpinner = ({ fullPage = false }) => {
  return (
    <div className={`flex items-center justify-center ${fullPage ? 'fixed inset-0 bg-white/80 z-[200]' : 'h-64'}`}>
      <div className="relative">
        {/* Outer Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-4 border-gray-100 border-t-primary-red rounded-full"
        />
        {/* Inner Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-accent-teal rounded-full scale-75 opacity-50"
        />
        {/* Logo Center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 bg-secondary-slate rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
