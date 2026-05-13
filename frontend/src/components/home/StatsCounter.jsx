import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';

const stats = [
  { label: "Years of Service", value: 15, suffix: "+" },
  { label: "Happy Customers", value: 5000, suffix: "+" },
  { label: "Branches Across Kashmir", value: 3, suffix: "" },
  { label: "Authorized Dealer", value: 100, suffix: "%" }
];

const StatsCounter = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true });

  useEffect(() => {
    if (isInView) {
      const targets = document.querySelectorAll('.stat-number');
      targets.forEach(target => {
        const value = parseInt(target.getAttribute('data-value'));
        gsap.to(target, {
          innerText: value,
          duration: 2.5,
          snap: { innerText: 1 },
          ease: "power1.inOut"
        });
      });
    }
  }, [isInView]);

  return (
    <section ref={sectionRef} className="py-20 bg-secondary-slate text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img 
          src="https://images.unsplash.com/photo-1498402273752-4a02f10921f0?q=80&w=2000&auto=format&fit=crop" 
          className="w-full h-full object-cover"
          alt="Farmland"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary-slate via-transparent to-secondary-slate"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="text-4xl md:text-6xl font-heading font-bold text-accent-teal mb-2 flex">
                <span className="stat-number" data-value={stat.value}>0</span>
                <span>{stat.suffix}</span>
              </div>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-xs md:text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsCounter;
