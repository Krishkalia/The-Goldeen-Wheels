import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ArrowRight from 'lucide-react/icons/arrow-right';
import Star from 'lucide-react/icons/star';
import { Link } from 'react-router-dom';
import api from '../../services/api';



const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await api.get('/products');
        // Take first 3 for featured
        setProducts((res.data.data || []).filter(p => p.status === 'Active').slice(0, 3));
      } catch (err) {
        console.error("Error fetching featured products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) return null;

  return (
    <section id="featured-products" className="section bg-white">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-accent-teal font-bold uppercase tracking-widest text-sm mb-2 block">Our Top Machinery</span>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-slate">Featured Products</h2>
          </div>
          <Link to="/products" className="text-primary-red font-bold flex items-center gap-2 hover:gap-3 transition-all group">
            View All Products <ArrowRight size={20} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -20, scale: 1.02 }}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_25px_60px_rgba(0,0,0,0.15)] transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                <img 
                  src={product.images && product.images[0] ? product.images[0].url : 'https://placehold.co/600x400?text=No+Image'} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                {product.onSale && (
                  <div className="absolute top-6 left-6 bg-primary-red text-white text-[10px] font-bold px-4 py-2 rounded-lg uppercase tracking-widest shadow-lg">
                    On Sale
                  </div>
                )}
                <div className="absolute inset-0 bg-secondary-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Link to={`/products/${product._id}`} className="btn-primary transform scale-90 group-hover:scale-100 transition-transform duration-500">
                    View Details
                  </Link>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-8">
                <div className="flex justify-between items-start mb-2 sm:mb-4">
                  <span className="text-accent-teal text-[8px] sm:text-[10px] font-bold uppercase tracking-[0.2em]">{product.category}</span>
                  <div className="flex items-center gap-1 sm:gap-1.5 text-accent-gold">
                    <Star size={10} fill="currentColor" className="sm:w-3.5 sm:h-3.5" />
                    <span className="text-[10px] sm:text-xs font-black text-secondary-slate">{product.rating}</span>
                  </div>
                </div>
                <h3 className="text-sm sm:text-2xl font-heading font-bold mb-3 sm:mb-6 group-hover:text-primary-red transition-colors leading-tight line-clamp-2">
                  {product.name}
                </h3>
                
                {/* Specs */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {product.specifications?.hp && (
                    <span className="bg-gray-50 text-gray-500 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-gray-100">
                      {product.specifications.hp} HP
                    </span>
                  )}
                  {product.specifications?.wheelDrive && (
                    <span className="bg-gray-50 text-gray-500 text-[10px] font-bold px-3 py-1.5 rounded-lg border border-gray-100">
                      {product.specifications.wheelDrive}
                    </span>
                  )}
                </div>

                <div className="flex justify-between items-center pt-3 sm:pt-6 border-t border-gray-50">
                  <span className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-gray-400">Request Quotation</span>
                  <Link 
                    to={`/products/${product._id}`}
                    className="bg-gray-50 p-2 sm:p-3 rounded-lg sm:rounded-xl text-secondary-slate hover:bg-primary-red hover:text-white transition-all shadow-sm"
                  >
                    <ArrowRight size={16} className="sm:w-5 sm:h-5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
