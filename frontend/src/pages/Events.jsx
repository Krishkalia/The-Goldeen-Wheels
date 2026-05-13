import React from 'react';
import { motion } from 'framer-motion';
import Calendar from 'lucide-react/icons/calendar';
import MapPin from 'lucide-react/icons/map-pin';
import Clock from 'lucide-react/icons/clock';
import ArrowRight from 'lucide-react/icons/arrow-right';
import api from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';



const Events = () => {
  const [events, setEvents] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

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
            className="text-4xl md:text-6xl font-heading font-bold text-white mb-6"
          >
            UPCOMING EVENTS
          </motion.h1>
          <div className="w-24 h-1 bg-accent-teal mx-auto"></div>
          <p className="text-white/70 mt-6 max-w-2xl mx-auto font-medium">
            Stay updated with our latest field days, service camps, and farmer meets across the region.
          </p>
        </div>
      </section>

      {/* Events List */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-12">
            {events.length > 0 ? events.map((event, idx) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex flex-col lg:flex-row bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-500 group"
              >
                {/* Event Image */}
                <div className="lg:w-1/3 relative overflow-hidden bg-gray-100">
                  <img 
                    src={event.imageUrl || "https://images.unsplash.com/photo-1594488311317-0238e833633d?q=80&w=800&auto=format&fit=crop"} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                    alt={event.title} 
                  />
                  <div className="absolute top-6 left-6 bg-accent-teal text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                    {event.status}
                  </div>
                </div>

                {/* Event Details */}
                <div className="lg:w-2/3 p-8 md:p-12 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-6 mb-6">
                      <div className="flex items-center gap-2 text-accent-teal">
                        <Calendar size={18} />
                        <span className="text-sm font-bold uppercase tracking-wider">{new Date(event.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Clock size={18} />
                        <span className="text-sm font-semibold">{event.time}</span>
                      </div>
                    </div>
                    
                    <h2 className="text-3xl font-heading font-bold text-secondary-slate mb-4 group-hover:text-primary-red transition-colors">
                      {event.title}
                    </h2>
                    
                    <div className="flex items-start gap-2 text-gray-500 mb-6 font-medium">
                      <MapPin size={20} className="text-primary-red shrink-0 mt-1" />
                      <span>{event.location}</span>
                    </div>
                    
                    <p className="text-gray-500 leading-relaxed mb-8 max-w-3xl">
                      {event.description}
                    </p>
                  </div>

                  <div>
                    <button className="flex items-center gap-3 text-secondary-slate font-bold uppercase tracking-widest text-sm hover:text-primary-red transition-all group/btn">
                      Get Directions / RSVP
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover/btn:bg-primary-red group-hover/btn:text-white transition-all">
                        <ArrowRight size={16} />
                      </div>
                    </button>
                  </div>
                </div>
              </motion.div>
            )) : (
              <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-heading font-bold text-gray-400 uppercase tracking-widest">No Events Scheduled</h3>
                <p className="text-gray-400 mt-2">Please check back later for updates.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="py-20 bg-surface border-t border-gray-100">
        <div className="container-custom text-center">
          <h3 className="text-2xl font-heading font-bold text-secondary-slate mb-4 uppercase">Never Miss an Update</h3>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">Subscribe to our newsletter and be the first to know about upcoming service camps and machinery launches.</p>
          <div className="flex max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Your Email Address" 
              className="flex-grow px-6 py-4 rounded-l-xl bg-white border border-gray-100 focus:outline-none focus:ring-1 focus:ring-accent-teal shadow-sm"
            />
            <button className="bg-secondary-slate text-white px-8 py-4 rounded-r-xl font-bold uppercase tracking-widest text-sm hover:bg-primary-red transition-all shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
