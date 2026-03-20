import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ARTICLES } from '../data';
import { Category } from '../types';
import { NewsCard } from '../components/NewsCard';
import { motion } from 'framer-motion';

export const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const categoryArticles = ARTICLES.filter(a => a.category === category);

  const categoryDescriptions: Record<string, string> = {
    Entertainment: "The latest on Malaysian celebrities, K-pop, movies, and concert updates.",
    Lifestyle: "Your guide to food, travel, wellness, and modern living in Malaysia.",
    Gaming: "Esports, mobile gaming, PC releases, and exclusive game reviews.",
    Casino: "Malaysia's premier destination for casino reviews, strategies, and industry news.",
    Business: "Market trends, property updates, and the business of entertainment.",
    Travel: "Explore the best destinations in Malaysia and beyond."
  };

  return (
    <div className="pb-20">
      <header className="bg-ink text-white py-20 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-accent text-xs font-black uppercase tracking-[0.3em] mb-4 block">Category Archive</span>
            <h1 className="text-5xl md:text-6xl font-display font-black mb-6">{category}</h1>
            <p className="text-white/60 text-lg max-w-2xl leading-relaxed">
              {categoryDescriptions[category || ''] || "All the latest news and features from our editorial team."}
            </p>
          </motion.div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {categoryArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categoryArticles.map(article => (
              <NewsCard key={article.id} {...article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-black/5">
            <h3 className="text-2xl font-display font-bold mb-4">No articles found in this category.</h3>
            <p className="text-ink/50 mb-8">Check back soon for fresh content!</p>
            <Link to="/" className="bg-primary text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest hover:bg-primary/90 transition-all">
              Return Home
            </Link>
          </div>
        )}
      </div>

      {/* Special Section for Casino Category */}
      {category === 'Casino' && (
        <section className="max-w-7xl mx-auto px-4 mt-20">
          <div className="bg-accent/10 rounded-3xl p-8 md:p-12 border border-accent/20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-accent text-xs font-black uppercase tracking-widest mb-4 block">Responsible Gaming</span>
                <h2 className="text-3xl font-display font-bold mb-6">Play Safe. Play Smart.</h2>
                <p className="text-ink/70 mb-8 leading-relaxed">
                  At DAILY PLAY MY, we are committed to promoting responsible gaming. Digital entertainment should always be fun and safe. Learn how to set limits, recognize the signs of problem gambling, and where to find professional support in Malaysia.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/article/responsible-gaming-guide" className="bg-accent text-ink px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-ink hover:text-white transition-all">
                    READ OUR GUIDE
                  </Link>
                  <a href="#" className="border-2 border-accent text-accent px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-accent hover:text-ink transition-all">
                    GET HELP NOW
                  </a>
                </div>
              </div>
              <div className="hidden lg:block">
                <img 
                  src="https://picsum.photos/seed/responsible/800/600" 
                  alt="Responsible Gaming" 
                  className="rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
