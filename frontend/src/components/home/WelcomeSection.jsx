import React from 'react';
import { motion } from 'framer-motion';

const WelcomeSection = () => {
  return (
    <section className="section bg-white overflow-hidden">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-heading font-black text-[#2e5a27] mb-4 leading-tight">
                Welcome to <br />
                <span className="text-secondary-slate text-5xl md:text-7xl">The Golden Wheels</span>
              </h2>
              
              <h3 className="text-xl md:text-3xl font-heading font-bold text-[#f59e0b] mb-8">
                For the last 15 years (since 2010)
              </h3>
              
              <div className="w-20 h-1.5 bg-[#2e5a27] mb-8"></div>
              
              <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-10 max-w-xl font-medium">
                The Golden Wheels has proudly served farmers, contractors, and businesses across North Kashmir with world-class agricultural machinery and unmatched service support.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="border-l-4 border-[#2e5a27] pl-6">
                  <h4 className="text-3xl font-black text-secondary-slate mb-1">15+</h4>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Years Experience</p>
                </div>
                <div className="border-l-4 border-[#2e5a27] pl-6">
                  <h4 className="text-3xl font-black text-secondary-slate mb-1">5000+</h4>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Happy Farmers</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Collage */}
          <div className="lg:w-1/2 relative w-full max-w-[440px] mx-auto lg:max-w-none aspect-[5/6] md:aspect-auto md:h-[580px] lg:h-[600px]">
            {/* Main Image - Golden Wheels Family Welcome */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85 }}
              className="absolute left-[8%] md:left-auto md:right-0 top-0 w-[84%] md:w-[72%] aspect-[935/1024] rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-xl md:shadow-2xl z-10 border-4 md:border-8 border-white bg-white hover:z-40 transition-all duration-300"
            >
              <img 
                src="/photos/welcome-family.jpg" 
                alt="Welcome to The Golden Wheels Family and Escorts Kubota Limited" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Small Accent Image */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="absolute right-0 md:right-2 bottom-3 md:bottom-0 w-[40%] md:w-[36%] aspect-[4/3] rounded-2xl md:rounded-[1.75rem] overflow-hidden shadow-xl md:shadow-2xl z-20 border-4 md:border-8 border-white bg-white hover:z-40 transition-all duration-300"
            >
              <img 
                src="/photos/hero1.jpg" 
                alt="Happy Farmers with Powertrac" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Featured Wide Image - Digitrac All Black Series */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="absolute left-0 bottom-0 md:bottom-4 w-[72%] md:w-[66%] aspect-[1024/613] rounded-2xl md:rounded-[2rem] overflow-hidden shadow-2xl z-30 border-4 md:border-8 border-white bg-black hover:z-40 transition-all duration-300"
            >
              <img 
                src="/photos/digitrac-black.jpg" 
                alt="Digitrac Tashan Ka Boss All Black Series" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-[#2e5a27]/10 rounded-full blur-3xl -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WelcomeSection;
