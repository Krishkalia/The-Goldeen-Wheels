import React from 'react';
import { motion } from 'framer-motion';
import Phone from 'lucide-react/icons/phone';
import Mail from 'lucide-react/icons/mail';
import MapPin from 'lucide-react/icons/map-pin';
import Clock from 'lucide-react/icons/clock';
import { useLocation } from 'react-router-dom';
import api from '../services/api';

const Contact = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const selectedProduct = queryParams.get('product');

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    phone: '',
    subject: selectedProduct ? `Enquiry for ${selectedProduct}` : '',
    message: ''
  });
  const [status, setStatus] = React.useState({ loading: false, success: false, error: null });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, success: false, error: null });
    try {
      await api.post('/inquiries', formData);
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: false, error: 'Failed to send message. Please try again.' });
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary-slate overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1594488311317-0238e833633d?q=80&w=1920&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary-slate via-secondary-slate/80 to-transparent"></div>
        </div>
        
        <div className="container-custom relative z-10 text-center px-4">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-6xl font-heading font-bold text-white uppercase tracking-tight"
          >
            Contact The Golden Wheels
          </motion.h1>
          <div className="w-16 md:w-20 h-1 md:h-1.5 bg-primary-red mx-auto mt-6 md:mt-8 mb-6"></div>
          <p className="text-gray-300 max-w-2xl mx-auto font-medium text-sm md:text-base">
            Get in touch with our expert team for inquiries regarding Escorts Kubota machinery, spare parts, or service appointments.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 bg-white border border-gray-100 p-8 md:p-12 rounded-xl shadow-lg"
            >
              <h2 className="text-2xl font-heading font-bold text-secondary-slate mb-8">Send us a message</h2>
              <form className="space-y-6" onSubmit={handleSubmit}>
                {status.success && (
                  <div className="bg-green-50 text-green-600 p-4 rounded-lg font-bold text-sm">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                {status.error && (
                  <div className="bg-red-50 text-red-600 p-4 rounded-lg font-bold text-sm">
                    {status.error}
                  </div>
                )}
                <div className="grid grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-gray-50 border border-gray-100 px-3 sm:px-4 py-2 sm:py-3 rounded-sm focus:ring-1 focus:ring-accent-teal outline-none transition-all text-sm" 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-400">Email Address</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-gray-50 border border-gray-100 px-3 sm:px-4 py-2 sm:py-3 rounded-sm focus:ring-1 focus:ring-accent-teal outline-none transition-all text-sm" 
                      placeholder="john@example.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-400">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      className="w-full bg-gray-50 border border-gray-100 px-3 sm:px-4 py-2 sm:py-3 rounded-sm focus:ring-1 focus:ring-accent-teal outline-none transition-all text-sm" 
                      placeholder="+91 00000 00000" 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-gray-400">Subject</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-gray-50 border border-gray-100 px-3 sm:px-4 py-2 sm:py-3 rounded-sm focus:ring-1 focus:ring-accent-teal outline-none transition-all text-sm" 
                      placeholder="Machinery Inquiry" 
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Message</label>
                  <textarea 
                    rows="5" 
                    required
                    className="w-full bg-gray-50 border border-gray-100 px-4 py-3 rounded-sm focus:ring-1 focus:ring-accent-teal outline-none transition-all resize-none" 
                    placeholder="How can we help you?"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={status.loading}
                  className="btn-secondary w-full py-4 uppercase tracking-widest font-bold disabled:opacity-50"
                >
                  {status.loading ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2 space-y-12"
            >
              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-heading font-bold text-secondary-slate mb-8">Branch Locations</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-1 gap-y-12 gap-x-4 sm:gap-y-12">
                    {/* Handwara - Head Office */}
                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-red/10 rounded-full flex items-center justify-center text-primary-red shrink-0">
                          <MapPin size={20} className="sm:w-6 sm:h-6" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-heading font-bold text-secondary-slate mb-1 underline decoration-accent-teal underline-offset-4">Handwara</h4>
                          <p className="text-gray-500 text-[10px] sm:text-sm leading-relaxed mb-3 sm:mb-4">
                            Maidan Chogal,<br className="hidden sm:block" />
                            Handwara, Kupwara
                          </p>
                          <a href="tel:+917006108083" className="flex items-center gap-2 text-primary-red font-bold text-[10px] sm:text-sm whitespace-nowrap">
                            <Phone size={12} className="sm:w-3.5 sm:h-3.5" />
                            70061 08083
                          </a>
                        </div>
                      </div>

                      {/* Sopore Branch */}
                      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent-teal/10 rounded-full flex items-center justify-center text-accent-teal shrink-0">
                          <MapPin size={20} className="sm:w-6 sm:h-6" />
                        </div>
                        <div>
                          <h4 className="text-sm sm:text-base font-heading font-bold text-secondary-slate mb-1 underline decoration-primary-red underline-offset-4">Sopore</h4>
                          <p className="text-gray-500 text-[10px] sm:text-sm leading-relaxed mb-1">
                            Bypass Road,<br className="hidden sm:block" />
                            Sopore, Baramulla
                          </p>
                          <p className="text-gray-400 text-[8px] sm:text-xs font-bold mb-3 sm:mb-4">Zahoor Ahmad Ganie</p>
                          <a href="tel:+917006108083" className="flex items-center gap-2 text-accent-teal font-bold text-[10px] sm:text-sm whitespace-nowrap">
                            <Phone size={12} className="sm:w-3.5 sm:h-3.5" />
                            70061 08083
                          </a>
                        </div>
                      </div>

                    {/* Bandipora Branch */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 opacity-60">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 shrink-0">
                        <MapPin size={20} className="sm:w-6 sm:h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm sm:text-base font-heading font-bold text-secondary-slate mb-1">Bandipora</h4>
                        <p className="text-gray-500 text-[10px] sm:text-sm leading-relaxed">
                          Details shared soon.
                        </p>
                      </div>
                    </div>

                {/* Global Contact Bar */}
                <div className="flex flex-col gap-6 pt-6 border-t border-gray-50">
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary-red/10 rounded-full flex items-center justify-center text-primary-red shrink-0 hidden sm:flex">
                      <Mail size={20} className="sm:w-6 sm:h-6" />
                    </div>
                    <div className="grid grid-cols-3 md:grid-cols-3 gap-2 sm:gap-4 flex-grow">
                      <a href="mailto:goldenwheelskmr@gmail.com" className="p-2 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors flex flex-col items-center justify-center text-center">
                        <Mail size={16} className="text-primary-red mb-1 sm:hidden" />
                        <p className="text-secondary-slate font-bold mb-0.5 text-[8px] sm:text-sm">Email</p>
                        <p className="text-gray-500 text-[6px] sm:text-xs truncate max-w-full">kmr@gmail</p>
                      </a>
                      <a href="tel:+917006108083" className="p-2 sm:p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors flex flex-col items-center justify-center text-center">
                        <Phone size={16} className="text-primary-red mb-1 sm:hidden" />
                        <p className="text-secondary-slate font-bold mb-0.5 text-[8px] sm:text-sm">Call</p>
                        <p className="text-gray-500 text-[6px] sm:text-xs">+91 70061</p>
                      </a>
                      <a 
                        href="https://wa.me/917006108083"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 sm:p-4 bg-[#25D366]/10 rounded-xl hover:bg-[#25D366]/20 transition-colors flex flex-col items-center justify-center text-center border border-[#25D366]/20"
                      >
                        <svg 
                          viewBox="0 0 24 24" 
                          width="16" 
                          height="16" 
                          fill="#25D366" 
                          className="mb-1 sm:hidden"
                        >
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                        </svg>
                        <p className="text-[#25D366] font-bold mb-0.5 text-[8px] sm:text-sm">WhatsApp</p>
                        <p className="text-gray-500 text-[6px] sm:text-xs whitespace-nowrap">Chat Now</p>
                      </a>
                    </div>
                  </div>
                </div>
                    </div>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="w-full h-64 bg-gray-100 rounded-xl overflow-hidden relative border border-gray-100 group">
                  <img 
                    src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1000&auto=format&fit=crop" 
                    className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-[2s]"
                    alt="Map Location"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=The+Golden+Wheels+Handwara"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white px-8 py-4 rounded-full shadow-lg flex items-center gap-3 hover:bg-primary-red hover:text-white transition-all transform hover:scale-110 duration-300"
                    >
                      <MapPin size={20} className="text-primary-red group-hover:text-white" />
                      <span className="font-bold text-secondary-slate group-hover:text-white transition-colors">Find us on Google Maps</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-slate mb-4">Frequently Asked Questions</h2>
            <div className="w-20 h-1 bg-primary-red mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                q: "What brands of tractors do you deal in?",
                a: "We are authorized dealers for Escorts Kubota, which includes world-renowned brands like Powertrac, Farmtrac, and Digitrac, known for their performance and fuel efficiency."
              },
              {
                q: "Do you provide after-sales service and spare parts?",
                a: "Yes, we have a dedicated service center and provide genuine spare parts for all Escorts Kubota models to ensure your machinery stays in top condition."
              },
              {
                q: "Do you offer financing options for tractor purchases?",
                a: "We collaborate with leading banks and financial institutions to provide flexible and attractive EMI options tailored to the needs of our farmers."
              },
              {
                q: "Where are your branches located in Kashmir?",
                a: "Our head office is in Handwara (Maidan Chogal), and we have a major branch in Sopore (Naseem Bagh Bypass). A new branch in Bandipora is coming soon."
              },
              {
                q: "Can I book a demo for a specific tractor model?",
                a: "Absolutely! You can visit any of our branches or contact us via phone to schedule a live demonstration of the tractor in your field."
              },
              {
                q: "What is the warranty period for new tractors?",
                a: "Most Escorts Kubota tractors come with a comprehensive warranty of up to 5 years or 5000 hours (whichever is earlier), subject to terms and conditions."
              }
            ].map((faq, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all"
              >
                <h4 className="font-heading font-bold text-secondary-slate mb-4 flex gap-3 text-sm md:text-base">
                  <span className="text-primary-red">Q.</span>
                  {faq.q}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed flex gap-3">
                  <span className="text-accent-teal font-bold text-lg">A.</span>
                  {faq.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
