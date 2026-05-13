import React from 'react';
import { Link } from 'react-router-dom';
import Facebook from 'lucide-react/icons/facebook';
import Twitter from 'lucide-react/icons/twitter';
import Instagram from 'lucide-react/icons/instagram';
import Mail from 'lucide-react/icons/mail';
import Phone from 'lucide-react/icons/phone';
import MapPin from 'lucide-react/icons/map-pin';
import Send from 'lucide-react/icons/send';
import logo from '../../assets/logo.png';

const Footer = () => {
  return (
    <footer className="bg-secondary-slate text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <Link to="/" className="flex items-center gap-4 mb-6 group">
              <img src={logo} alt="TGW Logo" className="h-20 w-auto group-hover:scale-105 transition-transform" />
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-heading font-bold text-white leading-none">The Golden</span>
                <span className="text-xl md:text-2xl font-heading font-bold text-white/70 leading-none">Wheels</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Your trusted partner for premium agricultural machinery and genuine spare parts. Authorized dealer for Escorts Kubota Limited. "Driving Trust, Power & Progress."
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-teal transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-teal transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent-teal transition-colors">
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-4 text-gray-400 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Tractors & Parts</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/admin" className="hover:text-white transition-colors font-bold text-accent-teal">Admin Login</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 group">
                <MapPin size={18} className="text-primary-red shrink-0 mt-1" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  The Golden Wheels,<br/>
                  Maidan Chogal, Handwara,<br/>
                  J&K - 193221
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone size={18} className="text-primary-red shrink-0" />
                <a href="tel:+917006108083" className="text-gray-400 text-sm hover:text-white transition-colors">+91 70061 08083</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail size={18} className="text-primary-red shrink-0" />
                <a href="mailto:goldenwheelskmr@gmail.com" className="text-gray-400 text-sm hover:text-white transition-colors">goldenwheelskmr@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-heading font-bold mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to get updates on new machinery and offers.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email Address"
                className="bg-white/10 border-none px-4 py-3 text-sm flex-grow focus:ring-1 focus:ring-accent-teal outline-none text-white rounded-l-sm"
              />
              <button className="bg-accent-teal px-4 py-3 rounded-r-sm hover:bg-opacity-90 transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold text-gray-500">
          <p>© {new Date().getFullYear()} The Golden Wheels. All Rights Reserved. Authorized Dealer Escorts Kubota.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
