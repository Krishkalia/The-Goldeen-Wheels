import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lock from 'lucide-react/icons/lock';
import User from 'lucide-react/icons/user';
import Eye from 'lucide-react/icons/eye';
import EyeOff from 'lucide-react/icons/eye-off';
import ArrowRight from 'lucide-react/icons/arrow-right';
import ShieldCheck from 'lucide-react/icons/shield-check';
import api from '../../services/api';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/auth/login', formData);
      localStorage.setItem('token', res.data.token);
      navigate('/admin');
    } catch (err) {
      console.error("Login failed:", err);
      setError(err.response?.data?.error || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-[1000px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side - Visual (Header on mobile, side panel on desktop) */}
        <div className="md:w-1/2 bg-secondary-slate relative p-8 md:p-12 lg:p-16 flex flex-col justify-between overflow-hidden shrink-0">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-6 h-full">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="border-r border-white h-full"></div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="w-12 h-1 bg-accent-teal mb-6 md:mb-8"></div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-white mb-4 md:mb-6 leading-tight">
              Administrative <br className="hidden md:block" /> Control Panel
            </h1>
            <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-sm">
              Secure portal for managing inventory, tracking inquiries, and updating digital assets for The Golden Wheels.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-4 mt-8 md:mt-0">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-teal shrink-0">
              <ShieldCheck size={24} />
            </div>
            <span className="text-white/40 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">Authorized Personnel Only</span>
          </div>

          {/* Decorative Shape */}
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-red/20 rounded-full blur-3xl" />
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-8 md:p-12 lg:p-20 flex flex-col justify-center bg-white">
          <div className="mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-secondary-slate mb-2">Sign In</h2>
            <p className="text-gray-400 text-sm md:text-base font-semibold">Please enter your credentials to continue.</p>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-red-50 text-red-500 rounded-xl text-[10px] md:text-xs font-bold border border-red-100"
              >
                {error}
              </motion.div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Username</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-3.5 md:py-4 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none transition-all font-semibold text-secondary-slate text-sm" 
                  placeholder="admin_id"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <Lock size={18} />
                </div>
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-100 pl-12 pr-12 py-3.5 md:py-4 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none transition-all font-semibold text-secondary-slate text-sm" 
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-secondary-slate active:scale-95 transition-transform"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-1">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="w-4 h-4 accent-primary-red" />
                <label htmlFor="remember" className="text-[10px] md:text-xs font-bold text-gray-400 cursor-pointer">Remember me</label>
              </div>
              <button type="button" className="text-[10px] md:text-xs font-bold text-primary-red hover:underline">Forgot password?</button>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-secondary-slate hover:bg-secondary-black text-white py-3.5 md:py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-gray-200 transition-all active:scale-[0.98] disabled:opacity-50 text-xs md:text-sm"
            >
              {loading ? 'Authenticating...' : 'Login to Dashboard'}
              {!loading && <ArrowRight size={18} className="md:w-5 md:h-5" />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
