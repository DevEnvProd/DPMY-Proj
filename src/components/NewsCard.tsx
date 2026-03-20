import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Category } from '../types';
import { Clock, Calendar, ExternalLink } from 'lucide-react';

interface NewsCardProps {
  id: string;
  image: string;
  category: Category;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  sponsored?: boolean;
  featured?: boolean;
}

const categoryColors: Record<Category, string> = {
  Entertainment: 'bg-primary',
  Lifestyle: 'bg-green-600',
  Gaming: 'bg-purple-600',
  Casino: 'bg-accent',
  Business: 'bg-secondary',
  Travel: 'bg-cyan-600'
};

export const NewsCard: React.FC<NewsCardProps> = ({
  id,
  image,
  category,
  title,
  excerpt,
  date,
  readTime,
  sponsored,
  featured
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-black/5 ${featured ? 'md:flex md:col-span-2' : ''}`}
    >
      <Link to={`/article/${id}`} className={`block relative overflow-hidden ${featured ? 'md:w-1/2' : 'aspect-video'}`}>
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {sponsored && (
          <div className="absolute top-3 left-3 bg-black/70 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest backdrop-blur-sm">
            Sponsored
          </div>
        )}
      </Link>
      
      <div className={`p-5 flex flex-col ${featured ? 'md:w-1/2 justify-center' : ''}`}>
        <div className="flex items-center gap-3 mb-3">
          <span className={`${categoryColors[category]} text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider`}>
            {category}
          </span>
          {sponsored && (
            <span className="text-accent flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
              <ExternalLink size={10} /> Partner Content
            </span>
          )}
        </div>
        
        <Link to={`/article/${id}`}>
          <h3 className={`font-display font-bold text-ink group-hover:text-primary transition-colors leading-tight mb-2 ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
            {title}
          </h3>
        </Link>
        
        <p className="text-ink/70 text-sm line-clamp-3 mb-4 font-sans leading-relaxed">
          {excerpt}
        </p>
        
        <div className="mt-auto flex items-center gap-4 text-ink/50 text-[11px] font-medium uppercase tracking-wider">
          <div className="flex items-center gap-1">
            <Calendar size={12} />
            {date}
          </div>
          <div className="flex items-center gap-1">
            <Clock size={12} />
            {readTime}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
