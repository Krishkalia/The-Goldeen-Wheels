import React, { useState, useEffect } from 'react';
import Plus from 'lucide-react/icons/plus';
import Search from 'lucide-react/icons/search';
import Edit2 from 'lucide-react/icons/edit-2';
import Trash2 from 'lucide-react/icons/trash-2';
import MoreVertical from 'lucide-react/icons/more-vertical';
import Filter from 'lucide-react/icons/filter';
import Package from 'lucide-react/icons/package';
import Eye from 'lucide-react/icons/eye';
import Check from 'lucide-react/icons/check';
import Calendar from 'lucide-react/icons/calendar';
import Tag from 'lucide-react/icons/tag';
import X from 'lucide-react/icons/x';
import FileText from 'lucide-react/icons/file-text';
import Download from 'lucide-react/icons/download';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { toast } from 'react-hot-toast';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Pagination & Filtering
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [itemsPerPage] = useState(10);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    description: '',
    price: '',
    stock: 0,
    status: 'Active',
    isFeatured: false,
    images: [],
    features: [],
    adminReviews: [],
    brochure: null
  });
  const [uploading, setUploading] = useState(false);
  const [newFeature, setNewFeature] = useState('');
  const [newReview, setNewReview] = useState({ reviewerName: '', comment: '', rating: 5 });

  const fetchProducts = async () => {
    setLoading(true);
    try {
      let url = `/products?page=${currentPage}&limit=${itemsPerPage}`;
      if (searchTerm) url += `&keyword=${searchTerm}`;
      if (filterCategory !== 'All') url += `&category=${filterCategory}`;
      if (filterStatus !== 'All') url += `&status=${filterStatus}`;

      const res = await api.get(url);
      setProducts(res.data.data || []);
      setTotalProducts(res.data.total || 0);
      
      const catRes = await api.get('/categories');
      setCategories(catRes.data.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, filterCategory, filterStatus]);

  // Handle Search with debounce or manual trigger
  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1);
    fetchProducts();
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    const uploadedImages = [...formData.images];

    try {
      for (const file of files) {
        const data = new FormData();
        data.append('image', file);
        const res = await api.post('/upload/image', data);
        uploadedImages.push({ 
          url: res.data.data.url, 
          publicId: res.data.data.publicId 
        });
      }
      setFormData({ ...formData, images: uploadedImages });
    } catch (err) {
      console.error("Image upload failed:", err);
      const message = err.response?.data?.error || err.message || "Image upload failed";
      toast.error(`Upload failed: ${message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleBrochureUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formDataUpload = new FormData();
    formDataUpload.append('pdf', file);

    setUploading(true);
    try {
      const res = await api.post('/upload/pdf', formDataUpload);
      setFormData({ ...formData, brochure: { 
        url: res.data.data.url, 
        publicId: res.data.data.publicId,
        fileName: file.name 
      }});
      toast.success('Brochure uploaded successfully');
    } catch (err) {
      console.error("Upload error:", err);
      toast.error('Failed to upload brochure');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct._id}`, formData);
      } else {
        await api.post('/products', formData);
      }
      setIsModalOpen(false);
      setEditingProduct(null);
      resetForm();
      fetchProducts();
      toast.success(editingProduct ? 'Product updated successfully' : 'Product added successfully');
    } catch (err) {
      console.error("Error saving product:", err);
      toast.error("Error saving product. Please try again.");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/products/${id}`);
        fetchProducts();
        toast.success('Product deleted successfully');
      } catch (err) {
        console.error("Error deleting product:", err);
        toast.error('Failed to delete product');
      }
    }
  };

  const handleToggleStatus = async (product) => {
    const newStatus = product.status === 'Active' ? 'Inactive' : 'Active';
    const result = await Swal.fire({
      title: 'Change Status?',
      text: `Do you want to set this product as ${newStatus}?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#2DD4BF',
      cancelButtonColor: '#d33',
      confirmButtonText: `Yes, make it ${newStatus}!`
    });

    if (result.isConfirmed) {
      try {
        await api.put(`/products/${product._id}`, { status: newStatus });
        fetchProducts();
        toast.success(`Product is now ${newStatus}`);
      } catch (err) {
        console.error("Error updating status:", err);
        toast.error('Failed to update status');
      }
    }
  };

  const handleToggleFeatured = async (product) => {
    try {
      const newFeatured = !product.isFeatured;
      await api.put(`/products/${product._id}`, { isFeatured: newFeatured });
      fetchProducts();
      toast.success(newFeatured ? 'Product added to featured list' : 'Product removed from featured list');
    } catch (err) {
      console.error("Error updating featured status:", err);
      toast.error('Failed to update featured status');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      subcategory: '',
      description: '',
      price: '',
      stock: 0,
      status: 'Active',
      isFeatured: false,
      images: [],
      features: [],
      adminReviews: [],
      brochure: null
    });
    setNewFeature('');
    setNewReview({ reviewerName: '', comment: '', rating: 5 });
  };

  const addFeature = () => {
    if (newFeature.trim()) {
      setFormData({ ...formData, features: [...formData.features, newFeature.trim()] });
      setNewFeature('');
    }
  };

  const removeFeature = (index) => {
    setFormData({ ...formData, features: formData.features.filter((_, i) => i !== index) });
  };

  const addReview = () => {
    if (newReview.reviewerName.trim() && newReview.comment.trim()) {
      setFormData({ ...formData, adminReviews: [...formData.adminReviews, { ...newReview }] });
      setNewReview({ reviewerName: '', comment: '', rating: 5 });
    }
  };

  const removeReview = (index) => {
    setFormData({ ...formData, adminReviews: formData.adminReviews.filter((_, i) => i !== index) });
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      subcategory: product.subcategory || '',
      description: product.description,
      price: product.price,
      stock: product.stock || 0,
      status: product.status || 'Active',
      isFeatured: product.isFeatured || false,
      images: product.images || [],
      features: product.features || [],
      adminReviews: product.adminReviews || [],
      brochure: product.brochure || null
    });
    setIsModalOpen(true);
  };

  const totalPages = Math.ceil(totalProducts / itemsPerPage);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4 md:space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        <form onSubmit={handleSearch} className="relative w-full lg:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-white border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-accent-teal outline-none transition-all shadow-sm text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
        
        <div className="flex flex-wrap lg:flex-nowrap gap-3">
          <select 
            value={filterCategory}
            onChange={(e) => {setFilterCategory(e.target.value); setCurrentPage(1);}}
            className="bg-white border border-gray-100 px-4 py-3 rounded-xl font-bold text-secondary-slate outline-none shadow-sm text-sm"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat.name}>{cat.name}</option>
            ))}
          </select>

          <select 
            value={filterStatus}
            onChange={(e) => {setFilterStatus(e.target.value); setCurrentPage(1);}}
            className="bg-white border border-gray-100 px-4 py-3 rounded-xl font-bold text-secondary-slate outline-none shadow-sm text-sm"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-grow lg:flex-none bg-primary-red text-white px-4 md:px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 text-sm"
          >
            <Plus size={18} />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* Products Table Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left min-w-[800px] lg:min-w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Product</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Price</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Stock</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-center">Featured</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 md:px-8 py-5">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 shrink-0 overflow-hidden">
                        {product.images && product.images[0] ? (
                          <img src={product.images[0].url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <Package size={20} />
                        )}
                      </div>
                      <span className="font-bold text-secondary-slate text-sm truncate max-w-[120px] md:max-w-none">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-8 py-5">
                    <span className="text-xs md:text-sm text-gray-500 font-semibold">{product.category}</span>
                  </td>
                  <td className="px-4 md:px-8 py-5">
                    <span className="text-xs md:text-sm font-bold text-secondary-slate">
                      {product.price ? `₹${product.price.toLocaleString()}` : 'Enquiry'}
                    </span>
                  </td>
                  <td className="px-4 md:px-8 py-5">
                    <span className={`text-xs md:text-sm font-bold ${product.stock < 10 ? 'text-red-500' : 'text-gray-500'}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="px-4 md:px-8 py-5 text-center">
                    <button 
                      onClick={() => handleToggleFeatured(product)}
                      className={`p-2 rounded-lg transition-all ${
                        product.isFeatured ? 'text-amber-500 bg-amber-50' : 'text-gray-300 hover:text-gray-400 bg-gray-50'
                      }`}
                    >
                      <Check size={18} className={product.isFeatured ? 'fill-amber-500' : ''} />
                    </button>
                  </td>
                  <td className="px-4 md:px-8 py-5">
                    <button 
                      onClick={() => handleToggleStatus(product)}
                      className={`text-[9px] md:text-[10px] font-bold px-2 md:px-3 py-1 rounded-full uppercase tracking-widest transition-all hover:scale-105 ${
                        product.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {product.status === 'Active' ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-4 md:px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 md:gap-2">
                      <button 
                        onClick={() => handleToggleStatus(product)}
                        className="p-1.5 md:p-2 text-gray-400 hover:text-accent-teal transition-colors"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => openEditModal(product)}
                        className="p-1.5 md:p-2 text-gray-400 hover:text-primary-red transition-colors"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product._id)}
                        className="p-1.5 md:p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {products.length === 0 && (
            <div className="py-20 text-center text-gray-400 font-bold uppercase tracking-widest text-xs">
              No products found
            </div>
          )}
        </div>

        {/* Pagination */}
        <div className="p-4 md:p-8 border-t border-gray-50 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest order-2 sm:order-1 text-center">
            Page {currentPage} of {totalPages || 1} ({totalProducts} total)
          </p>
          <div className="flex gap-2 order-1 sm:order-2 w-full sm:w-auto">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                currentPage === 1 ? 'bg-gray-50 text-gray-300 cursor-not-allowed' : 'bg-white border border-gray-100 text-secondary-slate hover:bg-gray-50'
              }`}
            >
              Prev
            </button>
            <button 
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage(prev => prev + 1)}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                currentPage === totalPages || totalPages === 0 ? 'bg-gray-50 text-gray-300 cursor-not-allowed' : 'bg-white border border-gray-100 text-secondary-slate hover:bg-gray-50'
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add Product Modal (Responsive) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center lg:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-secondary-black/60 backdrop-blur-sm hidden lg:block"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 1, y: '100%' }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1, y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full h-full lg:h-auto lg:max-h-[90vh] lg:max-w-4xl bg-white lg:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-4 md:p-8 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <h3 className="text-lg md:text-2xl font-heading font-bold text-secondary-slate">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-primary-red transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="flex-grow overflow-hidden flex flex-col">
                <div className="p-4 md:p-8 overflow-y-auto space-y-6 flex-grow pb-32 lg:pb-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Product Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</label>
                      <select 
                        required
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm"
                      >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat._id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sub-Category / Brand</label>
                      <input 
                        type="text" 
                        value={formData.subcategory}
                        onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Stock</label>
                      <input 
                        type="number" 
                        value={formData.stock}
                        onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Price (INR)</label>
                      <input 
                        type="number" 
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                        placeholder="e.g. 500000"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</label>
                      <select 
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                    <div className="space-y-2 flex items-center pt-6">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <div className={`w-10 h-6 rounded-full relative transition-all ${formData.isFeatured ? 'bg-amber-400' : 'bg-gray-200'}`}>
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.isFeatured ? 'left-5' : 'left-1'}`} />
                        </div>
                        <input 
                          type="checkbox" 
                          className="hidden"
                          checked={formData.isFeatured}
                          onChange={(e) => setFormData({...formData, isFeatured: e.target.checked})}
                        />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 group-hover:text-secondary-slate transition-colors">Mark as Featured Product</span>
                      </label>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</label>
                    <textarea 
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none min-h-[100px] text-sm" 
                    />
                  </div>

                  {/* Features Section */}
                  <div className="space-y-4 border-t border-gray-100 pt-6">
                    <label className="text-sm font-bold text-secondary-slate uppercase tracking-tight">Key Features</label>
                    <div className="flex gap-2">
                      <input 
                        type="text"
                        value={newFeature}
                        onChange={(e) => setNewFeature(e.target.value)}
                        placeholder="Add a feature..."
                        className="flex-grow bg-gray-50 border border-gray-100 px-4 py-2 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm"
                      />
                      <button 
                        type="button"
                        onClick={addFeature}
                        className="bg-accent-teal text-white px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition-all active:scale-95"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.features.map((feature, idx) => (
                        <div key={idx} className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-2">
                          <span className="text-[10px] font-bold text-gray-600">{feature}</span>
                          <button type="button" onClick={() => removeFeature(idx)} className="text-gray-400 hover:text-red-500">
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Images</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-gray-100 shadow-sm group">
                          <img src={img.url} alt="" className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => setFormData({...formData, images: formData.images.filter((_, i) => i !== idx)})}
                            className="absolute top-2 right-2 bg-red-500 text-white p-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                      <label className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-accent-teal hover:bg-accent-teal/5 transition-all">
                        <Plus size={24} className="text-gray-400" />
                        <span className="text-[8px] font-black text-gray-400 uppercase mt-2">Upload</span>
                        <input type="file" multiple className="hidden" onChange={handleImageUpload} />
                      </label>
                    </div>
                  </div>

                  {/* Brochure Section */}
                  <div className="space-y-2 border-t border-gray-100 pt-6">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Product Brochure (PDF)</label>
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-lg flex items-center justify-center text-primary-red shadow-sm shrink-0">
                        <FileText size={20} />
                      </div>
                      <div className="flex-grow min-w-0">
                        {formData.brochure ? (
                          <div className="flex justify-between items-center">
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-secondary-slate truncate">{formData.brochure.fileName || 'brochure.pdf'}</p>
                              <p className="text-[9px] text-green-500 font-bold uppercase">Ready</p>
                            </div>
                            <button 
                              type="button" 
                              onClick={() => setFormData({...formData, brochure: null})}
                              className="text-gray-400 hover:text-red-500 p-2"
                            >
                              <X size={18} />
                            </button>
                          </div>
                        ) : (
                          <div>
                            <p className="text-xs font-bold text-gray-400 italic mb-1">No brochure</p>
                            <label className="text-[9px] text-accent-teal font-black uppercase cursor-pointer hover:underline">
                              {uploading ? 'Working...' : 'Upload PDF'}
                              <input type="file" className="hidden" accept=".pdf" onChange={handleBrochureUpload} disabled={uploading} />
                            </label>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 md:p-8 bg-gray-50 border-t border-gray-100 flex gap-3 sticky bottom-0 z-10">
                  <button 
                    type="button" 
                    onClick={() => setIsModalOpen(false)} 
                    className="flex-1 lg:flex-none px-6 py-3 font-bold text-gray-500 hover:text-secondary-slate text-sm transition-colors"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={uploading}
                    className="flex-[2] lg:flex-none bg-primary-red text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-red-500/20 disabled:opacity-50 transition-all active:scale-95 text-sm"
                  >
                    {editingProduct ? 'Update Changes' : 'Create Product'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminProducts;
