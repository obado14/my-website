import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Calendar, ExternalLink, ShieldCheck, Trophy, Sparkles, Eye } from 'lucide-react';
import { AchievementItem } from '../types';

interface AchievementsProps {
  achievements: AchievementItem[];
  onSelectAchievement: (achievement: AchievementItem) => void;
}

export const Achievements: React.FC<AchievementsProps> = ({
  achievements,
  onSelectAchievement,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Certificate', 'Award', 'Milestone'];

  const filteredAchievements =
    selectedCategory === 'All'
      ? achievements
      : achievements.filter((ach) => ach.category === selectedCategory);

  return (
    <section id="achievements" className="py-24 relative overflow-hidden bg-white dark:bg-black">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-pink-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-pink-500/30 text-pink-600 dark:text-pink-300 text-xs font-mono font-bold">
            <Trophy className="w-3.5 h-3.5 text-pink-500" />
            <span>HONORS & RECOGNITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900 dark:text-white tracking-tight">
            Certificates & <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base">
            Professional certifications, hackathon victories, and industry milestones.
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

        {/* Achievements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredAchievements.map((ach, index) => (
            <motion.div
              key={ach.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-white/10 flex flex-col justify-between group hover:border-pink-500/40 relative overflow-hidden"
            >
              <div>
                {/* Certificate Preview Image */}
                <div
                  onClick={() => onSelectAchievement(ach)}
                  className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900 mb-5 cursor-pointer group/img"
                >
                  <img
                    src={ach.certificateImage}
                    alt={ach.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-white/10 text-[11px] font-mono font-bold text-pink-300">
                    {ach.category}
                  </div>

                  {/* Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-slate-950/60 backdrop-blur-xs">
                    <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-pink-600 text-white text-xs font-bold uppercase tracking-wider shadow-lg">
                      <Eye className="w-4 h-4" />
                      <span>View Certificate</span>
                    </span>
                  </div>
                </div>

                {/* Info Header */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-gray-400">
                    <span className="text-indigo-600 dark:text-indigo-400 font-bold">{ach.issuer}</span>
                    <div className="flex items-center gap-1 font-bold">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{ach.date}</span>
                    </div>
                  </div>

                  <h3
                    onClick={() => onSelectAchievement(ach)}
                    className="text-lg font-black uppercase text-slate-900 dark:text-white group-hover:text-pink-600 dark:group-hover:text-pink-400 cursor-pointer transition-colors"
                  >
                    {ach.title}
                  </h3>

                  <p className="text-slate-700 dark:text-gray-300 text-xs sm:text-sm leading-relaxed">
                    {ach.description}
                  </p>
                </div>
              </div>

              {/* Action Link Footer */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5 flex items-center justify-between">
                <button
                  onClick={() => onSelectAchievement(ach)}
                  className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-pink-400 hover:text-pink-300 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Inspect Credential</span>
                </button>

                {ach.credentialUrl && (
                  <a
                    href={ach.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg glass-button text-gray-400 hover:text-white"
                    title="External Verification"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
