import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Search from 'lucide-react/icons/search';
import ChevronRight from 'lucide-react/icons/chevron-right';
import Maximize2 from 'lucide-react/icons/maximize-2';
import api from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';



import X from 'lucide-react/icons/x';

const categories = ['All', 'Tractors', 'Spare Parts', 'Field Work', 'Showroom', 'Service', 'Team', 'Delivery'];

const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await api.get('/gallery');
        setGalleryItems(res.data.data || []);
      } catch (err) {
        console.error("Error fetching gallery:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGallery();
  }, []);

  if (loading) return <LoadingSpinner />;

  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary-slate overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary-slate via-secondary-slate/80 to-transparent"></div>
        </div>
        
        <div className="container-custom relative z-10 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-6xl font-heading font-bold text-white uppercase tracking-tight"
          >
            Machinery Gallery
          </motion.h1>
          <div className="w-12 md:w-20 h-1 md:h-1.5 bg-primary-red mx-auto mt-6 md:mt-8 mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto font-medium text-sm md:text-base px-4">
            Explore our range of heavy-duty tractors and genuine parts in action. Engineered for rugged reliability and precision performance.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 md:py-12 border-b border-gray-50 overflow-x-auto no-scrollbar">
        <div className="container-custom">
          <div className="flex md:flex-wrap justify-start md:justify-center gap-3 md:gap-4 min-w-max md:min-w-0 px-4 md:px-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 md:px-6 py-2 rounded-full text-[10px] md:text-sm font-bold transition-all whitespace-nowrap ${
                  filter === cat 
                    ? 'bg-accent-teal text-white shadow-md' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section">
        <div className="container-custom">
          <motion.div 
            layout
            className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
          >
            <AnimatePresence>
              {filteredItems.map(item => (
                <motion.div
                  key={item._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
                  onClick={() => setSelectedImage(item)}
                >
                  <img 
                    src={item.images?.[0]?.url || 'https://placehold.co/600x400?text=No+Image'} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-secondary-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-6">
                    <Maximize2 size={32} className="mb-4 text-accent-teal" />
                    <span className="text-xs uppercase tracking-widest font-bold text-accent-teal mb-2">{item.category}</span>
                    <h4 className="text-lg font-heading font-bold text-center">{item.title}</h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-secondary-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={40} />
            </button>
            
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-5xl w-full h-full flex flex-col justify-center items-center gap-8"
              onClick={e => e.stopPropagation()}
            >
              <img 
                src={selectedImage.images?.[0]?.url || 'https://placehold.co/600x400?text=No+Image'} 
                alt={selectedImage.title} 
                className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="text-center">
                <span className="text-accent-teal uppercase tracking-[0.3em] font-bold text-sm mb-2 block">
                  {selectedImage.category}
                </span>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white">
                  {selectedImage.title}
                </h2>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
