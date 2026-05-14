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
    <div className="space-y-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <Search size={18} />
          </div>
          <input 
            type="text" 
            placeholder="Search events..." 
            className="w-full bg-white border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-accent-teal outline-none transition-all shadow-sm"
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
          className="w-full md:w-auto bg-primary-red text-white px-8 py-3 rounded-xl font-bold hover:bg-opacity-90 flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition-all"
        >
          <Plus size={18} />
          Create Event
        </button>
      </div>

      {/* Events Table/List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Event Details</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Date & Time</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Location</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</th>
                <th className="px-8 py-5 text-[10px] font-bold uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredEvents.map((event) => (
                <tr key={event._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center text-gray-400 shrink-0">
                        {event.images && event.images.length > 0 ? (
                          <img src={event.images[0].url} alt={event.title} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon size={20} />
                        )}
                      </div>
                      <span className="font-bold text-secondary-slate">{event.title}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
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
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                      <MapPin size={14} className="text-primary-red" />
                      {event.location}
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
                      event.status === 'Upcoming' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {event.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex justify-end gap-2">
                      <button 
                        onClick={() => openEditModal(event)}
                        className="p-2 text-gray-400 hover:text-accent-teal transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(event._id)}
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
      </div>

      {/* Add Event Modal */}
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
              className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-white p-8 border-b border-gray-100 flex justify-between items-center z-10">
                <h3 className="text-2xl font-heading font-bold text-secondary-slate uppercase tracking-tight">
                  {editingEvent ? 'Edit Event' : 'Create New Event'}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-primary-red transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="p-8 space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column: Details */}
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Event Title</label>
                        <input 
                          type="text" 
                          required
                          value={formData.title}
                          onChange={(e) => setFormData({...formData, title: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                          placeholder="e.g. Field Demonstration" 
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Date</label>
                          <input 
                            type="date" 
                            required
                            value={formData.date}
                            onChange={(e) => setFormData({...formData, date: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Time</label>
                          <input 
                            type="text" 
                            required
                            value={formData.time}
                            onChange={(e) => setFormData({...formData, time: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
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
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none" 
                          placeholder="Venue Address" 
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Status</label>
                        <select 
                          value={formData.status}
                          onChange={(e) => setFormData({...formData, status: e.target.value})}
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none"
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
                          className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none min-h-[120px]" 
                          placeholder="Briefly describe the event..."
                        ></textarea>
                      </div>
                    </div>

                    {/* Right Column: Images */}
                    <div className="space-y-6">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Event Images (Posters, Invitations, etc.)</label>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {formData.images.map((img, idx) => (
                          <div key={idx} className="relative group aspect-video rounded-xl overflow-hidden border border-gray-100 bg-gray-50">
                            <img src={img.url} alt="Event" className="w-full h-full object-cover" />
                            <button 
                              type="button"
                              onClick={() => removeImage(idx)}
                              className="absolute top-2 right-2 w-8 h-8 bg-primary-red text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                        
                        {formData.images.length < 10 && (
                          <button 
                            type="button"
                            onClick={() => fileInputRef.current.click()}
                            disabled={uploading}
                            className="aspect-video border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center gap-2 text-gray-400 hover:border-accent-teal hover:text-accent-teal transition-all disabled:opacity-50"
                          >
                            {uploading ? (
                              <div className="w-6 h-6 border-2 border-accent-teal border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                              <>
                                <Upload size={24} />
                                <span className="text-[10px] font-bold uppercase tracking-widest">Add Images</span>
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
                      <p className="text-[10px] text-gray-400 italic">Tip: You can select multiple images at once (Posters, Brochures, Invitation Cards).</p>
                    </div>
                  </div>
                </div>

                <div className="p-8 bg-gray-50 flex justify-end gap-4">
                  <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 font-bold text-gray-400 hover:text-secondary-slate">Cancel</button>
                  <button 
                    type="submit" 
                    disabled={uploading}
                    className="bg-primary-red text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-red-500/20 hover:scale-105 transition-all disabled:opacity-50"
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
