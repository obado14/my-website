import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, Maximize2, Calendar, Filter } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryProps {
  gallery: GalleryItem[];
  onSelectImage: (item: GalleryItem) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ gallery, onSelectImage }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Workspace', 'Hackathons', 'Speaking & Tech', 'Creative & Design', 'Lifestyle'];

  const filteredItems =
    selectedCategory === 'All'
      ? gallery
      : gallery.filter((item) => item.category === selectedCategory);

  return (
    <section id="gallery" className="py-24 relative overflow-hidden bg-white dark:bg-black">
      {/* Glow Center */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-purple-500/30 text-purple-600 dark:text-purple-300 text-xs font-mono font-bold">
            <ImageIcon className="w-3.5 h-3.5 text-purple-500" />
            <span>VISUAL CHRONICLES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900 dark:text-white tracking-tight">
            Personal <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base">
            Behind the scenes: desk setups, hackathons, speaking events, and creative moments.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                  : 'glass-button text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-black/10 dark:hover:border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Responsive Masonry / Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              onClick={() => onSelectImage(item)}
              className="glass-card rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 group cursor-pointer hover:border-purple-500/40 relative flex flex-col justify-between"
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-[11px] font-mono font-bold text-purple-300">
                  {item.category}
                </div>

                {/* Hover Zoom Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/50 backdrop-blur-xs">
                  <div className="p-3 rounded-full bg-purple-600 text-white shadow-xl shadow-purple-500/40">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Caption Card */}
              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-600 dark:text-gray-400">
                  <span className="text-purple-600 dark:text-purple-300 font-bold">{item.category}</span>
                  <div className="flex items-center gap-1 font-bold">
                    <Calendar className="w-3 h-3" />
                    <span>{item.date}</span>
                  </div>
                </div>

                <h3 className="text-base font-black uppercase text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                  {item.title}
                </h3>

                <p className="text-slate-700 dark:text-gray-300 text-xs leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
