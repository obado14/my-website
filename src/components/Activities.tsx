import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Activity, Laptop, Layers, Users, Zap, Rocket, PenTool, Sparkles, Filter } from 'lucide-react';
import { ActivityCard } from '../types';

interface ActivitiesProps {
  activities: ActivityCard[];
}

export const Activities: React.FC<ActivitiesProps> = ({ activities }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(activities.map((act) => act.category)))];

  const filteredActivities =
    selectedCategory === 'All'
      ? activities
      : activities.filter((act) => act.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Laptop':
        return <Laptop className="w-6 h-6 text-indigo-400" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-purple-400" />;
      case 'Users':
        return <Users className="w-6 h-6 text-pink-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-yellow-400" />;
      case 'Rocket':
        return <Rocket className="w-6 h-6 text-cyan-400" />;
      case 'PenTool':
        return <PenTool className="w-6 h-6 text-emerald-400" />;
      default:
        return <Activity className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="activities" className="py-24 relative overflow-hidden bg-white dark:bg-black">
      {/* Glow Backdrop */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-purple-500/30 text-purple-600 dark:text-purple-300 text-xs font-mono font-bold">
            <Activity className="w-3.5 h-3.5 text-purple-500" />
            <span>WHAT I DO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900 dark:text-white tracking-tight">
            Key <span className="gradient-text">Activities & Focus</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base">
            Core technical pursuits, community engagement, and creative software practices.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-panel text-xs text-slate-600 dark:text-gray-400 font-mono font-bold mr-2">
            <Filter className="w-3.5 h-3.5 text-indigo-500" />
            <span>Filter:</span>
          </div>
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

        {/* Activity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredActivities.map((act, index) => (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 flex flex-col justify-between relative group overflow-hidden"
            >
              {/* Subtle Ambient Hover Glow */}
              <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <div>
                {/* Header with Icon and Highlight Tag */}
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-300 dark:border-white/10 shadow-inner group-hover:scale-110 group-hover:border-indigo-500/40 transition-transform duration-300">
                    {getIcon(act.iconName)}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-mono font-bold">
                    {act.highlightTag}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-black uppercase text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors mb-2">
                  {act.title}
                </h3>

                {/* Description */}
                <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed mb-6">
                  {act.description}
                </p>
              </div>

              {/* Footer Category Badge */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-xs font-mono text-slate-600 dark:text-gray-400">
                <span>Category: {act.category}</span>
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
