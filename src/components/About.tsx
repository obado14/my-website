import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, GraduationCap, Compass, Target, Award, Code, Palette, Cpu, BookOpen, CheckCircle, Clock } from 'lucide-react';
import { AboutData } from '../types';

interface AboutProps {
  about: AboutData;
}

export const About: React.FC<AboutProps> = ({ about }) => {
  const [activeTab, setActiveTab] = useState<'bio' | 'education' | 'interests' | 'goals'>('bio');

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white dark:bg-black">
      {/* Background Lights */}
      <div className="absolute top-1/2 -left-20 w-96 h-96 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-indigo-500/30 text-indigo-600 dark:text-indigo-300 text-xs font-mono font-bold">
            <User className="w-3.5 h-3.5 text-indigo-500" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900 dark:text-white tracking-tight">
            About <span className="gradient-text">My Journey</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base">
            Exploring my background, education, core interests, and vision for the future.
          </p>
        </div>

        {/* Tab Selector Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-2xl mx-auto bg-slate-200/70 dark:bg-slate-900/60 p-1.5 rounded-2xl border border-slate-300 dark:border-white/10 glass-panel">
          <button
            onClick={() => setActiveTab('bio')}
            className={`flex-1 min-w-[120px] sm:min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'bio'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-600 dark:text-gray-400 hover:text-indigo-600 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Biography</span>
          </button>

          <button
            onClick={() => setActiveTab('education')}
            className={`flex-1 min-w-[120px] sm:min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'education'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-600 dark:text-gray-400 hover:text-indigo-600 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Education</span>
          </button>

          <button
            onClick={() => setActiveTab('interests')}
            className={`flex-1 min-w-[120px] sm:min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'interests'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-600 dark:text-gray-400 hover:text-indigo-600 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>Interests</span>
          </button>

          <button
            onClick={() => setActiveTab('goals')}
            className={`flex-1 min-w-[120px] sm:min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all ${
              activeTab === 'goals'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20'
                : 'text-slate-600 dark:text-gray-400 hover:text-indigo-600 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>Goals</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="max-w-4xl mx-auto">
          {/* Biography Tab */}
          {activeTab === 'bio' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-6"
            >
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="p-2.5 rounded-xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase">Personal Biography</h3>
                  <p className="text-xs text-indigo-600 dark:text-indigo-300 font-mono">Who I am & What drives me</p>
                </div>
              </div>

              <div className="space-y-4 text-slate-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                {about.biography.map((para, idx) => (
                  <p key={idx} className="bg-slate-100/90 dark:bg-slate-900/40 p-4 rounded-2xl border border-slate-200 dark:border-white/5">
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          )}

          {/* Education Tab */}
          {activeTab === 'education' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {about.education.map((edu, index) => (
                <div
                  key={edu.id}
                  className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 relative overflow-hidden group hover:border-indigo-500/40 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 dark:border-white/10 pb-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-600 dark:text-purple-300 border border-purple-500/30">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{edu.degree}</h3>
                        <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{edu.institution}</p>
                      </div>
                    </div>
                    <span className="self-start sm:self-center px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-mono">
                      {edu.period}
                    </span>
                  </div>

                  <p className="text-slate-700 dark:text-gray-300 text-sm leading-relaxed mb-4">{edu.description}</p>

                  {edu.honors && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                      <Award className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                      <span>{edu.honors}</span>
                    </div>
                  )}
                </div>
              ))}
            </motion.div>
          )}

          {/* Interests Tab */}
          {activeTab === 'interests' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {about.interests.map((interest) => (
                <div
                  key={interest.id}
                  className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-white/10 space-y-3 hover:border-indigo-500/40 transition-all group"
                >
                  <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 w-fit text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                    {interest.iconName === 'Code' && <Code className="w-5 h-5" />}
                    {interest.iconName === 'Palette' && <Palette className="w-5 h-5" />}
                    {interest.iconName === 'Cpu' && <Cpu className="w-5 h-5" />}
                    {interest.iconName === 'BookOpen' && <BookOpen className="w-5 h-5" />}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{interest.title}</h3>
                  <p className="text-slate-600 dark:text-gray-300 text-xs leading-relaxed">{interest.description}</p>
                </div>
              ))}
            </motion.div>
          )}

          {/* Goals Tab */}
          {activeTab === 'goals' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {about.goals.map((goal) => (
                <div
                  key={goal.id}
                  className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-white/10 space-y-4 hover:border-purple-500/40 transition-all"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-pink-500/20 text-pink-600 dark:text-pink-300 border border-pink-500/30">
                        <Target className="w-4 h-4" />
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">{goal.title}</h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-slate-500 dark:text-gray-400">{goal.timeline}</span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          goal.status === 'Completed'
                            ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                            : goal.status === 'In Progress'
                            ? 'bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30'
                            : 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {goal.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 dark:text-gray-300 text-xs leading-relaxed">{goal.description}</p>

                  {/* Progress Meter */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex justify-between text-xs font-mono text-slate-600 dark:text-gray-400">
                      <span>Progress</span>
                      <span>{goal.progress}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-900 overflow-hidden border border-slate-300 dark:border-white/5">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500"
                        style={{ width: `${goal.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>

      </div>
    </section>
  );
};
