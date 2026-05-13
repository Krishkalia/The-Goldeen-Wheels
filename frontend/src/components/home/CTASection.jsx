import React from 'react';
import { motion } from 'framer-motion';
import Phone from 'lucide-react/icons/phone';
import MessageSquare from 'lucide-react/icons/message-square';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="section bg-white">
      <div className="container-custom">
        <div className="bg-secondary-slate rounded-[2.5rem] overflow-hidden relative shadow-2xl border border-white/10">
          {/* Landscape Background Image */}
          <div className="absolute inset-0 opacity-40">
            <img 
              src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2000&auto=format&fit=crop" 
              className="w-full h-full object-cover"
              alt="Landscape"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary-slate via-secondary-slate/60 to-transparent"></div>
          </div>
          
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-24 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="text-center lg:text-left max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
                Ready to Upgrade Your Farming Machinery?
              </h2>
              <p className="text-white/80 text-lg mb-0">
                Get in touch with our experts today for personalized advice and the best deals on Escorts Kubota machinery.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a href="tel:+917006108083" className="btn bg-white text-primary-red hover:bg-gray-100 flex items-center justify-center gap-2 font-bold py-4 px-8">
                <Phone size={20} />
                Call +91 7006108083
              </a>
              <Link to="/contact" className="btn bg-secondary-black text-white hover:bg-opacity-90 flex items-center justify-center gap-2 font-bold py-4 px-8">
                <MessageSquare size={20} />
                Inquire Online
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
