import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Entertainment', href: '/category/Entertainment' },
  { label: 'Lifestyle', href: '/category/Lifestyle' },
  { label: 'Gaming', href: '/category/Gaming' },
  { label: 'Casino', href: '/category/Casino' },
  { label: 'Business', href: '/category/Business' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-md py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-display font-black tracking-tighter text-primary leading-none">DAILY PLAY MY</span>
              <span className="text-[9px] font-bold text-secondary uppercase tracking-[0.2em] mt-0.5">Berita hiburan. Gaya hidup.</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`text-sm font-bold uppercase tracking-wider transition-colors hover:text-primary ${location.pathname === item.href ? 'text-primary' : 'text-ink/80'}`}
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center space-x-4 border-l border-black/10 pl-6">
              <button className="text-ink/60 hover:text-primary transition-colors">
                <Search size={20} />
              </button>
              <button className="text-ink/60 hover:text-primary transition-colors relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-4">
            <button className="text-ink/60">
              <Search size={20} />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-ink hover:text-primary transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-black/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`block px-3 py-4 text-base font-bold uppercase tracking-wider border-b border-black/5 ${location.pathname === item.href ? 'text-primary' : 'text-ink/80'}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
