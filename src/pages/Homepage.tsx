import React from 'react';
import { ARTICLES } from '../data';
import { NewsCard } from '../components/NewsCard';
import { motion } from 'framer-motion';
import { TrendingUp, Sparkles, Trophy, Zap, ArrowUpRight, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Homepage: React.FC = () => {
  const featuredArticle = ARTICLES.find(a => a.featured) || ARTICLES[0];
  const latestArticles = ARTICLES.filter(a => a.id !== featuredArticle.id).slice(0, 5);
  const trendingArticles = ARTICLES.slice(2, 6);

  return (
    <div className="space-y-12 pb-20">
      {/* Breaking News Banner */}
      <div className="bg-secondary text-white py-2 overflow-hidden whitespace-nowrap">
        <div className="max-w-7xl mx-auto px-4 flex items-center">
          <span className="bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded mr-4 uppercase animate-pulse">Breaking</span>
          <div className="flex animate-marquee space-x-12">
            <span className="text-xs font-bold uppercase tracking-wider">MPL Malaysia Season 14: Full Schedule Revealed • Blackpink Adds Second KL Show • Platinum Casino Launches Exclusive Slot Collection • Genting Q4 Earnings Show Strong Recovery</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <NewsCard {...featuredArticle} featured />
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="text-primary" size={20} />
              <h2 className="text-xl font-display font-bold uppercase tracking-tight">Trending Now</h2>
            </div>
            <div className="space-y-6">
              {trendingArticles.map((article, idx) => (
                <Link key={article.id} to={`/article/${article.id}`} className="flex gap-4 group">
                  <span className="text-3xl font-display font-black text-black/10 group-hover:text-primary/20 transition-colors">0{idx + 1}</span>
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1 block">{article.category}</span>
                    <h4 className="font-display font-bold text-sm leading-tight group-hover:text-primary transition-colors">{article.title}</h4>
                  </div>
                </Link>
              ))}
            </div>
            
            {/* Sponsored Sidebar Mini */}
            <div className="mt-8 p-6 bg-accent/10 rounded-xl border border-accent/20">
              <span className="text-[9px] font-black text-accent uppercase tracking-[0.2em] mb-2 block">Partner Highlight</span>
              <h4 className="font-display font-bold text-lg mb-3">Platinum Casino VIP Experience</h4>
              <p className="text-xs text-ink/70 mb-4">Unlock exclusive rewards and personalized service with Malaysia's premier crypto gaming platform.</p>
              <Link to="/article/platinum-casino-review" className="text-xs font-bold text-accent flex items-center gap-1 hover:gap-2 transition-all">
                LEARN MORE <Sparkles size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8 border-b border-black/5 pb-4">
          <div className="flex items-center gap-2">
            <Zap className="text-primary" size={24} />
            <h2 className="text-2xl font-display font-bold uppercase tracking-tight">Latest Stories</h2>
          </div>
          <Link to="/category/Entertainment" className="text-xs font-bold text-ink/50 hover:text-primary transition-colors uppercase tracking-widest">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestArticles.map(article => (
            <NewsCard key={article.id} {...article} />
          ))}
        </div>
      </section>

      {/* Category Spotlight: Casino & Gaming */}
      <section className="bg-ink py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3">
              <Trophy className="text-accent" size={32} />
              <div>
                <h2 className="text-3xl font-display font-bold uppercase tracking-tight">Casino & Gaming</h2>
                <p className="text-white/50 text-sm">Expert reviews, strategies, and industry news.</p>
              </div>
            </div>
            <Link to="/category/Casino" className="bg-accent text-ink px-6 py-2 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white transition-colors">Explore Section</Link>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="relative rounded-2xl overflow-hidden aspect-video group">
              <img 
                src="https://picsum.photos/seed/casino_hero/1200/800" 
                alt="Casino Spotlight" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent p-8 flex flex-col justify-end">
                <span className="bg-accent text-ink text-[10px] font-black px-2 py-1 rounded mb-4 w-fit uppercase tracking-widest">Featured Review</span>
                <h3 className="text-3xl font-display font-bold mb-4">Platinum Casino: Malaysia's Premier Crypto Gaming Destination</h3>
                <p className="text-white/70 text-sm mb-6 max-w-lg">A comprehensive look at why Platinum Casino is leading the digital revolution in Malaysia's gaming scene.</p>
                <Link to="/article/platinum-casino-review" className="flex items-center gap-2 font-bold text-sm text-accent hover:text-white transition-colors">
                  READ FULL REVIEW <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
            
            <div className="space-y-8">
              {ARTICLES.filter(a => a.category === 'Casino' || a.category === 'Gaming').slice(1, 4).map(article => (
                <Link key={article.id} to={`/article/${article.id}`} className="flex gap-6 group">
                  <div className="w-32 h-24 flex-shrink-0 rounded-lg overflow-hidden">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1 block">{article.category}</span>
                    <h4 className="font-display font-bold text-lg leading-tight group-hover:text-accent transition-colors">{article.title}</h4>
                    <p className="text-white/40 text-xs mt-2 line-clamp-2">{article.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-black/5 text-center space-y-6">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail size={32} />
          </div>
          <h2 className="text-3xl font-display font-bold">Stay in the Play</h2>
          <p className="text-ink/60 max-w-md mx-auto">Get the best of Malaysian entertainment, lifestyle, and gaming news delivered straight to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-bg border border-black/10 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-colors"
            />
            <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              Subscribe
            </button>
          </div>
          <p className="text-[10px] text-ink/40 uppercase tracking-widest">No spam. Just the good stuff. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>
  );
};
