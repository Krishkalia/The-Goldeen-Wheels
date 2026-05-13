import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ArrowRight from 'lucide-react/icons/arrow-right';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const CategoryCards = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories((res.data.data || []).filter(c => c.status === 'Active'));
      } catch (err) {
        console.error("Error fetching categories:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  if (loading || categories.length === 0) return null;

  return (
    <section className="section bg-surface">
      <div className="container-custom">
        <div className="text-center mb-16">
          <span className="text-primary-red font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Solutions</span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary-slate">Browse by Category</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative h-[320px] rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-all duration-500"
            >
              <img 
                src={category.image || 'https://images.unsplash.com/photo-1594488311317-0238e833633d?q=80&w=600&auto=format&fit=crop'} 
                alt={category.name}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary-black/90 via-secondary-black/20 to-transparent"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <h3 className="text-xl font-heading font-bold text-white mb-4 uppercase tracking-wider">{category.name}</h3>
                <Link 
                  to={`/products`} 
                  onClick={() => {
                    // Since we can't easily set state in another page via Link without complex state management or URL params, 
                    // we'll just link to products. If we wanted to filter, we'd use ?category=...
                  }}
                  className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white group-hover:bg-primary-red transition-all"
                >
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;
