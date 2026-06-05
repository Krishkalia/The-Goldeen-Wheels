import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import Target from 'lucide-react/icons/target';
import Eye from 'lucide-react/icons/eye';
import Award from 'lucide-react/icons/award';
import Users from 'lucide-react/icons/users';
import CheckCircle from 'lucide-react/icons/circle-check-big';
import api from '../services/api';

const About = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await api.get('/team');
        setTeam(res.data.data || []);
      } catch (err) {
        console.error("Error fetching team:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeam();
  }, []);

  // Memoize team filtering to avoid recalculating on every render
  const { founders, staff } = useMemo(() => {
    return {
      founders: team.filter(member => member.type === 'Founder'),
      staff: team.filter(member => member.type === 'Staff')
    };
  }, [team]);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-secondary-slate overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/photos/reduced.jpg" 
            className="w-full h-full object-cover"
            alt="Background"
            decoding="async"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-secondary-slate via-secondary-slate to-transparent"></div>
        </div>
        <div className="container-custom relative z-10 text-center">
          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-3xl md:text-6xl font-heading font-bold text-white mb-6 uppercase tracking-tight"
          >
            THE GOLDEN WHEELS STORY
          </motion.h1>
          <div className="w-16 md:w-24 h-1 bg-accent-teal mx-auto"></div>
        </div>
      </section>

      {/* Main Story */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative flex flex-col pb-8">
                <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-xl bg-gray-100 w-[85%] relative z-0">
                  <img 
                    src="/photos/team.jpg" 
                    className="w-full h-full object-cover object-center"
                    alt="Our Team"
                    decoding="async"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[4/3] rounded-xl overflow-hidden shadow-2xl bg-gray-100 w-[85%] ml-auto -mt-24 border-8 border-white relative z-10">
                  <img 
                    src="/photos/team2.jpg" 
                    className="w-full h-full object-cover object-center"
                    alt="Our Team 2"
                    decoding="async"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 md:-bottom-8 md:-left-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden sm:block z-20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-red rounded-full flex items-center justify-center text-white">
                    <Award size={24} />
                  </div>
                  <div>
                    <h4 className="font-heading font-bold text-secondary-slate">15 Years</h4>
                    <p className="text-gray-400 text-xs uppercase tracking-widest font-bold">Of Excellence</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center gap-3">
                <div className="w-1 h-8 bg-primary-red"></div>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-secondary-slate">Driving Trust, Power & Progress.</h2>
              </div>
              
              <p className="text-gray-500 leading-relaxed">
                The Golden Wheels was established in 2010 with a vision to provide quality agricultural machinery and trusted service to the farmers of North Kashmir. Over the years, the dealership has earned the trust of thousands of customers through honesty, commitment, after-sales support, and customer satisfaction.
              </p>
              
              <p className="text-gray-500 leading-relaxed">
                Today, The Golden Wheels is proudly serving farmers through multiple branches with a dedicated sales, service, finance, and spare parts team. Our comprehensive support ecosystem is designed to maximize uptime and ensure your equipment performs flawlessly in the toughest conditions.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                  <h4 className="font-heading font-bold text-secondary-slate mb-2">Our Mission</h4>
                  <p className="text-gray-400 text-sm">To empower farmers with reliable tractors, quality service, and modern agricultural solutions while building long-term trust and relationships.</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                  <h4 className="font-heading font-bold text-secondary-slate mb-2">Our Vision</h4>
                  <p className="text-gray-400 text-sm">To become the most trusted and leading agricultural machinery dealership in Jammu & Kashmir.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section bg-surface/30">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-accent-teal/10 rounded-full flex items-center justify-center text-accent-teal mb-6 group-hover:bg-accent-teal group-hover:text-white transition-colors">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-xl font-heading font-bold text-secondary-slate mb-4">Quality First</h3>
              <p className="text-gray-400 text-sm">We only deal in genuine parts and premium machinery that meet global quality standards.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-primary-red/10 rounded-full flex items-center justify-center text-primary-red mb-6 group-hover:bg-primary-red group-hover:text-white transition-colors">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-heading font-bold text-secondary-slate mb-4">Customer Centric</h3>
              <p className="text-gray-400 text-sm">Our relationship starts after the sale. We are dedicated to your long-term success on the field.</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-all duration-300">
              <div className="w-16 h-16 bg-secondary-slate/10 rounded-full flex items-center justify-center text-secondary-slate mb-6 group-hover:bg-secondary-slate group-hover:text-white transition-colors">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-heading font-bold text-secondary-slate mb-4">Technical Expertise</h3>
              <p className="text-gray-400 text-sm">Our certified technicians bring years of experience to ensure your machines stay in peak condition.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section bg-white overflow-hidden">
        <div className="container-custom">
          <div className="text-center mb-20">
            <p className="text-accent-teal font-black uppercase tracking-[0.3em] text-[10px] mb-4">The People Behind The Wheels</p>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-secondary-slate">OUR LEADERSHIP & TEAM</h2>
            <div className="w-24 h-1 bg-primary-red mx-auto mt-6"></div>
          </div>

          <div className="space-y-16">
            {/* Founders */}
            {founders.length > 0 && (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 max-w-7xl mx-auto px-4">
                {founders.map((founder) => (
                  <motion.div
                    key={founder._id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-surface p-6 md:p-8 rounded-3xl flex flex-col sm:flex-row items-center gap-6 md:gap-8 border border-gray-100 hover:shadow-xl transition-all duration-500"
                  >
                    <div className="w-32 h-32 md:w-44 md:h-44 shrink-0 rounded-2xl overflow-hidden shadow-lg border-2 border-white bg-gray-100">
                      <img src={founder.image.url} alt={founder.name} className="w-full h-full object-cover" decoding="async" loading="lazy" />
                    </div>
                    <div className="text-center sm:text-left flex-grow">
                      <h3 className="text-lg md:text-xl font-heading font-bold text-secondary-slate mb-1 uppercase tracking-tight">{founder.name}</h3>
                      <p className="text-primary-red font-black text-[10px] uppercase tracking-widest mb-3">{founder.role}</p>
                      <p className="text-gray-500 text-xs md:text-sm leading-relaxed">{founder.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* General Team */}
            {staff.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {staff.map((member, idx) => (
                  <motion.div
                    key={member._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-6 rounded-2xl text-center border border-gray-50 shadow-sm hover:shadow-lg transition-all group"
                  >
                    <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 border-2 border-gray-100 group-hover:border-primary-red transition-colors bg-gray-100">
                      <img src={member.image.url} alt={member.name} className="w-full h-full object-cover" decoding="async" loading="lazy" />
                    </div>
                    <h4 className="font-heading font-bold text-secondary-slate text-sm uppercase tracking-tight">{member.name}</h4>
                    <p className="text-gray-400 text-[10px] uppercase font-bold tracking-widest mt-1">{member.role}</p>
                  </motion.div>
                ))}
              </div>
            )}

            {!loading && team.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-400">Team members will be added soon.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="section bg-secondary-slate text-white overflow-hidden relative">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="w-20 h-20 bg-accent-teal/20 rounded-full flex items-center justify-center mx-auto mb-8 border border-accent-teal/30">
                <Users size={40} className="text-accent-teal" />
              </div>
              <h2 className="text-2xl md:text-5xl font-heading font-bold uppercase tracking-tight">Founder’s Message</h2>
              <blockquote className="text-lg md:text-2xl font-light italic leading-relaxed text-gray-300">
                "Welcome to The Golden Wheels. Since 2010, our mission has been to support the farming community with trusted tractors, quality service, and complete customer satisfaction. We thank our customers for their continued trust and support."
              </blockquote>
              <div className="pt-6 md:pt-8">
                <p className="text-lg md:text-xl font-heading font-bold text-accent-teal uppercase tracking-widest">Mr. Tawseef Ahmad</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-2">CEO & Managing Director</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
