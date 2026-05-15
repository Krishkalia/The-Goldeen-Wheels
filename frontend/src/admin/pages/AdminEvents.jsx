import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Plus from 'lucide-react/icons/plus';
import Search from 'lucide-react/icons/search';
import Edit2 from 'lucide-react/icons/edit-2';
import Trash2 from 'lucide-react/icons/trash-2';
import Calendar from 'lucide-react/icons/calendar';
import MapPin from 'lucide-react/icons/map-pin';
import Clock from 'lucide-react/icons/clock';
import X from 'lucide-react/icons/x';
import ImageIcon from 'lucide-react/icons/image';
import Upload from 'lucide-react/icons/upload';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Swal from 'sweetalert2';
import { toast } from 'react-hot-toast';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef(null);
  
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    status: 'Upcoming',
    images: []
  });

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await api.get('/events');
      setEvents(res.data.data || []);
    } catch (err) {
      console.error("Error fetching events:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const data = new FormData();
    files.forEach(file => {
      data.append('images', file);
    });

    setUploading(true);
    try {
      const res = await api.post('upload/event', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...res.data.data]
      }));
      toast.success('Images uploaded successfully');
    } catch (err) {
      console.error("Upload error:", err.response || err);
      const errorMsg = err.response?.data?.error || 'Failed to upload images';
      toast.error(errorMsg);
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEvent) {
        await api.put(`/events/${editingEvent._id}`, formData);
      } else {
        await api.post('/events', formData);
      }
      setIsModalOpen(false);
      setEditingEvent(null);
      setFormData({ title: '', date: '', time: '', location: '', description: '', status: 'Upcoming', images: [] });
      fetchEvents();
      toast.success(editingEvent ? 'Event updated' : 'Event created');
    } catch (err) {
      console.error("Error saving event:", err);
      toast.error('Failed to save event');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Delete event?',
      text: "This event will be removed from your schedule.",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/events/${id}`);
        fetchEvents();
        toast.success('Event deleted');
      } catch (err) {
        console.error("Error deleting event:", err);
        toast.error('Failed to delete event');
      }
    }
  };

  const openEditModal = (event) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      date: event.date,
      time: event.time,
      location: event.location,
      description: event.description || '',
      status: event.status,
      images: event.images || []
    });
    setIsModalOpen(true);
  };

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase())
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
            placeholder="Search events..." 
            className="w-full bg-white border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-accent-teal outline-none transition-all shadow-sm text-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => {
            setEditingEvent(null);
            setFormData({ title: '', date: '', time: '', location: '', description: '', status: 'Upcoming', images: [] });
            setIsModalOpen(true);
          }}
          className="w-full lg:w-auto bg-primary-red text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition-all active:scale-95 text-sm"
        >
          <Plus size={18} />
          <span>Create Event</span>
        </button>
      </div>

      {/* Events Table Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto scrollbar-hide">
          <table className="w-full text-left min-w-[800px] lg:min-w-full">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Event Details</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Date & Time</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Location</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-4 md:px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredEvents.map((event) => (
                <tr key={event._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 md:px-8 py-5">
                    <div className="flex items-center gap-3 md:gap-4">
                      <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center text-gray-400 shrink-0">
                        {event.images && event.images.length > 0 ? (
                          <img src={event.images[0].url} alt={event.title} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon size={20} />
                        )}
                      </div>
                      <span className="font-bold text-secondary-slate text-sm truncate max-w-[150px] md:max-w-none">{event.title}</span>
                    </div>
                  </td>
                  <td className="px-4 md:px-8 py-5">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-bold text-secondary-slate">
                        <Calendar size={14} className="text-accent-teal" />
                        {event.date}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-medium text-gray-400">
                        <Clock size={14} />
                        {event.time}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 md:px-8 py-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-500 truncate max-w-[200px]">
                      <MapPin size={14} className="text-primary-red shrink-0" />
                      {event.location}
                    </div>
                  </td>
                  <td className="px-4 md:px-8 py-5">
                    <span className={`text-[9px] md:text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                      event.status === 'Upcoming' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {event.status}
                    </span>
                  </td>
                  <td className="px-4 md:px-8 py-5 text-right">
                    <div className="flex justify-end gap-1 md:gap-2">
                      <button 
                        onClick={() => openEditModal(event)}
                        className="p-1.5 md:p-2 text-gray-400 hover:text-accent-teal transition-colors"
                      >
                        <Edit2 size={16} md:size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(event._id)}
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

      {/* Add Event Modal (Responsive) */}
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
              <div className="p-4 md:p-8 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-20">
                <h3 className="text-lg md:text-2xl font-heading font-bold text-secondary-slate uppercase tracking-tight">
                  {editingEvent ? 'Edit Event' : 'Create New Event'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-gray-400 hover:text-primary-red transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="flex-grow overflow-hidden flex flex-col">
                <div className="p-4 md:p-8 overflow-y-auto space-y-6 flex-grow pb-32 lg:pb-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
                    {/* Left Column: Details */}
                    <div className="space-y-4 md:space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Event Title</label>
                        <input 
                          type="text" 
                          required
                          value={formData.title}
                          onChange={(e) => setFormData({...formData, title: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                          placeholder="e.g. Field Demonstration" 
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Date</label>
                          <input 
                            type="date" 
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Time</label>
                          <input 
                            type="text" 
                            required
                            value={formData.time}
                            onChange={(e) => setFormData({...formData, time: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                            placeholder="e.g. 10:00 AM" 
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Location</label>
                        <input 
                          type="text" 
                          required
                          value={formData.location}
                          onChange={(e) => setFormData({...formData, location: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm" 
                          placeholder="Venue Address" 
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</label>
                        <select 
                          value={formData.status}
                          onChange={(e) => setFormData({...formData, status: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none text-sm"
                        >
                          <option value="Upcoming">Upcoming</option>
                          <option value="Past">Past</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Description</label>
                        <textarea 
                          value={formData.description}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none min-h-[100px] text-sm" 
                          placeholder="Briefly describe the event..."
                        ></textarea>
                      </div>
                    </div>

                    {/* Right Column: Images */}
                    <div className="space-y-4 md:space-y-6">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Event Images</label>
                      
                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                        {formData.images.map((img, idx) => (
                          <div key={idx} className="relative group aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50 shadow-sm">
                            <img src={img.url} alt="Event" className="w-full h-full object-cover" />
                            <button 
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="absolute top-2 right-2 w-8 h-8 bg-primary-red text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                            >
                              <X size={14} />
                            </button>
                          </div>
                        ))}
                        
                        {formData.images.length < 10 && (
                          <button 
                            type="button"
                            onClick={() => fileInputRef.current.click()}
                            disabled={uploading}
                            className="aspect-video border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-accent-teal hover:text-accent-teal hover:bg-accent-teal/5 transition-all disabled:opacity-50"
                          >
                            {uploading ? (
                              <div className="w-5 h-5 border-2 border-accent-teal border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              <>
                                <Upload size={20} />
                                <span className="text-[9px] font-black uppercase tracking-widest">Upload</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                      <input 
                        type="file" 
                        ref={fileInputRef}
                        multiple
                        onChange={handleImageUpload}
                        className="hidden" 
                        accept="image/*"
                      />
                      <p className="text-[10px] text-gray-400 italic">Select posters, invitations or brochures.</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 md:p-8 bg-gray-50 border-t border-gray-100 flex gap-3 sticky bottom-0 z-20">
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
                    {editingEvent ? 'Update Event' : 'Publish Event'}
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

export default AdminEvents;
