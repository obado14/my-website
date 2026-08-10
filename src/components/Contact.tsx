import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, Copy, Check, Github, Instagram, Linkedin, Twitter, MessageSquare, MapPin, Sparkles, User, FileText } from 'lucide-react';
import { SocialLink, ContactMessage } from '../types';

interface ContactProps {
  socials: SocialLink[];
  onSendMessage: (msg: ContactMessage) => void;
  onCopyEmail: (email: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ socials, onSendMessage, onCopyEmail }) => {
  const [formData, setFormData] = useState<ContactMessage>({
    name: '',
    email: '',
    subject: 'Project Collaboration',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailSocial = socials.find((s) => s.platform === 'Email');
  const emailAddress = emailSocial ? emailSocial.handle : 'alex.morgan.dev@example.com';

  const handleCopy = () => {
    onCopyEmail(emailAddress);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      onSendMessage(formData);
      setFormData({
        name: '',
        email: '',
        subject: 'Project Collaboration',
        message: '',
      });
      setIsSubmitting(false);
    }, 600);
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'Email':
        return <Mail className="w-5 h-5 text-indigo-400" />;
      case 'GitHub':
        return <Github className="w-5 h-5 text-purple-400" />;
      case 'Instagram':
        return <Instagram className="w-5 h-5 text-pink-400" />;
      case 'LinkedIn':
        return <Linkedin className="w-5 h-5 text-blue-400" />;
      case 'Twitter':
        return <Twitter className="w-5 h-5 text-sky-400" />;
      case 'Discord':
        return <MessageSquare className="w-5 h-5 text-violet-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white dark:bg-black">
      {/* Background Lights */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel border-indigo-500/30 text-indigo-600 dark:text-indigo-300 text-xs font-mono font-bold">
            <Mail className="w-3.5 h-3.5 text-indigo-500" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black uppercase text-slate-900 dark:text-white tracking-tight">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm sm:text-base">
            Have a project idea, job opportunity, or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Social Links & Direct Email Copy */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Email Glass Banner */}
            <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-indigo-50/80 dark:bg-indigo-950/20 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-600 dark:text-indigo-300">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-black uppercase text-slate-900 dark:text-white">Direct Email</h3>
                  <p className="text-xs text-indigo-600 dark:text-indigo-300 font-mono font-bold">Fastest response rate</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-white dark:bg-slate-900/80 p-2.5 rounded-xl border border-slate-200 dark:border-white/10">
                <span className="text-xs font-mono font-bold text-slate-800 dark:text-gray-200 truncate flex-1 pl-2">
                  {emailAddress}
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Media Channels Grid */}
            <div className="glass-panel p-6 rounded-3xl border border-slate-200 dark:border-white/10 space-y-4">
              <h3 className="text-xs font-black text-slate-900 dark:text-white uppercase tracking-wider font-mono border-b border-slate-200 dark:border-white/10 pb-3">
                Social Media Channels
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 p-3 rounded-2xl glass-button text-left group hover:border-indigo-500/40 transition-all"
                  >
                    <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 group-hover:scale-110 transition-transform">
                      {getSocialIcon(social.platform)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-black uppercase text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                        {social.platform}
                      </p>
                      <p className="text-[11px] text-slate-600 dark:text-gray-400 font-mono truncate">{social.handle}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Location Note */}
            <div className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center gap-3 text-xs text-slate-700 dark:text-gray-300">
              <MapPin className="w-5 h-5 text-indigo-500 shrink-0" />
              <span>Based in San Francisco, CA. Open for global remote contracts and full-time positions.</span>
            </div>
          </div>

          {/* Right Column: Contact Message Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-white/10 space-y-5"
            >
              <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/10 pb-4">
                <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-600 dark:text-purple-300 border border-purple-500/30">
                  <Send className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-black uppercase text-slate-900 dark:text-white">Send Me a Message</h3>
                  <p className="text-xs text-slate-600 dark:text-gray-400">Fill out the form below for instant dispatch.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-gray-300 font-mono uppercase">
                    Your Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full pl-9 pr-3 py-2.5 text-xs font-bold rounded-xl glass-input"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-700 dark:text-gray-300 font-mono uppercase">
                    Your Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="sarah@example.com"
                      className="w-full pl-9 pr-3 py-2.5 text-xs font-bold rounded-xl glass-input"
                    />
                  </div>
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-gray-300 font-mono uppercase">
                  Inquiry Subject
                </label>
                <div className="relative">
                  <FileText className="w-4 h-4 text-slate-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 text-xs font-bold rounded-xl glass-input bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    <option value="Project Collaboration">Project Collaboration</option>
                    <option value="Full-Time Hiring Offer">Full-Time Hiring Offer</option>
                    <option value="Freelance Contract">Freelance Contract</option>
                    <option value="Speaking / Mentorship">Speaking / Mentorship</option>
                    <option value="General Hello">General Hello</option>
                  </select>
                </div>
              </div>

              {/* Message Body */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-700 dark:text-gray-300 font-mono uppercase">
                  Message Details *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your project goals, timelines, or technology requirements..."
                  className="w-full p-3 text-xs font-medium rounded-xl glass-input resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl text-xs font-black uppercase tracking-wider text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-xl shadow-indigo-500/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending Message...
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message Now</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
