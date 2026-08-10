import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Github, Sparkles, CheckCircle2, Layout, Layers } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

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
          className="relative w-full max-w-4xl glass-panel rounded-3xl border border-slate-300 dark:border-white/15 overflow-hidden shadow-2xl z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-100/90 dark:bg-slate-900/60 sticky top-0 z-20 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30 text-xs font-mono font-bold">
                {project.category}
              </span>
              <h2 className="text-xl font-black uppercase text-slate-900 dark:text-white">{project.name}</h2>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl glass-button text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scrollable Area */}
          <div className="p-6 space-y-6 overflow-y-auto flex-1">
            {/* Main Featured Screenshot */}
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-white/10 shadow-xl">
              <img
                src={project.image}
                alt={project.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              {project.metrics && (
                <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-emerald-500/30 text-emerald-300 text-xs font-mono font-bold">
                  {project.metrics}
                </div>
              )}
            </div>

            {/* Description & Full Details */}
            <div className="space-y-3">
              <h3 className="text-xs font-black text-indigo-600 dark:text-indigo-300 uppercase tracking-wider font-mono">
                Project Overview
              </h3>
              <p className="text-slate-700 dark:text-gray-200 text-sm leading-relaxed">
                {project.fullDetails || project.description}
              </p>
            </div>

            {/* Tech Stack List */}
            <div className="space-y-3">
              <h3 className="text-xs font-black text-indigo-600 dark:text-indigo-300 uppercase tracking-wider font-mono">
                Technologies & Tools Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-indigo-500/30 text-xs font-mono font-bold text-indigo-700 dark:text-indigo-200"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
                    <span>{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Screenshots Grid if available */}
            {project.screenshots && project.screenshots.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-xs font-black text-indigo-600 dark:text-indigo-300 uppercase tracking-wider font-mono">
                  Interface Gallery
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.screenshots.map((shot, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 aspect-video">
                      <img src={shot} alt={`${project.name} screenshot ${idx + 1}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer Actions */}
          <div className="p-6 border-t border-slate-200 dark:border-white/10 bg-slate-100/90 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-gray-400 font-mono font-bold">
              <Layers className="w-4 h-4 text-indigo-500" />
              <span>Production Deployment Active</span>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider glass-button hover:text-indigo-500"
              >
                <Github className="w-4 h-4 text-purple-400" />
                <span>View Repository</span>
              </a>

              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-lg shadow-indigo-500/25"
              >
                <ExternalLink className="w-4 h-4 text-cyan-300" />
                <span>Launch Live App</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
