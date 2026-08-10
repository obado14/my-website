import React, { useState, useEffect } from 'react';
import { ArrowUp, Code2, Heart, Clock, Github, Instagram, Linkedin, Twitter, Sparkles } from 'lucide-react';
import { Profile, SocialLink } from '../types';

interface FooterProps {
  profile: Profile;
  socials: SocialLink[];
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, socials, onNavigate }) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200 dark:border-white/10 bg-white dark:bg-black text-slate-900 dark:text-slate-100 relative z-10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-200 dark:border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-pink-500 p-0.5 shadow-lg shadow-indigo-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-indigo-400" />
                </div>
              </div>
              <div>
                <span className="text-lg font-black uppercase text-slate-900 dark:text-white tracking-wide block leading-tight">
                  {profile.name}
                </span>
                <span className="text-xs text-indigo-600 dark:text-indigo-400 font-mono font-bold block">{profile.role}</span>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-gray-400 max-w-sm leading-relaxed">
              {profile.tagline}
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl glass-panel text-xs text-indigo-600 dark:text-indigo-300 font-mono font-bold">
              <Clock className="w-3.5 h-3.5 text-indigo-500" />
              <span>SF Local Time: {time || '00:00:00'}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-black uppercase text-slate-900 dark:text-white tracking-wider font-mono">
              Quick Navigation
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-gray-400 font-bold">
              <button onClick={() => onNavigate('home')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Home
              </button>
              <button onClick={() => onNavigate('about')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                About Me
              </button>
              <button onClick={() => onNavigate('activities')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Activities
              </button>
              <button onClick={() => onNavigate('skills')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Skills
              </button>
              <button onClick={() => onNavigate('projects')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Projects
              </button>
              <button onClick={() => onNavigate('achievements')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Achievements
              </button>
              <button onClick={() => onNavigate('gallery')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Gallery
              </button>
              <button onClick={() => onNavigate('contact')} className="text-left hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                Contact
              </button>
            </div>
          </div>

          {/* Social Links & Back to Top */}
          <div className="md:col-span-3 space-y-4 flex flex-col items-start md:items-end justify-between">
            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase text-slate-900 dark:text-white tracking-wider font-mono md:text-right">
                Connect
              </h4>
              <div className="flex items-center gap-2">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl glass-button text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    title={social.label}
                  >
                    {social.platform === 'GitHub' && <Github className="w-4 h-4" />}
                    {social.platform === 'Instagram' && <Instagram className="w-4 h-4" />}
                    {social.platform === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                    {['Twitter', 'Discord', 'Email'].includes(social.platform) && <Sparkles className="w-4 h-4" />}
                  </a>
                ))}
              </div>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider glass-button hover:text-indigo-600 dark:hover:text-indigo-400 transition-all"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5 text-indigo-500" />
            </button>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono font-bold text-slate-600 dark:text-gray-400">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-gray-400">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>using React, TypeScript & Tailwind</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
