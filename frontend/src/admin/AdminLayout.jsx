import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import LayoutDashboard from 'lucide-react/icons/layout-dashboard';
import Package from 'lucide-react/icons/package';
import FolderTree from 'lucide-react/icons/folder-tree';
import MessageSquare from 'lucide-react/icons/message-square';
import ImageIcon from 'lucide-react/icons/image';
import LogOut from 'lucide-react/icons/log-out';
import Menu from 'lucide-react/icons/menu';
import X from 'lucide-react/icons/x';
import Bell from 'lucide-react/icons/bell';
import User from 'lucide-react/icons/user';
import Settings from 'lucide-react/icons/settings';
import Calendar from 'lucide-react/icons/calendar';
import Users from 'lucide-react/icons/users';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Default closed on mobile
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Handle window resize to auto-close/open sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };
    handleResize(); // Set initial state
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/admin' },
    { name: 'Products', icon: <Package size={20} />, path: '/admin/products' },
    { name: 'Categories', icon: <FolderTree size={20} />, path: '/admin/categories' },
    { name: 'Inquiries', icon: <MessageSquare size={20} />, path: '/admin/inquiries' },
    { name: 'Events', icon: <Calendar size={20} />, path: '/admin/events' },
    { name: 'Gallery', icon: <ImageIcon size={20} />, path: '/admin/gallery' },
    { name: 'Team', icon: <Users size={20} />, path: '/admin/team' },
  ];

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/inquiries');
      const unread = (res.data.data || []).filter(inv => inv.status === 'New');
      setNotifications(unread);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/admin/login');
    } else {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 30000);
      return () => clearInterval(interval);
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden relative">
      {/* Mobile Sidebar Backdrop */}
      <AnimatePresence>
        {isSidebarOpen && window.innerWidth < 1024 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-secondary-black/60 backdrop-blur-sm z-[55] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside 
        className={`bg-secondary-slate text-white transition-all duration-300 z-[60] fixed h-full lg:sticky lg:top-0 ${
          isSidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full lg:translate-x-0 lg:w-20'
        }`}
      >
        <div className="p-6 flex items-center justify-between">
          {(isSidebarOpen || window.innerWidth < 1024) ? (
            <Link to="/admin" className="flex flex-col">
              <span className="text-xl font-heading font-bold leading-none">GOLDEN</span>
              <span className="text-xs font-bold text-accent-teal uppercase tracking-widest">Wheels Admin</span>
            </Link>
          ) : (
            <div className="w-8 h-8 bg-accent-teal rounded flex items-center justify-center font-bold mx-auto text-white">G</div>
          )}
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg">
            <X size={20} />
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2 overflow-y-auto max-h-[calc(100vh-200px)]">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => window.innerWidth < 1024 && setIsSidebarOpen(false)}
              className={`flex items-center gap-4 p-3 rounded-lg transition-all ${
                location.pathname === item.path 
                  ? 'bg-primary-red text-white shadow-lg' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className={`shrink-0 ${!isSidebarOpen && window.innerWidth >= 1024 ? 'mx-auto' : ''}`}>{item.icon}</span>
              {(isSidebarOpen || window.innerWidth < 1024) && <span className="font-semibold text-sm truncate">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 w-full px-4">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-4 p-3 rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-500 w-full transition-all"
          >
            <LogOut size={20} className={`${!isSidebarOpen && window.innerWidth >= 1024 ? 'mx-auto' : ''}`} />
            {(isSidebarOpen || window.innerWidth < 1024) && <span className="font-semibold text-sm">Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0 h-full relative">
        {/* Header */}
        <header className="bg-white h-16 md:h-20 px-4 md:px-8 flex items-center justify-between shadow-sm z-40 sticky top-0">
          <div className="flex items-center gap-3 md:gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)} 
              className={`text-gray-400 hover:text-secondary-slate p-2 hover:bg-gray-50 rounded-lg lg:hidden`}
            >
              <Menu size={24} />
            </button>
            <h2 className="text-base md:text-xl font-heading font-bold text-secondary-slate truncate max-w-[150px] md:max-w-none">
              {menuItems.find(item => item.path === location.pathname)?.name || 'Admin Panel'}
            </h2>
          </div>

          <div className="flex items-center gap-2 md:gap-6">
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className={`relative p-2 rounded-full transition-all ${showNotifications ? 'bg-gray-100 text-secondary-slate' : 'text-gray-400 hover:bg-gray-50 hover:text-secondary-slate'}`}
              >
                <Bell size={20} />
                {notifications.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-primary-red text-white text-[8px] font-black flex items-center justify-center rounded-full animate-pulse border-2 border-white">
                    {notifications.length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {showNotifications && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 mt-4 w-[280px] sm:w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                    >
                      <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                        <h3 className="font-heading font-bold text-secondary-slate text-sm">Notifications</h3>
                        <span className="bg-primary-red/10 text-primary-red text-[10px] font-black px-2 py-0.5 rounded uppercase">
                          {notifications.length} New
                        </span>
                      </div>
                      <div className="max-h-[300px] sm:max-h-[400px] overflow-y-auto">
                        {notifications.length > 0 ? (
                          notifications.map(note => (
                            <Link 
                              key={note._id}
                              to="/admin/inquiries"
                              onClick={() => setShowNotifications(false)}
                              className="block p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors"
                            >
                              <div className="flex items-start gap-3">
                                <div className="w-8 h-8 bg-accent-teal/10 rounded-full flex items-center justify-center text-accent-teal shrink-0">
                                  <MessageSquare size={14} />
                                </div>
                                <div className="flex-grow min-w-0">
                                  <p className="text-xs font-bold text-secondary-slate mb-0.5 truncate">{note.name}</p>
                                  <p className="text-[10px] text-gray-500 line-clamp-1 mb-1">{note.subject}</p>
                                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Just Now</p>
                                </div>
                              </div>
                            </Link>
                          ))
                        ) : (
                          <div className="p-8 text-center">
                            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-300">
                              <Bell size={24} />
                            </div>
                            <p className="text-xs text-gray-400 font-medium">No new notifications</p>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
            
            <div className="relative group">
              <div 
                className="flex items-center gap-3 md:pl-6 md:border-l border-gray-100 cursor-pointer group"
                onClick={() => setShowNotifications(false)}
              >
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-secondary-slate leading-none mb-1 truncate max-w-[100px]">Admin User</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest truncate">Main Office</p>
                </div>
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-accent-teal group-hover:text-white transition-all overflow-hidden border-2 border-transparent group-hover:border-accent-teal/20">
                  <User size={18} />
                </div>
              </div>

              {/* Profile Dropdown */}
              <div className="absolute right-0 mt-4 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="px-4 py-2 border-b border-gray-50 mb-1 sm:hidden">
                  <p className="text-xs font-bold text-secondary-slate truncate">Admin User</p>
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest truncate">Main Office</p>
                </div>
                <button className="w-full text-left px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-50 hover:text-secondary-slate flex items-center gap-2 transition-colors">
                  <Settings size={14} />
                  Settings
                </button>
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 flex items-center gap-2 transition-colors"
                >
                  <LogOut size={14} />
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content Container */}
        <main className="flex-grow overflow-y-auto p-4 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
