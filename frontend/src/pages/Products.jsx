import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Filter from 'lucide-react/icons/filter';
import Search from 'lucide-react/icons/search';
import SlidersHorizontal from 'lucide-react/icons/sliders-horizontal';
import Grid from 'lucide-react/icons/grid';
import ListIcon from 'lucide-react/icons/list';
import ChevronRight from 'lucide-react/icons/chevron-right';
import ArrowRight from 'lucide-react/icons/arrow-right';
import { Link, useSearchParams } from 'react-router-dom';
import api from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';



import AuthorizedBadges from '../components/home/AuthorizedBadges';

const categoryDetails = {
  'Tractors': 'Powerful machinery engineered for maximum field productivity.',
  'Spare Parts': 'Genuine components to keep your equipment running like new.',
  'Implements': 'Versatile attachments for every agricultural challenge.',
  'Trolleys': 'Heavy-duty transport solutions for your harvest and cargo.'
};

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState(searchParams.get('category') || null);
  const [viewMode, setViewMode] = useState('grid');
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [subCategoryFilter, setSubCategoryFilter] = useState(searchParams.get('brand') || 'All');
  const [showFilters, setShowFilters] = useState(false);

  // Update filters when search params change (e.g. clicking badges while on products page)
  useEffect(() => {
    const category = searchParams.get('category');
    const brand = searchParams.get('brand');
    const searchQuery = searchParams.get('search');
    
    if (category) setActiveSection(category);
    if (brand) setSubCategoryFilter(brand);
    if (searchQuery) setSearch(searchQuery);
  }, [searchParams]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          api.get('/products'),
          api.get('/categories')
        ]);
        setProducts((prodRes.data.data || []).filter(p => p.status === 'Active'));
        setCategories((catRes.data.data || []).filter(c => c.status === 'Active'));
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredProducts = products.filter(product => {
    // If activeSection is "Tractors", also match if category is "Escorts Kubota" or similar
    const matchesSection = !activeSection || 
      product.category === activeSection || 
      (activeSection === 'Tractors' && (product.category?.toLowerCase().includes('tractor') || product.category?.toLowerCase().includes('escort')));
    
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) || 
                          product.subcategory?.toLowerCase().includes(search.toLowerCase());
                          
    const matchesSubCategory = subCategoryFilter === 'All' || 
      (product.subcategory && product.subcategory.toLowerCase().includes(subCategoryFilter.toLowerCase())) ||
      (product.category && product.category.toLowerCase().includes(subCategoryFilter.toLowerCase()));

    return matchesSection && matchesSearch && matchesSubCategory;
  });

  // Dynamically extract subcategories for the active section
  const subCategories = activeSection 
    ? [...new Set(products
        .filter(p => p.category === activeSection && p.subcategory)
        .map(p => p.subcategory))]
    : [];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary-slate overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1594488311317-0238e833633d?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary-slate via-secondary-slate/80 to-transparent"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-accent-teal mb-6">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={10} />
            <button 
              onClick={() => {setActiveSection(null); setSubCategoryFilter('All');}}
              className={`hover:text-white transition-colors ${!activeSection ? 'text-white' : 'text-gray-400'}`}
            >
              Our Catalog
            </button>
            {activeSection && (
              <>
                <ChevronRight size={10} />
                <span className="text-white">{activeSection}</span>
              </>
            )}
          </div>
          
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-6xl font-heading font-bold text-white uppercase tracking-tight"
          >
            {!activeSection ? 'Tractors & Spare Parts' : activeSection}
          </motion.h1>
          <div className="w-12 md:w-20 h-1 md:h-1.5 bg-primary-red mt-6 md:mt-8"></div>
        </div>
      </section>

      {!activeSection ? (
        /* Selection Section */
        <>
          <section className="section bg-white">
            <div className="container-custom">
              <div className="max-w-3xl mb-16">
                <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-primary-red mb-4">Choose Category</h2>
                <p className="text-3xl md:text-4xl font-heading font-bold text-secondary-slate mb-6 uppercase tracking-tight">
                  Explore our comprehensive range of <span className="text-accent-teal">Agricultural Solutions</span>
                </p>
                <p className="text-gray-500 text-lg leading-relaxed">
                  From high-performance tractors to precision spare parts, we provide everything you need to power your productivity and ensure long-term success in the field.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-8 lg:gap-12">
                {categories.map((category, index) => (
                  <motion.div 
                    key={category._id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    onClick={() => setActiveSection(category.name)}
                    className="group relative h-[250px] sm:h-[450px] md:h-[500px] rounded-2xl sm:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl bg-secondary-slate"
                  >
                    <img 
                      src={category.image || "https://images.unsplash.com/photo-1594488311317-0238e833633d?q=80&w=800&auto=format&fit=crop"} 
                      className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:opacity-40"
                      alt={category.name}
                    />
                    
                    {/* Default Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary-black/90 via-secondary-black/20 to-transparent transition-opacity duration-500 group-hover:opacity-0"></div>
                    
                    {/* Hover Content */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center p-4 sm:p-8 md:p-12 text-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-10 group-hover:translate-y-0">
                      <p className="text-white text-xs sm:text-base md:text-xl font-medium leading-relaxed mb-4 sm:mb-6 md:mb-8 max-w-xs">
                        {categoryDetails[category.name] || 'Discover our premium range of products in this category.'}
                      </p>
                      <div className="w-8 sm:w-10 md:w-12 h-0.5 sm:h-1 bg-primary-red mb-4 sm:mb-6 md:mb-8"></div>
                      <span className="bg-white text-secondary-slate px-4 sm:px-6 md:px-8 py-1.5 sm:py-2 md:py-3 rounded-full font-bold uppercase tracking-widest text-[8px] sm:text-[10px] md:text-xs hover:bg-primary-red hover:text-white transition-all">
                        Browse Catalog
                      </span>
                    </div>

                    {/* Bottom Label (Visible when not hovered) */}
                    <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 md:bottom-10 md:left-10 group-hover:opacity-0 transition-opacity duration-300">
                      <h2 className="text-lg sm:text-2xl md:text-4xl font-heading font-bold text-white mb-1 sm:mb-2 md:mb-3 uppercase tracking-tighter">{category.name}</h2>
                      <div className="flex items-center gap-2 text-accent-teal">
                        <span className="text-[10px] font-black uppercase tracking-widest">Explore Range</span>
                        <ChevronRight size={14} />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
          
          {/* Partner Showcase Added Here */}
          <section className="bg-gray-50/50">
            <div className="container-custom pt-20">
               <div className="text-center mb-12">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400">Our Power Partners</h2>
               </div>
            </div>
            <AuthorizedBadges />
          </section>
        </>
      ) : (
        /* Detailed Catalog Section */
        <section className="section">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Sidebar Filters */}
            <aside className={`lg:w-1/4 space-y-12 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              {/* Search */}
              <div className="space-y-4">
                <h3 className="text-lg font-heading font-bold text-secondary-slate flex items-center gap-2">
                  <Search size={18} className="text-accent-teal" />
                  Search
                </h3>
                <input 
                  type="text" 
                  placeholder="What are you looking for?"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-sm focus:ring-1 focus:ring-accent-teal outline-none transition-all"
                />
              </div>

              {/* Sub-Categories */}
              <div className="space-y-4">
                <h3 className="text-lg font-heading font-bold text-secondary-slate">Series / Categories</h3>
                <div className="flex flex-col gap-3">
                  {['All', ...subCategories].map(sub => (
                    <button
                      key={sub}
                      onClick={() => setSubCategoryFilter(sub)}
                      className={`text-left text-sm font-semibold transition-colors py-1 flex justify-between items-center ${
                        subCategoryFilter === sub ? 'text-primary-red' : 'text-gray-500 hover:text-secondary-slate'
                      }`}
                    >
                      {sub}
                      {subCategoryFilter === sub && <div className="w-1.5 h-1.5 rounded-full bg-primary-red"></div>}
                    </button>
                  ))}
                </div>
              </div>



              {/* Stock Status */}
              <div className="space-y-4">
                <h3 className="text-lg font-heading font-bold text-secondary-slate">Stock Status</h3>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="instock" className="w-4 h-4 accent-primary-red" />
                  <label htmlFor="instock" className="text-sm font-semibold text-gray-500">In Stock Only</label>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <main className="lg:w-3/4">
              {/* Toolbar */}
              <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 pb-6 border-b border-gray-50">
                <p className="text-sm text-gray-400">
                  Showing <span className="font-bold text-secondary-slate">{filteredProducts.length}</span> products
                </p>
                
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-4 border-r border-gray-100 pr-8">
                    <button 
                      onClick={() => setViewMode('grid')}
                      className={`transition-colors ${viewMode === 'grid' ? 'text-primary-red' : 'text-gray-300 hover:text-secondary-slate'}`}
                    >
                      <Grid size={20} />
                    </button>
                    <button 
                      onClick={() => setViewMode('list')}
                      className={`transition-colors ${viewMode === 'list' ? 'text-primary-red' : 'text-gray-300 hover:text-secondary-slate'}`}
                    >
                      <ListIcon size={20} />
                    </button>
                  </div>
                  
                  <select className="bg-transparent text-sm font-bold text-secondary-slate outline-none cursor-pointer">
                    <option>Sort by: Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Latest Arrivals</option>
                  </select>

                  <button 
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden flex items-center gap-2 text-primary-red font-bold text-sm"
                  >
                    <SlidersHorizontal size={18} />
                    Filters
                  </button>
                </div>
              </div>

              {/* Product Grid */}
              <motion.div 
                layout
                className={`grid gap-4 md:gap-10 ${viewMode === 'grid' ? 'grid-cols-2 md:grid-cols-2' : 'grid-cols-1'}`}
              >
                <AnimatePresence>
                  {filteredProducts.map(product => (
                    <motion.div
                      key={product._id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      whileHover={{ y: -15, scale: 1.02 }}
                      className={`group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500 ${
                        viewMode === 'list' ? 'flex flex-col md:flex-row gap-8 p-6' : ''
                      }`}
                    >
                      {/* Image */}
                      <div className={`relative overflow-hidden bg-gray-50 ${viewMode === 'list' ? 'md:w-80 shrink-0 rounded-xl' : 'aspect-[4/3]'}`}>
                        <img 
                          src={product.images && product.images[0] ? product.images[0].url : 'https://placehold.co/600x400?text=No+Image'} 
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {!product.inStock && (
                          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                            <span className="bg-secondary-slate text-white text-[10px] font-bold px-3 py-1 rounded uppercase">Out of Stock</span>
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className={`p-4 sm:p-10 ${viewMode === 'list' ? 'flex flex-col justify-center' : ''}`}>
                        <span className="text-accent-teal text-[8px] sm:text-xs font-bold uppercase tracking-[0.2em] mb-2 sm:mb-4 block">{product.subcategory}</span>
                        <h3 className="text-sm sm:text-3xl font-heading font-bold mb-4 sm:mb-8 group-hover:text-primary-red transition-colors leading-tight line-clamp-2">
                          {product.name}
                        </h3>
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-auto pt-4 sm:pt-8 border-t border-gray-100 gap-3">
                          <span className="text-[8px] sm:text-xs font-black uppercase tracking-widest text-gray-400">Inquire for Details</span>
                          <Link 
                            to={`/products/${product._id}`}
                            className="w-full sm:w-auto bg-gray-50 px-3 sm:px-6 py-2 sm:py-4 rounded-lg sm:rounded-2xl text-secondary-slate hover:bg-primary-red hover:text-white transition-all shadow-sm flex items-center justify-center gap-2 sm:gap-3 group/btn"
                          >
                            <span className="text-[8px] sm:text-xs font-bold uppercase tracking-widest">See Details</span>
                            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform sm:w-5 sm:h-5" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>

              {/* No Results */}
              {filteredProducts.length === 0 && (
                <div className="py-24 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
                    <Search size={40} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-secondary-slate mb-2">No products found</h3>
                  <p className="text-gray-500">Try adjusting your filters or search keywords.</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>
      )}
    </div>
  );
};

export default Products;
