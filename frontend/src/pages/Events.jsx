import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Calendar from 'lucide-react/icons/calendar';
import MapPin from 'lucide-react/icons/map-pin';
import Clock from 'lucide-react/icons/clock';
import ArrowRight from 'lucide-react/icons/arrow-right';
import X from 'lucide-react/icons/x';
import api from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [expandedEvents, setExpandedEvents] = useState({});

  const toggleExpand = (id) => {
    setExpandedEvents(prev => ({ ...prev, [id]: !prev[id] }));
  };

  React.useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events');
        setEvents(res.data.data || []);
      } catch (err) {
        console.error("Error fetching events:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const openInMaps = (location) => {
    const encodedLocation = encodeURIComponent(location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedLocation}`, '_blank');
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-32 bg-secondary-slate overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Events Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary-slate via-secondary-slate to-transparent"></div>
        </div>
        <div className="container-custom relative z-10 text-center">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 uppercase tracking-tight"
          >
            THE GOLDEN EVENTS
          </motion.h1>
          <div className="w-24 h-1 bg-accent-teal mx-auto"></div>
          <p className="text-white/70 mt-6 max-w-2xl mx-auto font-medium">
            Stay updated with our latest field days, service camps, and farmer meets across the region.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="section bg-gray-50/50">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-16">
            {events.length > 0 ? events.map((event, idx) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 hover:shadow-primary-red/5 transition-all duration-500 group"
              >
                {/* Event Image / Poster */}
                <div className="lg:w-2/5 relative overflow-hidden bg-secondary-black">
                  <img 
                    src={event.images && event.images.length > 0 ? event.images[0].url : "https://images.unsplash.com/photo-1594488311317-0238e833633d?q=80&w=800&auto=format&fit=crop"} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90" 
                    alt={event.title} 
                  />
                  <div className="absolute top-8 left-8 bg-primary-red text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-2xl">
                    {event.status}
                  </div>
                  
                  {/* Small Grid for more images */}
                  {event.images && event.images.length > 1 && (
                    <div className="absolute bottom-6 left-6 right-6 flex gap-2">
                      {event.images.slice(1, 4).map((img, i) => (
                        <div 
                          key={i} 
                          className="w-16 h-16 rounded-xl overflow-hidden border-2 border-white/20 hover:border-accent-teal transition-all cursor-pointer shadow-lg"
                          onClick={() => setSelectedImage(img.url)}
                        >
                          <img src={img.url} className="w-full h-full object-cover" alt="Event Details" />
                        </div>
                      ))}
                      {event.images.length > 4 && (
                        <div className="w-16 h-16 rounded-xl bg-secondary-black/80 backdrop-blur-md flex items-center justify-center text-white text-xs font-bold border-2 border-white/20">
                          +{event.images.length - 4}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Event Details */}
                <div className="lg:w-3/5 p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-8 mb-8">
                      <div className="flex items-center gap-3 text-accent-teal">
                        <Calendar size={20} />
                        <span className="text-xs font-black uppercase tracking-widest">
                          {new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-gray-400">
                        <Clock size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">{event.time}</span>
                      </div>
                    </div>
                    
                    <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary-slate mb-6 leading-tight uppercase tracking-tight">
                      {event.title}
                    </h2>
                    
                    <div className="flex items-start gap-3 text-gray-500 mb-8 font-medium">
                      <MapPin size={22} className="text-primary-red shrink-0 mt-1" />
                      <span className="text-sm md:text-base">{event.location}</span>
                    </div>
                    
                    <div className={`prose prose-sm text-gray-500 leading-relaxed ${!expandedEvents[event._id] ? 'line-clamp-2' : ''} max-w-none transition-all duration-300`}>
                      {event.description}
                    </div>
                    {event.description && event.description.length > 100 && (
                      <button 
                        onClick={() => toggleExpand(event._id)}
                        className="text-primary-red font-bold text-xs uppercase tracking-widest mt-4 hover:text-secondary-black transition-colors"
                      >
                        {expandedEvents[event._id] ? 'Read Less' : 'Read More...'}
                      </button>
                    )}
                    <div className="mb-10"></div>
                  </div>

                  <div className="flex flex-wrap gap-6 pt-8 border-t border-gray-50">
                    <button 
                      onClick={() => openInMaps(event.location)}
                      className="flex items-center gap-4 bg-secondary-slate text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-primary-red transition-all shadow-xl shadow-slate-200"
                    >
                      Show Directions
                      <MapPin size={18} />
                    </button>
                    
                    {event.images && event.images.length > 0 && (
                      <button 
                        onClick={() => setSelectedImage(event.images[0].url)}
                        className="flex items-center gap-4 border border-gray-200 text-secondary-slate px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-gray-50 transition-all"
                      >
                        View Invitation
                        <ArrowRight size={18} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
                <Calendar size={64} className="mx-auto text-gray-200 mb-6" />
                <h3 className="text-2xl font-heading font-bold text-gray-400 uppercase tracking-widest">No Events Scheduled</h3>
                <p className="text-gray-400 mt-4 max-w-sm mx-auto font-medium">We'll be announcing our next field meets and service camps very soon. Stay tuned!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-teal via-primary-red to-accent-teal opacity-20"></div>
        <div className="container-custom text-center">
          <p className="text-accent-teal font-black uppercase tracking-[0.4em] text-[10px] mb-6">Stay Informed</p>
          <h3 className="text-3xl md:text-5xl font-heading font-bold text-secondary-slate mb-6 uppercase tracking-tight">Never Miss an Update</h3>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto font-medium">Subscribe to our newsletter and be the first to know about upcoming service camps, demo days, and machinery launches in your area.</p>
          
          <div className="flex flex-col sm:flex-row max-w-xl mx-auto gap-4">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-grow px-8 py-5 rounded-2xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-accent-teal/20 focus:bg-white transition-all shadow-inner"
            />
            <button className="bg-primary-red text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs hover:bg-secondary-black transition-all shadow-xl shadow-red-500/20">
              Subscribe Now
            </button>
          </div>
        </div>
      </section>

      {/* Image Modal Preview */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-secondary-black/95 backdrop-blur-md"
              onClick={() => setSelectedImage(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center pointer-events-none"
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute top-0 right-0 p-4 text-white hover:text-primary-red transition-colors pointer-events-auto"
              >
                <X size={40} />
              </button>
              <img 
                src={selectedImage} 
                className="max-w-full max-h-full object-contain shadow-2xl rounded-sm pointer-events-auto"
                alt="Event Detail Fullscreen" 
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Events;
