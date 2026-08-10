import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, ShieldCheck, Calendar, Award } from 'lucide-react';
import { AchievementItem } from '../types';

interface CertificateModalProps {
  achievement: AchievementItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ achievement, onClose }) => {
  if (!achievement) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl glass-panel rounded-3xl border border-slate-300 dark:border-white/15 overflow-hidden shadow-2xl z-10 flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-100/90 dark:bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-pink-500/20 text-pink-600 dark:text-pink-300 border border-pink-500/30">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase text-slate-900 dark:text-white">{achievement.title}</h2>
                <p className="text-xs text-indigo-600 dark:text-indigo-300 font-mono font-bold">{achievement.issuer}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl glass-button text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-6 overflow-y-auto max-h-[75vh]">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-white/10 shadow-xl">
              <img
                src={achievement.certificateImage}
                alt={achievement.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-600 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4 text-indigo-500" />
                  <span>Issue Date: {achievement.date}</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-pink-500/20 text-pink-600 dark:text-pink-300 border border-pink-500/30">
                  {achievement.category}
                </span>
              </div>

              <p className="text-slate-700 dark:text-gray-200 text-sm leading-relaxed pt-2">
                {achievement.description}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-200 dark:border-white/10 bg-slate-100/90 dark:bg-slate-900/60 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Credential</span>
            </div>

            {achievement.credentialUrl && (
              <a
                href={achievement.credentialUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Verify Credential Online</span>
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
