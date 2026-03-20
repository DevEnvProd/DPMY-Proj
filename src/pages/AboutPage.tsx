import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Award, Users, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="pb-20">
      <header className="bg-primary text-white py-24 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-5xl md:text-7xl font-display font-black mb-6 tracking-tighter">OUR STORY</h1>
            <p className="text-white/80 text-xl font-medium uppercase tracking-[0.2em]">DAILY PLAY MY</p>
          </motion.div>
        </div>
      </header>

      <section className="max-w-4xl mx-auto px-4 -mt-12">
        <div className="bg-white rounded-3xl p-8 md:p-16 shadow-2xl border border-black/5 space-y-12">
          <div className="space-y-6">
            <h2 className="text-3xl font-display font-bold text-ink">Malaysia's Premier News Platform</h2>
            <p className="text-ink/70 text-lg leading-relaxed font-serif">
              Founded in 2023, DAILY PLAY MY was born out of a desire to create a modern, trustworthy, and uniquely Malaysian news platform. We bridge the gap between traditional journalism and digital lifestyle content, serving as the go-to destination for entertainment, gaming, and leisure news.
            </p>
            <p className="text-ink/70 text-lg leading-relaxed font-serif">
              Our team of dedicated journalists and industry experts work around the clock to bring you the latest updates from the streets of KL to the peaks of Genting, and everywhere in between.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                <Award size={24} />
              </div>
              <h4 className="font-bold uppercase tracking-widest text-xs">Quality</h4>
              <p className="text-xs text-ink/50">Rigorous editorial standards for every story.</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-secondary/10 text-secondary rounded-full flex items-center justify-center mx-auto">
                <Users size={24} />
              </div>
              <h4 className="font-bold uppercase tracking-widest text-xs">Community</h4>
              <p className="text-xs text-ink/50">Built by Malaysians, for Malaysians.</p>
            </div>
            <div className="text-center space-y-3">
              <div className="w-12 h-12 bg-accent/10 text-accent rounded-full flex items-center justify-center mx-auto">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-bold uppercase tracking-widest text-xs">Trust</h4>
              <p className="text-xs text-ink/50">Transparent partnerships and honest reviews.</p>
            </div>
          </div>

          <div className="pt-12 border-t border-black/5">
            <h3 className="text-2xl font-display font-bold mb-8">Contact Us</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-bg rounded-xl flex items-center justify-center text-ink/40">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">Editorial</p>
                    <p className="font-bold">editor@dailyplay.my</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-bg rounded-xl flex items-center justify-center text-ink/40">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">Advertising</p>
                    <p className="font-bold">+60 3-2288 1234</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-bg rounded-xl flex items-center justify-center text-ink/40">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-ink/40">Office</p>
                    <p className="font-bold">Bangsar South, Kuala Lumpur</p>
                  </div>
                </div>
              </div>
              <form className="space-y-4">
                <input type="text" placeholder="Name" className="w-full bg-bg border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                <input type="email" placeholder="Email" className="w-full bg-bg border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary" />
                <textarea placeholder="Message" rows={4} className="w-full bg-bg border border-black/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary"></textarea>
                <button className="w-full bg-ink text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-primary transition-all">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
