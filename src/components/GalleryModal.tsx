import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Image as ImageIcon } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-4xl glass-panel rounded-3xl border border-slate-300 dark:border-white/15 overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-100/90 dark:bg-slate-900/60">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-300 border border-purple-500/30 text-xs font-mono font-medium">
                {item.category}
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">{item.title}</h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl glass-button text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lightbox Image View */}
          <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-4">
            <div className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-white/10 max-h-[60vh] flex items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-auto object-contain mx-auto"
              />
            </div>

            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-white/10 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-600 dark:text-gray-400">
                <span className="text-purple-600 dark:text-purple-300">{item.category}</span>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </div>
              </div>
              <p className="text-slate-700 dark:text-gray-200 text-sm leading-relaxed">{item.description}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
