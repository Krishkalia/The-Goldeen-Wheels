import React from 'react';
import Users from 'lucide-react/icons/users';
import Package from 'lucide-react/icons/package';
import MessageSquare from 'lucide-react/icons/message-square';
import TrendingUp from 'lucide-react/icons/trending-up';
import ArrowUpRight from 'lucide-react/icons/arrow-up-right';
import ArrowDownRight from 'lucide-react/icons/arrow-down-right';
import Clock from 'lucide-react/icons/clock';
import ImageIcon from 'lucide-react/icons/image';
import { motion } from 'framer-motion';
import api from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Link } from 'react-router-dom';



const Dashboard = () => {
  const [data, setData] = React.useState({
    stats: [],
    recentInquiries: [],
    loading: true
  });

  React.useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [productsRes, inquiriesRes, galleryRes, categoriesRes] = await Promise.all([
          api.get('/products?limit=1'),
          api.get('/inquiries?limit=1'),
          api.get('/gallery?limit=1'),
          api.get('/categories?limit=1')
        ]);

        const dashboardStats = [
          { label: 'Total Products', value: productsRes.data.total || productsRes.data.count || 0, icon: <Package />, change: '+', positive: true },
          { label: 'New Inquiries', value: inquiriesRes.data.total || inquiriesRes.data.count || 0, icon: <MessageSquare />, change: '+', positive: true },
          { label: 'Gallery Items', value: galleryRes.data.total || galleryRes.data.count || 0, icon: <ImageIcon />, change: '+', positive: true },
          { label: 'Categories', value: categoriesRes.data.total || categoriesRes.data.count || 0, icon: <TrendingUp />, change: '+', positive: true },
        ];

        setData({
          stats: dashboardStats,
          recentInquiries: inquiriesRes.data.data.slice(0, 5),
          loading: false
        });
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setData(prev => ({ ...prev, loading: false }));
      }
    };

    fetchDashboardData();
  }, []);

  if (data.loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6 md:space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {data.stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-5 md:p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2.5 md:p-3 bg-gray-50 text-secondary-slate rounded-lg">
                {React.cloneElement(stat.icon, { size: 18 })}
              </div>
              <div className={`flex items-center gap-1 text-[10px] md:text-xs font-bold ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
                {stat.change}
                {stat.positive ? <ArrowUpRight size={12} className="md:w-[14px] md:h-[14px]" /> : <ArrowDownRight size={12} className="md:w-[14px] md:h-[14px]" />}
              </div>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-heading font-bold text-secondary-slate mb-1">{stat.value}</h3>
              <p className="text-gray-400 text-[10px] md:text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Recent Inquiries */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 md:p-6 border-b border-gray-50 flex justify-between items-center">
            <h3 className="text-base md:text-lg font-heading font-bold text-secondary-slate">Recent Inquiries</h3>
            <Link to="/admin/inquiries" className="text-[10px] md:text-xs font-bold text-primary-red uppercase tracking-widest hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {data.recentInquiries.length > 0 ? data.recentInquiries.map((inquiry, i) => (
              <div key={inquiry._id} className="p-4 md:p-6 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group">
                <div className="flex items-center gap-3 md:gap-4 min-w-0">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-primary-red/10 text-primary-red rounded-full flex items-center justify-center font-bold text-xs md:text-base shrink-0">
                    {inquiry.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs md:text-sm font-bold text-secondary-slate truncate">{inquiry.name}</h4>
                    <p className="text-[10px] md:text-xs text-gray-400 truncate">{inquiry.subject}</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[10px] md:text-xs font-bold text-secondary-slate">
                    {new Date(inquiry.createdAt).toLocaleDateString()}
                  </p>
                  <span className="text-[8px] md:text-[10px] bg-accent-teal/10 text-accent-teal font-bold px-1.5 md:px-2 py-0.5 rounded uppercase">New</span>
                </div>
              </div>
            )) : (
              <div className="p-12 text-center text-gray-400 font-bold text-sm">No recent inquiries</div>
            )}
          </div>
        </div>

        {/* Quick Actions / Activity */}
        <div className="space-y-6 md:space-y-8">
          <div className="bg-secondary-slate text-white rounded-xl p-6 md:p-8 relative overflow-hidden shadow-lg">
            <div className="relative z-10">
              <h3 className="text-lg md:text-xl font-heading font-bold mb-2">Quick Actions</h3>
              <p className="text-white/60 text-xs md:text-sm mb-6">Manage your store efficiently with these shortcuts.</p>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/admin/products" className="bg-white/10 hover:bg-white/20 p-4 rounded-lg flex flex-col items-center gap-2 transition-all active:scale-95">
                  <Package size={20} className="text-accent-teal" />
                  <span className="text-[10px] font-bold uppercase tracking-tight">Add Product</span>
                </Link>
                <Link to="/admin/gallery" className="bg-white/10 hover:bg-white/20 p-4 rounded-lg flex flex-col items-center gap-2 transition-all active:scale-95">
                  <ImageIcon size={20} className="text-primary-red" />
                  <span className="text-[10px] font-bold uppercase tracking-tight">Add Gallery</span>
                </Link>
              </div>
            </div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-6">
            <h3 className="text-base md:text-lg font-heading font-bold text-secondary-slate mb-6 flex items-center gap-2">
              <Clock size={18} className="text-gray-400" />
              Store Summary
            </h3>
            <div className="space-y-5 md:space-y-6">
              {[
                { text: `Managing ${data.stats[0]?.value || 0} products`, icon: <Package size={14} /> },
                { text: `${data.stats[1]?.value || 0} inquiries received`, icon: <MessageSquare size={14} /> },
                { text: `Gallery with ${data.stats[2]?.value || 0} items`, icon: <ImageIcon size={14} /> },
              ].map((act, i) => (
                <div key={i} className="flex gap-3 md:gap-4">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-accent-teal shrink-0">
                    {act.icon}
                  </div>
                  <div>
                    <p className="text-xs md:text-sm text-secondary-slate leading-tight mb-1">{act.text}</p>
                    <p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest">Active Store</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
