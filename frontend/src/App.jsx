import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Events from './pages/Events';
import NotFound from './pages/NotFound';

// Admin
import AdminLayout from './admin/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import AdminProducts from './admin/pages/AdminProducts';
import AdminInquiries from './admin/pages/AdminInquiries';
import AdminEvents from './admin/pages/AdminEvents';
import AdminGallery from './admin/pages/AdminGallery';
import AdminCategories from './admin/pages/AdminCategories';
import AdminTeam from './admin/pages/AdminTeam';
import Login from './admin/pages/Login';

import { Toaster } from 'react-hot-toast';
import api from './services/api';
import ScrollToTop from './components/common/ScrollToTop';

function App() {
  // Keep-alive: Ping backend on load to wake up Render free tier
  React.useEffect(() => {
    const wakeUpBackend = async () => {
      try {
        await api.get('/health');
        console.log('Backend wake-up ping successful');
      } catch (err) {
        console.error('Backend wake-up failed:', err.message);
      }
    };
    wakeUpBackend();
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <Toaster position="top-center" reverseOrder={false} />
      <div className="flex flex-col min-h-screen overflow-x-hidden">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<><Header /><main className="flex-grow"><Home /></main><Footer /></>} />
          <Route path="/products" element={<><Header /><main className="flex-grow"><Products /></main><Footer /></>} />
          <Route path="/products/:id" element={<><Header /><main className="flex-grow"><ProductDetail /></main><Footer /></>} />
          <Route path="/about" element={<><Header /><main className="flex-grow"><About /></main><Footer /></>} />
          <Route path="/gallery" element={<><Header /><main className="flex-grow"><Gallery /></main><Footer /></>} />
          <Route path="/events" element={<><Header /><main className="flex-grow"><Events /></main><Footer /></>} />
          <Route path="/contact" element={<><Header /><main className="flex-grow"><Contact /></main><Footer /></>} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="products" element={<AdminProducts />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="inquiries" element={<AdminInquiries />} />
            <Route path="events" element={<AdminEvents />} />
            <Route path="gallery" element={<AdminGallery />} />
            <Route path="team" element={<AdminTeam />} />
          </Route>

          {/* 404 */}
          <Route path="*" element={<><Header /><main className="flex-grow"><NotFound /></main><Footer /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
