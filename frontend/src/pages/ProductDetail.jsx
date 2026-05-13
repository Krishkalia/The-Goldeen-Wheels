import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Star from 'lucide-react/icons/star';
import Check from 'lucide-react/icons/check';
import Download from 'lucide-react/icons/download';
import Phone from 'lucide-react/icons/phone';
import Mail from 'lucide-react/icons/mail';
import ChevronLeft from 'lucide-react/icons/chevron-left';
import ChevronRight from 'lucide-react/icons/chevron-right';
import Info from 'lucide-react/icons/info';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';



const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState('specs');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await api.get(`/products/${id}`);
        setProduct(res.data.data);
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (!product) return <div className="py-20 text-center font-heading font-bold text-secondary-slate">Product not found</div>;

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 py-4 border-b border-gray-100">
        <div className="container-custom">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <Link to="/" className="hover:text-primary-red transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/products" className="hover:text-primary-red transition-colors">Products</Link>
            <ChevronRight size={12} />
            <span className="text-secondary-slate">{product.name}</span>
          </div>
        </div>
      </div>

      <section className="py-12 md:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Image Gallery */}
            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-[4/3] rounded-xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm"
              >
                <img 
                  src={product.images[activeImg]?.url || 'https://placehold.co/600x400?text=No+Image'} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImg(idx)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                      activeImg === idx ? 'border-primary-red shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col">
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-primary-red/10 text-primary-red text-[10px] font-bold px-3 py-1 rounded uppercase tracking-wider">
                  {product.subcategory}
                </span>
                <div className="flex items-center gap-1 text-accent-gold">
                  {[...Array(5)].map((_, i) => {
                    const avgRating = product.adminReviews?.length > 0 
                      ? product.adminReviews.reduce((acc, rev) => acc + rev.rating, 0) / product.adminReviews.length 
                      : 0;
                    return <Star key={i} size={14} fill={i < Math.floor(avgRating) ? "currentColor" : "none"} />;
                  })}
                  <span className="text-xs text-gray-400 font-semibold ml-2">({product.adminReviews?.length || 0} Reviews)</span>
                </div>
              </div>

              <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary-slate mb-6">
                {product.name}
              </h1>

              <div className="mb-8 grid grid-cols-2 gap-4">
                <div className="bg-surface p-4 rounded-lg border border-gray-100">
                  <p className="text-[8px] uppercase tracking-[0.2em] font-black text-gray-400 mb-1">Brand</p>
                  <p className="text-sm font-black text-secondary-slate uppercase">{product.subcategory}</p>
                </div>
                <div className="bg-surface p-4 rounded-lg border border-gray-100">
                  <p className="text-[8px] uppercase tracking-[0.2em] font-black text-gray-400 mb-1">Type</p>
                  <p className="text-sm font-black text-secondary-slate uppercase">{product.category}</p>
                </div>
              </div>

              <p className="text-gray-500 leading-relaxed mb-10 pb-8 border-b border-gray-100">
                {product.description}
              </p>

              {/* Quick Specs Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
                {product.specifications?.hp && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Power</p>
                    <p className="text-lg font-bold text-secondary-slate">{product.specifications.hp} HP</p>
                  </div>
                )}
                {product.specifications?.wheelDrive && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Drive</p>
                    <p className="text-lg font-bold text-secondary-slate">{product.specifications.wheelDrive}</p>
                  </div>
                )}
                {product.specifications?.engineType && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Engine</p>
                    <p className="text-lg font-bold text-secondary-slate">{product.specifications.engineType}</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <Link 
                  to={`/contact?product=${encodeURIComponent(product.name)}`}
                  className="btn-secondary flex-grow flex items-center justify-center gap-2 py-4 shadow-xl shadow-primary-red/20"
                >
                  <Mail size={20} />
                  Enquire Now
                </Link>
                {product.brochure?.url && (
                  <a 
                    href={product.brochure.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-outline flex items-center justify-center gap-2 py-4 px-8"
                  >
                    <Download size={20} />
                    Brochure
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="bg-gray-50 py-20 border-y border-gray-100">
        <div className="container-custom">
          <div className="flex gap-8 border-b border-gray-200 mb-12">
            {['specs', 'features', 'reviews'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-bold uppercase tracking-widest transition-all relative ${
                  activeTab === tab ? 'text-primary-red' : 'text-gray-400 hover:text-secondary-slate'
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 w-full h-1 bg-primary-red" />
                )}
              </button>
            ))}
          </div>

          <div className="min-h-[300px]">
            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                {Object.entries(product.specifications || {}).map(([key, value], idx) => {
                  if (typeof value !== 'string') return null;
                  return (
                    <div key={idx} className="flex justify-between items-center py-4 border-b border-gray-100 last:border-0">
                      <span className="text-gray-400 font-semibold uppercase text-xs">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="text-secondary-slate font-bold">{value}</span>
                    </div>
                  );
                })}
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {(product.features || []).map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-4 bg-white p-6 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-all">
                    <div className="w-8 h-8 bg-accent-teal/10 rounded-full flex items-center justify-center text-accent-teal shrink-0">
                      <Check size={18} />
                    </div>
                    <span className="font-bold text-secondary-slate text-sm">{feature}</span>
                  </div>
                ))}
                {(!product.features || product.features.length === 0) && (
                  <p className="col-span-full text-center text-gray-400 py-10">No specific features listed for this product.</p>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {(product.adminReviews || []).map((review, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-secondary-slate mb-1">{review.reviewerName}</h4>
                        <div className="flex text-accent-gold gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                        {new Date(review.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-gray-500 italic leading-relaxed text-sm">"{review.comment}"</p>
                  </motion.div>
                ))}
                {(!product.adminReviews || product.adminReviews.length === 0) && (
                  <div className="py-12 text-center bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                      <Star size={32} />
                    </div>
                    <h4 className="text-xl font-heading font-bold text-secondary-slate mb-2">No reviews yet</h4>
                    <p className="text-gray-400">Be the first to review this machinery.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
