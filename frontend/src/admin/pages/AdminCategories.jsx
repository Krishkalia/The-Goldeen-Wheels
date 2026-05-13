import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Plus from 'lucide-react/icons/plus';
import Search from 'lucide-react/icons/search';
import Edit2 from 'lucide-react/icons/edit-2';
import Trash2 from 'lucide-react/icons/trash-2';
import ChevronRight from 'lucide-react/icons/chevron-right';
import FolderTree from 'lucide-react/icons/folder-tree';
import Eye from 'lucide-react/icons/eye';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { toast } from 'react-hot-toast';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    image: '',
    status: 'Active'
  });
  const [uploading, setUploading] = useState(false);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get('/categories');
      setCategories(res.data.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const data = new FormData();
      data.append('image', file);
      const res = await api.post('/upload/image', data);
      setFormData({ ...formData, image: res.data.data.url });
    } catch (err) {
      console.error("Image upload failed:", err);
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await api.put(`/categories/${editingCategory._id}`, formData);
      } else {
        await api.post('/categories', formData);
      }
      setIsModalOpen(false);
      setEditingCategory(null);
      setFormData({ name: '', description: '', image: '', status: 'Active' });
      fetchCategories();
      toast.success(editingCategory ? 'Category updated' : 'Category created');
    } catch (err) {
      console.error("Error saving category:", err);
      toast.error("Error saving category");
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This may affect products in this category!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/categories/${id}`);
        fetchCategories();
        toast.success('Category deleted successfully');
      } catch (err) {
        console.error("Error deleting category:", err);
        toast.error('Failed to delete category');
      }
    }
  };

  const handleToggleStatus = async (cat) => {
    const newStatus = cat.status === 'Active' ? 'Inactive' : 'Active';
    const result = await Swal.fire({
      title: 'Change Status?',
      text: `Do you want to set this category as ${newStatus}?`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#2DD4BF',
      cancelButtonColor: '#d33',
      confirmButtonText: `Yes, make it ${newStatus}!`
    });

    if (result.isConfirmed) {
      try {
        await api.put(`/categories/${cat._id}`, { status: newStatus });
        fetchCategories();
        toast.success(`Category is now ${newStatus}`);
      } catch (err) {
        console.error("Error updating status:", err);
        toast.error('Failed to update status');
      }
    }
  };

  const openEditModal = (cat) => {
    setEditingCategory(cat);
    setFormData({ 
      name: cat.name, 
      description: cat.description || '',
      image: cat.image || '',
      status: cat.status || 'Active'
    });
    setIsModalOpen(true);
  };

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
            placeholder="Search categories..." 
            className="w-full bg-white border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-accent-teal outline-none transition-all shadow-sm"
          />
        </div>
        <button 
          onClick={() => {
            setEditingCategory(null);
            setFormData({ name: '', description: '' });
            setIsModalOpen(true);
          }}
          className="w-full md:w-auto bg-accent-teal text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-teal-500/20 transition-all"
        >
          <Plus size={18} />
          Add Category
        </button>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <motion.div
            key={category._id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-accent-teal group-hover:bg-accent-teal group-hover:text-white transition-all">
                <FolderTree size={24} />
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => handleToggleStatus(category)}
                  className="p-2 text-gray-300 hover:text-accent-teal transition-colors"
                  title="Toggle Status"
                >
                  <Eye size={16} />
                </button>
                <button 
                  onClick={() => openEditModal(category)}
                  className="p-2 text-gray-300 hover:text-accent-teal transition-colors"
                >
                  <Edit2 size={16} />
                </button>
                <button 
                  onClick={() => handleDelete(category._id)}
                  className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            <h3 className="text-xl font-heading font-bold text-secondary-slate mb-2 uppercase tracking-tight">
              {category.name}
            </h3>
            <p className="text-gray-400 text-sm mb-6 line-clamp-2">
              {category.description}
            </p>
            
            <div className="flex items-center justify-between pt-6 border-t border-gray-50">
              <button 
                onClick={() => handleToggleStatus(category)}
                className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest transition-all hover:scale-105 ${
                  category.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}
              >
                {category.status}
              </button>
              <div className="flex items-center gap-1 text-accent-teal text-xs font-bold uppercase tracking-widest cursor-pointer hover:gap-2 transition-all">
                View List <ChevronRight size={14} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Category Modal */}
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
              className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <form onSubmit={handleSubmit}>
                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category Name</label>
                    <input 
                      type="text" 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                      placeholder="e.g. Tractors" 
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</label>
                    <textarea 
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none min-h-[100px]" 
                      placeholder="Brief description of this category..."
                    ></textarea>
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

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Category Image</label>
                    <div className="flex items-center gap-6">
                      <div className="w-24 h-24 bg-gray-100 rounded-xl overflow-hidden border border-gray-100 shrink-0">
                        {formData.image ? (
                          <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <Plus size={24} />
                          </div>
                        )}
                      </div>
                      <div className="space-y-2">
                        <label className="inline-block bg-white border border-gray-200 px-4 py-2 rounded-lg text-xs font-bold text-secondary-slate cursor-pointer hover:bg-gray-50 transition-all">
                          {uploading ? 'Uploading...' : 'Choose Image'}
                          <input type="file" className="hidden" onChange={handleImageUpload} disabled={uploading} />
                        </label>
                        <p className="text-[10px] text-gray-400">Recommended: 800x400px (JPG, PNG)</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 flex justify-end gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-gray-400 hover:text-secondary-slate transition-colors">Cancel</button>
                  <button type="submit" className="bg-accent-teal text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-teal-500/20 hover:scale-105 transition-all">
                    {editingCategory ? 'Update Category' : 'Create Category'}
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

export default AdminCategories;
