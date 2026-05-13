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
      const res = await api.get('/products');
      setProducts(res.data.data || []);
      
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
  }, []);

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

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      subcategory: '',
      description: '',
      price: '',
      stock: 0,
      status: 'Active',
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
      images: product.images || [],
      features: product.features || [],
      adminReviews: product.adminReviews || [],
      brochure: product.brochure || null
    });
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full bg-white border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-accent-teal outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <button className="flex-grow md:flex-grow-0 bg-white border border-gray-100 px-6 py-3 rounded-xl font-bold text-secondary-slate hover:bg-gray-50 flex items-center justify-center gap-2 shadow-sm">
            <Filter size={18} />
            Filters
          </button>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex-grow md:flex-grow-0 bg-primary-red text-white px-6 py-3 rounded-xl font-bold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-red-500/20"
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Product</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Price</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Stock</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.map((product) => (
                <tr key={product._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 shrink-0 overflow-hidden">
                        {product.images && product.images[0] ? (
                          <img src={product.images[0].url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <Package size={20} />
                        )}
                      </div>
                      <span className="font-bold text-secondary-slate">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm text-gray-500 font-semibold">{product.category}</span>
                  </td>
                  <td className="px-8 py-5">
                    <span className="text-sm font-bold text-secondary-slate">
                      {product.price ? `₹${product.price.toLocaleString()}` : 'Enquiry'}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`text-sm font-bold ${product.stock < 10 ? 'text-red-500' : 'text-gray-500'}`}>
                      {product.stock} units
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <button 
                      onClick={() => handleToggleStatus(product)}
                      className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest transition-all hover:scale-105 ${
                        product.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {product.status === 'Active' ? 'Active' : 'Inactive'}
                    </button>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => handleToggleStatus(product)}
                        className="p-2 text-gray-400 hover:text-accent-teal transition-colors"
                        title="Toggle Status"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        onClick={() => openEditModal(product)}
                        className="p-2 text-gray-400 hover:text-primary-red transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(product._id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-8 border-t border-gray-50 flex justify-between items-center">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Page 1 of 5</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-gray-100 text-gray-400 rounded-lg text-xs font-bold uppercase tracking-widest cursor-not-allowed">Previous</button>
            <button className="px-4 py-2 bg-white border border-gray-100 text-secondary-slate rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-gray-50">Next</button>
          </div>
        </div>
      </div>

      {/* Add Product Modal (Simplified) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-secondary-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-2xl font-heading font-bold text-secondary-slate">Add New Product</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-primary-red">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="p-8 max-h-[60vh] overflow-y-auto space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Product Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category</label>
                      <select 
                        required
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none"
                      >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat._id} value={cat.name}>{cat.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Sub-Category / Brand</label>
                      <input 
                        type="text" 
                        value={formData.subcategory}
                        onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Stock</label>
                      <input 
                        type="number" 
                        value={formData.stock}
                        onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Price (INR)</label>
                      <input 
                        type="number" 
                        required
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                        placeholder="e.g. 500000"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</label>
                      <select 
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</label>
                    <textarea 
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none min-h-[100px]" 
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
                        className="flex-grow bg-gray-50 border border-gray-100 px-4 py-2 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none"
                      />
                      <button 
                        type="button"
                        onClick={addFeature}
                        className="bg-accent-teal text-white px-4 py-2 rounded-lg font-bold hover:bg-opacity-90"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {formData.features.map((feature, idx) => (
                        <div key={idx} className="bg-gray-100 px-3 py-1 rounded-full flex items-center gap-2">
                          <span className="text-xs font-medium">{feature}</span>
                          <button type="button" onClick={() => removeFeature(idx)} className="text-gray-400 hover:text-red-500">
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Manual Reviews Section */}
                  <div className="space-y-4 border-t border-gray-100 pt-6">
                    <label className="text-sm font-bold text-secondary-slate uppercase tracking-tight">Manual Reviews</label>
                    <div className="space-y-3 bg-gray-50 p-4 rounded-xl">
                      <input 
                        type="text"
                        placeholder="Reviewer Name"
                        value={newReview.reviewerName}
                        onChange={(e) => setNewReview({...newReview, reviewerName: e.target.value})}
                        className="w-full bg-white border border-gray-100 px-4 py-2 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none"
                      />
                      <textarea 
                        placeholder="Review Comment"
                        value={newReview.comment}
                        onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                        className="w-full bg-white border border-gray-100 px-4 py-2 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none min-h-[80px]"
                      />
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <label className="text-xs font-bold text-gray-400">Rating:</label>
                          <select 
                            value={newReview.rating}
                            onChange={(e) => setNewReview({...newReview, rating: parseInt(e.target.value)})}
                            className="bg-white border border-gray-100 px-2 py-1 rounded"
                          >
                            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Stars</option>)}
                          </select>
                        </div>
                        <button 
                          type="button"
                          onClick={addReview}
                          className="bg-secondary-slate text-white px-4 py-2 rounded-lg font-bold text-xs hover:bg-opacity-90"
                        >
                          Add Review
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      {formData.adminReviews.map((review, idx) => (
                        <div key={idx} className="bg-white border border-gray-100 p-3 rounded-xl flex justify-between items-start shadow-sm">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-bold text-xs">{review.reviewerName}</span>
                              <span className="bg-accent-gold/10 text-accent-gold text-[10px] font-black px-2 py-0.5 rounded-full">{review.rating} ★</span>
                            </div>
                            <p className="text-xs text-gray-500 italic">"{review.comment}"</p>
                          </div>
                          <button type="button" onClick={() => removeReview(idx)} className="text-gray-400 hover:text-red-500">
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Images</label>
                    <div className="grid grid-cols-4 gap-4 mb-4">
                      {formData.images.map((img, idx) => (
                        <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-gray-100">
                          <img src={img.url} alt="" className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => setFormData({...formData, images: formData.images.filter((_, i) => i !== idx)})}
                            className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full"
                          >
                            <X size={10} />
                          </button>
                        </div>
                      ))}
                      <label className="aspect-square rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-accent-teal transition-colors">
                        <Plus size={20} className="text-gray-400" />
                        <span className="text-[8px] font-bold text-gray-400 uppercase mt-1">Add Image</span>
                        <input type="file" multiple className="hidden" onChange={handleImageUpload} />
                      </label>
                    </div>
                  </div>

                  {/* Brochure Section */}
                  <div className="space-y-2 border-t border-gray-100 pt-6">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Product Brochure (PDF)</label>
                    <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                      <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-primary-red shadow-sm">
                        <FileText size={24} />
                      </div>
                      <div className="flex-grow">
                        {formData.brochure ? (
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-xs font-bold text-secondary-slate line-clamp-1">{formData.brochure.fileName || 'brochure.pdf'}</p>
                              <p className="text-[10px] text-green-500 font-bold uppercase">Uploaded</p>
                            </div>
                            <button 
                              type="button" 
                              onClick={() => setFormData({...formData, brochure: null})}
                              className="text-gray-400 hover:text-red-500"
                            >
                              <X size={18} />
                            </button>
                          </div>
                        ) : (
                          <div>
                            <p className="text-xs font-bold text-gray-400 italic">No brochure uploaded</p>
                            <label className="text-[10px] text-accent-teal font-black uppercase cursor-pointer hover:underline">
                              {uploading ? 'Uploading...' : 'Upload Brochure'}
                              <input type="file" className="hidden" accept=".pdf,.doc,.docx" onChange={handleBrochureUpload} disabled={uploading} />
                            </label>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 flex justify-end gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-gray-400 hover:text-secondary-slate">Cancel</button>
                  <button 
                    type="submit" 
                    disabled={uploading}
                    className="bg-primary-red text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-red-500/20 disabled:opacity-50"
                  >
                    {editingProduct ? 'Update Product' : 'Save Product'}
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
