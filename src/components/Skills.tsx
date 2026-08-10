import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Sparkles, Check, CheckCircle2, FileCode, Palette, Zap, Atom, GitBranch, Github, Globe, Server, Terminal, Play } from 'lucide-react';
import { SkillItem } from '../types';

interface SkillsProps {
  skills: SkillItem[];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Required Tech Stack', 'Frontend', 'Tools & Platforms', 'Languages & Core'];

  const filteredSkills = skills.filter((skill) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Required Tech Stack') return skill.isMainRequirement;
    return skill.category === activeCategory;
  });

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileCode':
        return <FileCode className="w-5 h-5 text-amber-400" />;
      case 'Palette':
        return <Palette className="w-5 h-5 text-blue-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-yellow-400" />;
      case 'Code2':
        return <Code2 className="w-5 h-5 text-sky-400" />;
      case 'Atom':
        return <Atom className="w-5 h-5 text-cyan-400 animate-spin-slow" />;
      case 'GitBranch':
        return <GitBranch className="w-5 h-5 text-orange-400" />;
      case 'Github':
        return <Github className="w-5 h-5 text-purple-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-emerald-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-indigo-400" />;
      case 'Terminal':
        return <Terminal className="w-5 h-5 text-pink-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white dark:bg-black">
      {/* Glow Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-indigo-500/30 text-indigo-600 dark:text-indigo-300 text-xs font-mono font-bold">
            <Code2 className="w-3.5 h-3.5 text-indigo-500" />
            <span>TECHNICAL EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900 dark:text-white tracking-tight">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base">
            Modern web development technologies, version control, and deployment pipelines.
          </p>
        </div>

        {/* Required Skills Highlight Chips */}
        <div className="glass-panel p-4 sm:p-6 rounded-3xl border border-indigo-500/30 mb-10 max-w-4xl mx-auto bg-indigo-50/80 dark:bg-indigo-950/20">
          <div className="flex items-center justify-between gap-2 mb-4 border-b border-indigo-500/20 pb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500 dark:text-yellow-400" />
              <h3 className="text-xs sm:text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider font-mono">
                Core Portfolio Stack Requirements
              </h3>
            </div>
            <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-300 font-bold">8/8 Verified</span>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center sm:justify-start">
            {skills.filter(s => s.isMainRequirement).map((skill) => (
              <div
                key={skill.id}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900/80 border border-indigo-500/30 text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-gray-200 hover:border-indigo-400 transition-colors shadow-sm"
              >
                {getSkillIcon(skill.iconName)}
                <span>{skill.name}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400 ml-0.5" />
              </div>
            ))}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 border border-indigo-400/30'
                  : 'glass-button text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-black/10 dark:hover:border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="glass-card p-5 rounded-2xl border border-slate-200 dark:border-white/10 space-y-4 hover:border-indigo-500/40 relative group"
            >
              {/* Top Row: Icon + Name + Experience */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-white/10 group-hover:border-indigo-500/40 transition-colors">
                    {getSkillIcon(skill.iconName)}
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {skill.name}
                    </h4>
                    <span className="text-[11px] text-slate-600 dark:text-gray-400 font-mono">{skill.category}</span>
                  </div>
                </div>

                {skill.isMainRequirement && (
                  <span className="px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30 text-[10px] font-mono font-bold">
                    Core
                  </span>
                )}
              </div>

              {/* Progress Meter */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600 dark:text-gray-400">{skill.experienceYears}</span>
                  <span className="text-indigo-600 dark:text-indigo-300 font-bold">{skill.level}%</span>
                </div>

                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-950 overflow-hidden border border-slate-300 dark:border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: 0.1 + index * 0.05 }}
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
