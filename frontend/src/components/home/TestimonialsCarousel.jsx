import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import Quote from 'lucide-react/icons/quote';
import Star from 'lucide-react/icons/star';
import { motion } from 'framer-motion';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: "Mohammad Ashraf",
    role: "Apple Orchard Owner",
    content: "The Golden Wheels provided me with a Digitrac tractor that has transformed my farm productivity. Their service is truly exceptional.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=ashraf"
  },
  {
    id: 2,
    name: "Sajad Ahmad",
    role: "Contractor",
    content: "I've been buying spare parts from here for years. They always have genuine parts in stock and the technical team is very knowledgeable.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=sajad"
  },
  {
    id: 3,
    name: "Ghulam Nabi",
    role: "Progressive Farmer",
    content: "Their transparency in pricing and excellent after-sales support makes them the best machinery dealer in North Kashmir.",
    rating: 5,
    image: "https://i.pravatar.cc/150?u=ghulam"
  }
];

const TestimonialsCarousel = () => {
  return (
    <section className="section bg-surface/30">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-primary-red font-bold uppercase tracking-widest text-sm mb-2 block">Client Stories</span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-slate">What Our Customers Say</h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          className="pb-16"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <motion.div 
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-lg border border-gray-100 shadow-sm h-full flex flex-col"
              >
                <div className="flex items-center gap-1 text-accent-gold mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <Quote size={40} className="text-accent-teal/10 absolute top-8 right-8" />
                <p className="text-gray-500 italic mb-8 flex-grow">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-heading font-bold text-secondary-slate text-sm">{testimonial.name}</h4>
                    <p className="text-gray-400 text-xs">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
