import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Plus from 'lucide-react/icons/plus';
import Search from 'lucide-react/icons/search';
import Edit2 from 'lucide-react/icons/edit-2';
import Trash2 from 'lucide-react/icons/trash-2';
import X from 'lucide-react/icons/x';
import ImageIcon from 'lucide-react/icons/image';
import UserIcon from 'lucide-react/icons/user';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { toast } from 'react-hot-toast';

const AdminTeam = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    description: '',
    type: 'Staff',
    order: 0,
    status: 'Active',
    image: { url: '', public_id: '' }
  });

  const fetchTeam = async () => {
    setLoading(true);
    try {
      const res = await api.get('/team/admin');
      setTeam(res.data.data || []);
    } catch (err) {
      console.error("Error fetching team:", err);
      toast.error('Failed to fetch team members');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('image', file);

    setUploading(true);
    try {
      const res = await api.post('/upload/image', data);
      setFormData({
        ...formData,
        image: {
          url: res.data.data.url,
          public_id: res.data.data.publicId
        }
      });
      toast.success('Image uploaded');
    } catch (err) {
      console.error("Upload error:", err);
      toast.error('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.image.url) {
      return toast.error('Please upload an image');
    }

    try {
      if (editingMember) {
        await api.put(`/team/${editingMember._id}`, formData);
      } else {
        await api.post('/team', formData);
      }
      setIsModalOpen(false);
      resetForm();
      fetchTeam();
      toast.success(editingMember ? 'Member updated' : 'Member added');
    } catch (err) {
      console.error("Error saving member:", err);
      toast.error('Failed to save member');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete member?',
      text: "This will remove them from the About Us page.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/team/${id}`);
        fetchTeam();
        toast.success('Member deleted');
      } catch (err) {
        console.error("Error deleting member:", err);
        toast.error('Failed to delete member');
      }
    }
  };

  const resetForm = () => {
    setEditingMember(null);
    setFormData({
      name: '',
      role: '',
      description: '',
      type: 'Staff',
      order: 0,
      status: 'Active',
      image: { url: '', public_id: '' }
    });
  };

  const openEditModal = (member) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      role: member.role,
      description: member.description || '',
      type: member.type || 'Staff',
      order: member.order || 0,
      status: member.status || 'Active',
      image: member.image || { url: '', public_id: '' }
    });
    setIsModalOpen(true);
  };

  const filteredTeam = team.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-4 md:space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4">
        <div className="relative w-full lg:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search team..." 
            className="w-full bg-white border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-accent-teal outline-none transition-all shadow-sm text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="w-full lg:w-auto bg-primary-red text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition-all active:scale-95 text-sm"
        >
          <Plus size={18} />
          <span>Add Member</span>
        </button>
      </div>

      {/* Team List Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left min-w-[800px] lg:min-w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Member</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Role</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Type</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Order</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredTeam.map((member) => (
                <tr key={member._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 md:px-8 py-5">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                        {member.image?.url ? (
                          <img src={member.image.url} alt={member.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                            <UserIcon size={20} />
                          </div>
                        )}
                      </div>
                      <span className="font-bold text-secondary-slate text-sm truncate max-w-[150px] md:max-w-none">{member.name}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-8 py-5 text-xs md:text-sm text-gray-500 font-medium">{member.role}</td>
                  <td className="px-4 md:px-8 py-5 text-sm">
                    <span className={`px-2.5 md:px-3 py-1 rounded-full text-[8px] md:text-[10px] font-bold uppercase tracking-widest ${
                      member.type === 'Founder' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {member.type}
                    </span>
                  </td>
                  <td className="px-4 md:px-8 py-5 text-xs md:text-sm text-gray-500 font-bold">{member.order}</td>
                  <td className="px-4 md:px-8 py-5">
                    <span className={`text-[8px] md:text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                      member.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {member.status}
                    </span>
                  </td>
                  <td className="px-4 md:px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 md:gap-2">
                      <button 
                        onClick={() => openEditModal(member)}
                        className="p-1.5 md:p-2 text-gray-400 hover:text-accent-teal transition-colors"
                      >
                        <Edit2 size={16} md:size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(member._id)}
                        className="p-1.5 md:p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={16} md:size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Team Member Modal (Responsive) */}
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
              className="relative w-full h-full lg:h-auto lg:max-h-[90vh] lg:max-w-2xl bg-white lg:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-4 md:p-8 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-20">
                <h3 className="text-lg md:text-2xl font-heading font-bold text-secondary-slate uppercase tracking-tight">
                  {editingMember ? 'Edit Member' : 'Add New Member'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-primary-red transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="flex-grow overflow-hidden flex flex-col">
                <div className="p-4 md:p-8 overflow-y-auto space-y-6 flex-grow pb-32 lg:pb-8">
                  {/* Image Upload */}
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Profile Image</label>
                    <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-6">
                      <div className="w-32 h-32 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden relative group shrink-0">
                        {formData.image.url ? (
                          <img src={formData.image.url} alt="Preview" className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon size={32} className="text-gray-300" />
                        )}
                        {uploading && (
                          <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                            <div className="w-6 h-6 border-2 border-accent-teal border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        )}
                      </div>
                      <div className="flex-grow space-y-2 w-full text-center sm:text-left">
                        <input 
                          type="file" 
                          id="image-upload"
                          className="hidden" 
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                        <label 
                          htmlFor="image-upload"
                          className="inline-flex bg-secondary-slate text-white px-6 py-2.5 rounded-lg text-xs font-bold cursor-pointer hover:bg-opacity-90 transition-all w-full sm:w-auto justify-center"
                        >
                          {formData.image.url ? 'Change Image' : 'Upload Image'}
                        </label>
                        <p className="text-[10px] text-gray-400">JPG, PNG or WebP. Max 2MB.</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Role</label>
                      <input 
                        type="text" 
                        required
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                        placeholder="e.g. Sales Manager" 
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Type</label>
                      <select 
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm"
                      >
                        <option value="Staff">Staff</option>
                        <option value="Founder">Founder</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Display Order</label>
                      <input 
                        type="number" 
                        value={formData.order}
                        onChange={(e) => setFormData({...formData, order: parseInt(e.target.value)})}
                        className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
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
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Bio/Description</label>
                    <textarea 
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none min-h-[100px] text-sm" 
                      placeholder="Short bio for founders..."
                    ></textarea>
                  </div>
                </div>

                <div className="p-4 md:p-8 bg-gray-50 flex gap-3 sticky bottom-0 z-20 border-t border-gray-100">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 lg:flex-none px-6 py-3 font-bold text-gray-500 hover:text-secondary-slate text-sm transition-colors">Cancel</button>
                  <button 
                    type="submit" 
                    disabled={uploading} 
                    className="flex-[2] lg:flex-none bg-primary-red text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-red-500/20 active:scale-95 transition-all disabled:opacity-50 text-sm"
                  >
                    {editingMember ? 'Update Member' : 'Add Member'}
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

export default AdminTeam;
