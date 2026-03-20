import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-ink text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-3xl font-display font-black tracking-tighter text-white leading-none">DAILY PLAY MY</span>
              <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] mt-1">Berita hiburan. Gaya hidup.</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Malaysia's premier news platform covering entertainment, lifestyle, gaming, and leisure. Trustworthy, modern, and uniquely Malaysian.
            </p>
            <div className="flex items-center space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Twitter size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-primary transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold mb-6 text-white">Categories</h4>
            <ul className="space-y-4">
              <li><Link to="/category/Entertainment" className="text-white/60 hover:text-primary transition-colors text-sm">Entertainment</Link></li>
              <li><Link to="/category/Lifestyle" className="text-white/60 hover:text-primary transition-colors text-sm">Lifestyle</Link></li>
              <li><Link to="/category/Gaming" className="text-white/60 hover:text-primary transition-colors text-sm">Gaming</Link></li>
              <li><Link to="/category/Casino" className="text-white/60 hover:text-primary transition-colors text-sm">Casino & Leisure</Link></li>
              <li><Link to="/category/Business" className="text-white/60 hover:text-primary transition-colors text-sm">Business & Finance</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold mb-6 text-white">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-white/60 hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-primary transition-colors text-sm">Editorial Policy</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-primary transition-colors text-sm">Advertise</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-primary transition-colors text-sm">Contact</Link></li>
              <li><Link to="/about" className="text-white/60 hover:text-primary transition-colors text-sm">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-display font-bold mb-6 text-white">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">Get the latest news delivered to your inbox daily.</p>
            <form className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
                <button type="submit" className="absolute right-2 top-2 p-1.5 bg-primary rounded-md hover:bg-primary/80 transition-colors">
                  <Mail size={16} />
                </button>
              </div>
              <p className="text-[10px] text-white/40">By subscribing, you agree to our Privacy Policy.</p>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-[11px] font-medium uppercase tracking-widest">
            © 2025 DAILY PLAY MY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#" className="text-white/40 hover:text-white transition-colors text-[11px] font-medium uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors text-[11px] font-medium uppercase tracking-widest">Terms of Service</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors text-[11px] font-medium uppercase tracking-widest">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
