import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ARTICLES } from '../data';
import { motion } from 'framer-motion';
import { Clock, Calendar, User, Share2, MessageSquare, ChevronLeft, ArrowRight, Sparkles } from 'lucide-react';

export const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = ARTICLES.find(a => a.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-display font-bold mb-4">Article Not Found</h2>
        <Link to="/" className="text-primary font-bold uppercase tracking-widest hover:underline">Return Home</Link>
      </div>
    );
  }

  const relatedArticles = ARTICLES.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div className="pb-20">
      {/* Article Header */}
      <header className="max-w-4xl mx-auto px-4 pt-12 pb-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-ink/50 hover:text-primary transition-colors text-xs font-bold uppercase tracking-widest mb-8"
        >
          <ChevronLeft size={16} /> Back
        </button>
        
        <div className="flex items-center gap-3 mb-6">
          <span className="bg-primary text-white text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">
            {article.category}
          </span>
          {article.sponsored && (
            <span className="text-accent text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
              <Sparkles size={12} /> Sponsored Content
            </span>
          )}
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-black leading-tight mb-8">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 border-y border-black/5 py-6 text-ink/60 text-xs font-medium uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black/5 rounded-full flex items-center justify-center">
              <User size={14} />
            </div>
            <span>By <span className="text-ink font-bold">{article.author}</span></span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={14} />
            {article.date}
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} />
            {article.readTime} Read
          </div>
          <div className="ml-auto flex items-center gap-4">
            <button className="hover:text-primary transition-colors"><Share2 size={18} /></button>
            <button className="hover:text-primary transition-colors"><MessageSquare size={18} /></button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="max-w-6xl mx-auto px-4 mb-12">
        <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[21/9]">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <article className="lg:col-span-8 lg:col-start-2">
          <div 
            className="prose prose-lg max-w-none font-serif text-ink/80 leading-relaxed
              prose-headings:font-display prose-headings:font-bold prose-headings:text-ink
              prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
              prose-p:mb-6
              prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:p-8 prose-blockquote:rounded-r-xl prose-blockquote:font-display prose-blockquote:font-bold prose-blockquote:text-2xl prose-blockquote:not-italic
              prose-strong:text-ink prose-strong:font-bold"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Social Share Bottom */}
          <div className="mt-16 pt-8 border-t border-black/5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ink/40">Share this story</span>
              <div className="flex gap-2">
                {['Facebook', 'Twitter', 'WhatsApp', 'LinkedIn'].map(platform => (
                  <button key={platform} className="px-4 py-2 bg-black/5 hover:bg-primary hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">
                    {platform}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mock Comments */}
          <section className="mt-20">
            <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-2">
              <MessageSquare className="text-primary" /> Comments (12)
            </h3>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-secondary/10 text-secondary rounded-full flex items-center justify-center font-bold">KT</div>
                  <div>
                    <h5 className="font-bold text-sm">Kevin Tan</h5>
                    <span className="text-[10px] text-ink/40 uppercase tracking-widest">2 hours ago</span>
                  </div>
                </div>
                <p className="text-sm text-ink/70">Great article! I've been waiting for more info on Platinum Casino's crypto features. Very helpful guide.</p>
              </div>
              <button className="w-full py-4 border-2 border-dashed border-black/10 rounded-2xl text-ink/40 font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-all">
                Sign in to join the conversation
              </button>
            </div>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-3 space-y-12">
          {/* Sponsored Sidebar */}
          <div className="bg-ink text-white p-8 rounded-3xl shadow-xl sticky top-28">
            <span className="text-[9px] font-black text-accent uppercase tracking-[0.2em] mb-4 block">Partner Offer</span>
            <h4 className="text-2xl font-display font-bold mb-4">Join Platinum Casino Today</h4>
            <p className="text-sm text-white/60 mb-6">Get a 100% welcome bonus up to 2 BTC when you sign up through DAILY PLAY MY.</p>
            <ul className="space-y-3 mb-8">
              {['Instant Withdrawals', '24/7 VIP Support', '500+ Live Tables'].map(item => (
                <li key={item} className="flex items-center gap-2 text-xs font-medium">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full"></div> {item}
                </li>
              ))}
            </ul>
            <button className="w-full bg-accent text-ink py-4 rounded-xl font-black uppercase tracking-widest hover:bg-white transition-all">
              CLAIM BONUS
            </button>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div>
              <h4 className="text-lg font-display font-bold mb-6 flex items-center gap-2">
                <div className="w-1 h-6 bg-primary"></div> Related Stories
              </h4>
              <div className="space-y-6">
                {relatedArticles.map(a => (
                  <Link key={a.id} to={`/article/${a.id}`} className="group block">
                    <div className="aspect-video rounded-xl overflow-hidden mb-3">
                      <img src={a.image} alt={a.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <h5 className="font-display font-bold text-sm group-hover:text-primary transition-colors leading-tight">{a.title}</h5>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
