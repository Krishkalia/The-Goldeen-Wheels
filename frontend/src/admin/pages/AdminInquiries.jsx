import React, { useState, useEffect } from 'react';
import Search from 'lucide-react/icons/search';
import Trash2 from 'lucide-react/icons/trash-2';
import Eye from 'lucide-react/icons/eye';
import Mail from 'lucide-react/icons/mail';
import Phone from 'lucide-react/icons/phone';
import Calendar from 'lucide-react/icons/calendar';
import MessageCircle from 'lucide-react/icons/message-circle';
import MoreHorizontal from 'lucide-react/icons/more-horizontal';
import CheckCircle from 'lucide-react/icons/check-circle';
import Clock from 'lucide-react/icons/clock';
import AlertCircle from 'lucide-react/icons/alert-circle';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import X from 'lucide-react/icons/x';
import Swal from 'sweetalert2';
import { toast } from 'react-hot-toast';

const AdminInquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await api.get('/inquiries');
      setInquiries(res.data.data || []);
    } catch (err) {
      console.error("Error fetching inquiries:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleUpdateStatus = async (id, newStatus) => {
    try {
      await api.put(`/inquiries/${id}`, { status: newStatus });
      fetchInquiries();
      if (newStatus === 'Closed') {
        toast.success('Inquiry closed');
      }
    } catch (err) {
      console.error("Error updating inquiry:", err);
      toast.error('Failed to update status');
    }
  };

  const handleViewInquiry = (inquiry) => {
    setSelectedInquiry(inquiry);
    if (inquiry.status === 'New') {
      handleUpdateStatus(inquiry._id, 'Read');
    }
  };

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "This inquiry will be permanently removed!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        await api.delete(`/inquiries/${id}`);
        fetchInquiries();
        toast.success('Inquiry deleted');
      } catch (err) {
        console.error("Error deleting inquiry:", err);
        toast.error('Failed to delete inquiry');
      }
    }
  };

  const filteredInquiries = inquiries.filter(i => {
    const matchesSearch = i.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          i.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
            placeholder="Search inquiries..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-gray-100 pl-12 pr-4 py-3 rounded-xl focus:ring-1 focus:ring-accent-teal outline-none shadow-sm text-sm"
          />
        </div>
        <div className="w-full lg:w-auto">
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full lg:w-auto bg-white border border-gray-100 px-6 py-3 rounded-xl font-bold text-secondary-slate outline-none shadow-sm text-sm"
          >
            <option value="All">All Inquiries</option>
            <option value="New">New Unread</option>
            <option value="Read">Already Read</option>
            <option value="Closed">Closed / Resolved</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredInquiries.length > 0 ? (
          filteredInquiries.map((inquiry, idx) => (
            <motion.div
              key={inquiry._id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              className={`bg-white p-4 md:p-6 rounded-2xl shadow-sm border ${
                inquiry.status === 'New' ? 'border-primary-red/20 ring-1 ring-primary-red/5' : 'border-gray-100'
              } hover:shadow-md transition-all group`}
            >
              <div className="flex flex-col lg:flex-row justify-between gap-4 md:gap-6">
                <div className="flex gap-4 md:gap-6">
                  <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center font-bold text-lg md:text-xl shrink-0 ${
                    inquiry.status === 'New' ? 'bg-primary-red text-white' : 
                    inquiry.status === 'Read' ? 'bg-accent-teal/10 text-accent-teal' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {inquiry.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1 md:mb-2">
                      <h3 className={`text-base md:text-lg font-heading font-bold truncate ${inquiry.status === 'New' ? 'text-primary-red' : 'text-secondary-slate'}`}>{inquiry.name}</h3>
                      <span className={`text-[8px] md:text-[10px] font-bold px-2 md:px-3 py-1 rounded-full uppercase tracking-widest ${
                        inquiry.status === 'New' ? 'bg-primary-red text-white shadow-lg shadow-red-500/20' : 
                        inquiry.status === 'Read' ? 'bg-accent-teal text-white' : 
                        'bg-gray-200 text-gray-500'
                      }`}>
                        {inquiry.status}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-x-4 md:gap-x-6 gap-y-1 text-[11px] md:text-sm text-gray-500 font-semibold">
                      <span className="flex items-center gap-1.5"><Mail size={14} className="text-gray-300" /> {inquiry.email}</span>
                      <span className="flex items-center gap-1.5"><Phone size={14} className="text-gray-300" /> {inquiry.phone}</span>
                      <span className="flex items-center gap-1.5 hidden sm:flex"><Calendar size={14} className="text-gray-300" /> {new Date(inquiry.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-row sm:items-center justify-between lg:justify-end gap-4 md:gap-6 pt-4 lg:pt-0 border-t lg:border-t-0 border-gray-50">
                  <div className="lg:text-right min-w-0">
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Subject</p>
                    <p className="font-bold text-secondary-slate truncate text-sm md:text-base lg:max-w-[200px]">{inquiry.subject}</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => handleViewInquiry(inquiry)}
                      className="flex-1 sm:flex-none bg-gray-50 hover:bg-accent-teal hover:text-white p-2.5 md:p-3 rounded-xl transition-all text-gray-400 flex items-center justify-center"
                    >
                      <Eye size={18} />
                    </button>
                    {inquiry.status !== 'Closed' && (
                      <button 
                        onClick={() => handleUpdateStatus(inquiry._id, 'Closed')}
                        className="flex-1 sm:flex-none bg-gray-50 hover:bg-green-500 hover:text-white p-2.5 md:p-3 rounded-xl transition-all text-gray-400 flex items-center justify-center"
                      >
                        <CheckCircle size={18} />
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(inquiry._id)}
                      className="flex-1 sm:flex-none bg-gray-50 hover:bg-red-500 hover:text-white p-2.5 md:p-3 rounded-xl transition-all text-gray-400 flex items-center justify-center"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200 p-6">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
              <AlertCircle size={32} md:size={40} className="text-gray-300" />
            </div>
            <h3 className="text-lg md:text-xl font-heading font-bold text-secondary-slate mb-2">No inquiries found</h3>
            <p className="text-sm text-gray-400">Try adjusting your search or status filters.</p>
          </div>
        )}
      </div>

      {/* View Inquiry Modal (Responsive) */}
      <AnimatePresence>
        {selectedInquiry && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center lg:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-secondary-black/60 backdrop-blur-sm hidden lg:block"
              onClick={() => setSelectedInquiry(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 1, y: '100%' }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1, y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full h-full lg:h-auto lg:max-w-2xl bg-white lg:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="p-4 md:p-8 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
                <div>
                  <h3 className="text-lg md:text-xl font-heading font-bold text-secondary-slate">Inquiry Details</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">
                    {new Date(selectedInquiry.createdAt).toLocaleString()}
                  </p>
                </div>
                <button onClick={() => setSelectedInquiry(null)} className="p-2 text-gray-400 hover:text-primary-red transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-4 md:p-8 space-y-6 md:space-y-8 overflow-y-auto flex-grow pb-32 lg:pb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  <div>
                    <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Customer Name</label>
                    <p className="font-bold text-secondary-slate text-base md:text-lg">{selectedInquiry.name}</p>
                  </div>
                  <div>
                    <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Subject</label>
                    <p className="font-bold text-secondary-slate text-base md:text-lg">{selectedInquiry.subject}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                  <div>
                    <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Email Address</label>
                    <a href={`mailto:${selectedInquiry.email}`} className="font-bold text-accent-teal hover:underline text-sm md:text-base truncate block">{selectedInquiry.email}</a>
                  </div>
                  <div>
                    <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">Phone Number</label>
                    <a href={`tel:${selectedInquiry.phone}`} className="font-bold text-secondary-slate text-sm md:text-base block">{selectedInquiry.phone}</a>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 md:p-6 rounded-xl border border-gray-100">
                  <label className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-3">Message Body</label>
                  <p className="text-secondary-slate text-sm md:text-base leading-relaxed whitespace-pre-wrap">
                    {selectedInquiry.message || "No message content provided."}
                  </p>
                </div>
              </div>

              <div className="p-4 md:p-8 bg-gray-50 flex flex-col sm:flex-row justify-end gap-3 border-t border-gray-100 sticky bottom-0 z-10">
                <button onClick={() => setSelectedInquiry(null)} className="order-2 sm:order-1 px-8 py-3 font-bold text-gray-500 hover:text-secondary-slate text-sm transition-colors">Close</button>
                <a 
                  href={`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.subject}`}
                  className="order-1 sm:order-2 bg-primary-red text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-red-500/20 hover:scale-105 transition-all flex items-center justify-center gap-2 text-sm"
                >
                  <Mail size={18} />
                  Reply via Email
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminInquiries;
