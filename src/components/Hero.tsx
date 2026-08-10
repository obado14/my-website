import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, ArrowDown, Sparkles, MapPin, CheckCircle, Github, Linkedin, Instagram, ExternalLink } from 'lucide-react';
import { Profile, SocialLink } from '../types';

interface HeroProps {
  profile: Profile;
  socials: SocialLink[];
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ profile, socials, onNavigate }) => {
  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-white dark:bg-black">
      {/* Background Radial Lights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 left-10 w-[350px] h-[350px] bg-pink-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-emerald-500/30 text-emerald-300 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{profile.availability}</span>
            </div>

            {/* Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1] uppercase">
                Hi, I'm <span className="gradient-text">{profile.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                {profile.role}
              </p>
            </div>

            {/* Tagline & Intro */}
            <p className="text-lg font-medium text-slate-700 dark:text-gray-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              "{profile.tagline}"
            </p>

            <p className="text-sm sm:text-base text-slate-600 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {profile.shortIntro}
            </p>

            {/* Location & Meta Info */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-medium text-gray-400 pt-1">
              <div className="flex items-center gap-1.5 glass-panel px-3 py-1 rounded-lg">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-1.5 glass-panel px-3 py-1 rounded-lg">
                <CheckCircle className="w-3.5 h-3.5 text-purple-400" />
                <span>{profile.experienceYears}+ Years Commercial Exp.</span>
              </div>
            </div>

            {/* CTA Buttons - Required "About Me" and "Contact" */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => onNavigate('about')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-xl shadow-indigo-500/25 transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <User className="w-4 h-4" />
                <span>About Me</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-gray-200 glass-button hover:text-white hover:border-indigo-500/50 shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <Mail className="w-4 h-4 text-indigo-400" />
                <span>Contact Me</span>
              </button>
            </div>

            {/* Quick Social Handles */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-3">
              <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Connect:</span>
              <div className="flex items-center gap-2">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg glass-button text-gray-400 hover:text-white hover:border-indigo-500/40 transition-colors"
                    title={social.label}
                  >
                    {social.platform === 'GitHub' && <Github className="w-4 h-4" />}
                    {social.platform === 'Instagram' && <Instagram className="w-4 h-4" />}
                    {social.platform === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                    {social.platform === 'Email' && <Mail className="w-4 h-4" />}
                    {['Twitter', 'Discord'].includes(social.platform) && <ExternalLink className="w-4 h-4" />}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Profile Photo & Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative group w-full max-w-sm sm:max-w-md">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-xl opacity-60 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse" />

              {/* Profile Image Glass Container */}
              <div className="relative rounded-3xl glass-panel p-3 border border-white/15 overflow-hidden">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-900">
                  <img
                    src={profile.photoUrl}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60" />

                  {/* Corner Badge */}
                  <div className="absolute bottom-4 left-4 right-4 glass-panel p-3 rounded-xl border-white/10 backdrop-blur-md flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">{profile.name}</p>
                      <p className="text-[11px] text-indigo-300 font-mono">React & TypeScript Developer</p>
                    </div>
                    <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Hero Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          <div className="glass-card p-5 rounded-2xl border-slate-200 dark:border-white/10 text-center">
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-mono">{profile.experienceYears}+</h3>
            <p className="text-xs text-slate-600 dark:text-gray-400 mt-1 uppercase tracking-wider font-bold">Years Experience</p>
          </div>
          <div className="glass-card p-5 rounded-2xl border-slate-200 dark:border-white/10 text-center">
            <h3 className="text-2xl sm:text-3xl font-black text-indigo-600 dark:text-indigo-400 font-mono">{profile.completedProjects}+</h3>
            <p className="text-xs text-slate-600 dark:text-gray-400 mt-1 uppercase tracking-wider font-bold">Projects Built</p>
          </div>
          <div className="glass-card p-5 rounded-2xl border-slate-200 dark:border-white/10 text-center">
            <h3 className="text-2xl sm:text-3xl font-black text-purple-600 dark:text-purple-400 font-mono">{profile.happyClients}+</h3>
            <p className="text-xs text-slate-600 dark:text-gray-400 mt-1 uppercase tracking-wider font-bold">Happy Clients</p>
          </div>
          <div className="glass-card p-5 rounded-2xl border-slate-200 dark:border-white/10 text-center">
            <h3 className="text-2xl sm:text-3xl font-black text-pink-600 dark:text-pink-400 font-mono">{profile.githubCommits}</h3>
            <p className="text-xs text-slate-600 dark:text-gray-400 mt-1 uppercase tracking-wider font-bold">Git Commits</p>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <div className="mt-12 text-center flex justify-center">
          <button
            onClick={() => onNavigate('about')}
            className="flex flex-col items-center gap-2 text-xs font-mono text-gray-400 hover:text-indigo-400 transition-colors group"
          >
            <span>EXPLORE PORTFOLIO</span>
            <div className="p-2 rounded-full glass-button group-hover:border-indigo-500/50 animate-bounce">
              <ArrowDown className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
