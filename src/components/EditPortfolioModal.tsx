import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, RotateCcw, Download, Upload, Sliders, CheckCircle2, User, Image, FileText } from 'lucide-react';
import { PortfolioData, Profile } from '../types';

interface EditPortfolioModalProps {
  isOpen: boolean;
  data: PortfolioData;
  onClose: () => void;
  onSave: (updatedData: PortfolioData) => void;
  onReset: () => void;
}

export const EditPortfolioModal: React.FC<EditPortfolioModalProps> = ({
  isOpen,
  data,
  onClose,
  onSave,
  onReset,
}) => {
  const [profile, setProfile] = useState<Profile>(data.profile);
  const [jsonInput, setJsonInput] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'profile' | 'rawJson'>('profile');
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...data,
      profile,
    });
    onClose();
  };

  const handleExportJson = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile.name.toLowerCase().replace(/\s+/g, '-')}-portfolio.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonSubmit = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (parsed.profile && parsed.skills && parsed.projects) {
        onSave(parsed);
        onClose();
      } else {
        alert('Invalid JSON structure. Ensure it includes profile, skills, and projects.');
      }
    } catch (err) {
      alert('Failed to parse JSON string. Please verify formatting.');
    }
  };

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
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl glass-panel rounded-3xl border border-slate-300 dark:border-white/15 overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="p-6 border-b border-slate-200 dark:border-white/10 flex items-center justify-between bg-slate-100/90 dark:bg-slate-900/80 sticky top-0 z-20 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-600/20 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30">
                <Sliders className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Customize Portfolio</h2>
                <p className="text-xs text-indigo-600 dark:text-indigo-300 font-mono">Personalize text, profile photo & JSON export</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl glass-button text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sub Navigation Tabs */}
          <div className="px-6 pt-4 flex gap-3 border-b border-slate-200 dark:border-white/10 bg-slate-100/50 dark:bg-slate-950/40">
            <button
              onClick={() => setActiveTab('profile')}
              className={`pb-3 text-xs font-semibold font-mono transition-all border-b-2 ${
                activeTab === 'profile'
                  ? 'border-indigo-500 text-indigo-600 dark:text-indigo-300'
                  : 'border-transparent text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Quick Profile Edit
            </button>
            <button
              onClick={() => {
                setActiveTab('rawJson');
                setJsonInput(JSON.stringify(data, null, 2));
              }}
              className={`pb-3 text-xs font-semibold font-mono transition-all border-b-2 ${
                activeTab === 'rawJson'
                  ? 'border-indigo-500 text-indigo-600 dark:text-indigo-300'
                  : 'border-transparent text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Advanced JSON Export / Import
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto flex-1 space-y-6">
            {activeTab === 'profile' ? (
              <form id="profile-edit-form" onSubmit={handleProfileSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-xl glass-input"
                    />
                  </div>

                  {/* Role */}
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">
                      Role / Headline
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.role}
                      onChange={(e) => setProfile({ ...profile, role: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-xl glass-input"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Photo URL */}
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">
                      Profile Photo Image URL
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.photoUrl}
                      onChange={(e) => setProfile({ ...profile, photoUrl: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-xl glass-input"
                    />
                  </div>

                  {/* Location */}
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">
                      Location / Remote Status
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.location}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                      className="w-full p-2.5 text-xs rounded-xl glass-input"
                    />
                  </div>
                </div>

                {/* Tagline */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">
                    Short Tagline
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.tagline}
                    onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                    className="w-full p-2.5 text-xs rounded-xl glass-input"
                  />
                </div>

                {/* Short Intro */}
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-gray-300 font-mono">
                    Short Hero Introduction
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={profile.shortIntro}
                    onChange={(e) => setProfile({ ...profile, shortIntro: e.target.value })}
                    className="w-full p-2.5 text-xs rounded-xl glass-input resize-none"
                  />
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-600 dark:text-gray-400">Years Exp.</label>
                    <input
                      type="number"
                      value={profile.experienceYears}
                      onChange={(e) => setProfile({ ...profile, experienceYears: Number(e.target.value) })}
                      className="w-full p-2 text-xs rounded-lg glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-600 dark:text-gray-400">Projects</label>
                    <input
                      type="number"
                      value={profile.completedProjects}
                      onChange={(e) => setProfile({ ...profile, completedProjects: Number(e.target.value) })}
                      className="w-full p-2 text-xs rounded-lg glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-600 dark:text-gray-400">Clients</label>
                    <input
                      type="number"
                      value={profile.happyClients}
                      onChange={(e) => setProfile({ ...profile, happyClients: Number(e.target.value) })}
                      className="w-full p-2 text-xs rounded-lg glass-input"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-600 dark:text-gray-400">Git Commits</label>
                    <input
                      type="text"
                      value={profile.githubCommits}
                      onChange={(e) => setProfile({ ...profile, githubCommits: e.target.value })}
                      className="w-full p-2 text-xs rounded-lg glass-input"
                    />
                  </div>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <p className="text-xs text-slate-600 dark:text-gray-300">
                  Export or paste complete JSON data structure to overwrite all portfolio sections at once.
                </p>
                <textarea
                  rows={12}
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  className="w-full p-3 font-mono text-xs rounded-xl glass-input resize-none bg-slate-900 text-emerald-400 dark:text-emerald-300"
                />
                <button
                  type="button"
                  onClick={handleImportJsonSubmit}
                  className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
                >
                  Apply Raw JSON Data
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-slate-200 dark:border-white/10 bg-slate-100/90 dark:bg-slate-900/80 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold glass-button text-rose-300 hover:border-rose-500/40"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportJson}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold glass-button text-gray-200 hover:text-white"
              >
                <Download className="w-3.5 h-3.5 text-indigo-400" />
                <span>Export JSON</span>
              </button>

              {activeTab === 'profile' && (
                <button
                  type="submit"
                  form="profile-edit-form"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 shadow-md"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Changes</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
