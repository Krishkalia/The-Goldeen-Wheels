import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Plus from 'lucide-react/icons/plus';
import Trash2 from 'lucide-react/icons/trash-2';
import ImageIcon from 'lucide-react/icons/image';
import X from 'lucide-react/icons/x';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { toast } from 'react-hot-toast';

const AdminGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    images: [],
    category: 'General'
  });

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const res = await api.get('/gallery');
      setImages(res.data.data || []);
    } catch (err) {
      console.error("Error fetching gallery:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const data = new FormData();
    data.append('gallery', file);

    try {
      const res = await api.post('/upload/gallery', data);
      setFormData({ 
        ...formData, 
        images: [{ url: res.data.data.url, publicId: res.data.data.publicId }] 
      });
    } catch (err) {
      console.error("Image upload failed:", err);
      const message = err.response?.data?.details || err.response?.data?.error || err.message || "Upload failed";
      toast.error(`Upload failed: ${message}`);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.images.length === 0) return alert("Please upload an image first");

    try {
      await api.post('/gallery', formData);
      setIsModalOpen(false);
      setFormData({ title: '', images: [], category: 'General' });
      fetchGallery();
      toast.success('Image added to gallery');
    } catch (err) {
      console.error("Error saving gallery item:", err);
      toast.error('Failed to save image');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete image?',
      text: "This will remove the image from your gallery.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/gallery/${id}`);
        fetchGallery();
        toast.success('Image deleted');
      } catch (err) {
        console.error("Error deleting image:", err);
        toast.error('Failed to delete image');
      }
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold text-secondary-slate uppercase tracking-tight">Gallery Manager</h2>
          <p className="text-gray-400 text-sm font-bold uppercase tracking-widest mt-1">Manage showcase images</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-primary-red text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-red-500/20 hover:scale-105 transition-all"
        >
          <Plus size={20} />
          Add Image
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((img) => (
          <motion.div
            key={img._id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="group relative aspect-square bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
          >
            <img src={img.images?.[0]?.url || img.imageUrl} alt={img.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            <div className="absolute inset-0 bg-secondary-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
              <p className="text-white font-bold text-sm mb-2">{img.title}</p>
              <button 
                onClick={() => handleDelete(img._id)}
                className="w-full bg-red-500 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition-colors"
              >
                <Trash2 size={16} />
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </div>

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
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h3 className="text-2xl font-heading font-bold text-secondary-slate uppercase tracking-tight">Add Gallery Image</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-primary-red transition-colors">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="p-8 space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Image Title</label>
                    <input 
                      type="text" 
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                      placeholder="e.g. Field Demonstration" 
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Upload Photo</label>
                    {formData.images.length > 0 ? (
                      <div className="relative aspect-video rounded-xl overflow-hidden border border-gray-100">
                        <img src={formData.images[0].url} alt="" className="w-full h-full object-cover" />
                        <button 
                          type="button"
                          onClick={() => setFormData({...formData, images: []})}
                          className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow-lg"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <label className="aspect-video rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-accent-teal transition-colors">
                        <ImageIcon size={32} className="text-gray-300 mb-2" />
                        <span className="text-sm font-bold text-gray-400">Click to upload image</span>
                        <input type="file" className="hidden" onChange={handleImageUpload} />
                      </label>
                    )}
                    {uploading && <p className="text-xs font-bold text-accent-teal animate-pulse mt-2 text-center">Uploading to Cloudinary...</p>}
                  </div>
                </div>

                <div className="p-8 bg-gray-50 flex justify-end gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-gray-400 hover:text-secondary-slate transition-colors">Cancel</button>
                  <button 
                    type="submit" 
                    disabled={uploading || formData.images.length === 0}
                    className="bg-primary-red text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-red-500/20 hover:scale-105 transition-all disabled:opacity-50"
                  >
                    Publish to Gallery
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

export default AdminGallery;
