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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-[1000px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side - Visual */}
        <div className="md:w-1/2 bg-secondary-slate relative p-12 flex flex-col justify-between overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-6 h-full">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="border-r border-white h-full"></div>
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <div className="w-12 h-1 bg-accent-teal mb-8"></div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6 leading-tight">
              Administrative Control Panel
            </h1>
            <p className="text-white/60 leading-relaxed max-w-sm">
              Secure portal for managing inventory, tracking inquiries, and updating digital assets for The Golden Wheels.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-accent-teal">
              <ShieldCheck size={24} />
            </div>
            <span className="text-white/40 text-xs font-bold uppercase tracking-[0.2em]">Authorized Personnel Only</span>
          </div>

          {/* Decorative Shape */}
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary-red/20 rounded-full blur-3xl" />
        </div>

        {/* Right Side - Form */}
        <div className="md:w-1/2 p-12 md:p-20 flex flex-col justify-center">
          <div className="mb-12">
            <h2 className="text-3xl font-heading font-bold text-secondary-slate mb-2">Sign In</h2>
            <p className="text-gray-400 font-semibold">Please enter your credentials to continue.</p>
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-red-50 text-red-500 rounded-xl text-xs font-bold border border-red-100"
              >
                {error}
              </motion.div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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
                  className="w-full bg-gray-50 border border-gray-100 pl-12 pr-4 py-4 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none transition-all font-semibold text-secondary-slate" 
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
                  className="w-full bg-gray-50 border border-gray-100 pl-12 pr-12 py-4 rounded-lg focus:ring-1 focus:ring-accent-teal outline-none transition-all font-semibold text-secondary-slate" 
                  placeholder="••••••••"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-secondary-slate"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="w-4 h-4 accent-primary-red" />
                <label htmlFor="remember" className="text-xs font-bold text-gray-400 cursor-pointer">Remember me</label>
              </div>
              <button type="button" className="text-xs font-bold text-primary-red hover:underline">Forgot password?</button>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-secondary py-4 font-bold uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Login to Dashboard'}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
