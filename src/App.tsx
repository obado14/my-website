/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Activities } from './components/Activities';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { GalleryModal } from './components/GalleryModal';
import { EditPortfolioModal } from './components/EditPortfolioModal';
import { Toast, ToastMessage } from './components/Toast';

import { initialPortfolioData } from './data/portfolioData';
import { PortfolioData, ProjectItem, AchievementItem, GalleryItem, ContactMessage } from './types';

const STORAGE_KEY = 'alex_morgan_portfolio_data_v1';
const THEME_STORAGE_KEY = 'alex_morgan_portfolio_theme_v1';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
      if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
      }
    } catch (e) {
      console.warn('Failed to load theme preference', e);
    }
    return 'dark';
  });

  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to load portfolio state from localStorage', e);
    }
    return initialPortfolioData;
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedAchievement, setSelectedAchievement] = useState<AchievementItem | null>(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<GalleryItem | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Apply theme to document root element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {
      console.warn('Failed to persist theme preference', e);
    }
  }, [theme]);

  // Persist to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolioData));
    } catch (e) {
      console.warn('Failed to save portfolio state', e);
    }
  }, [portfolioData]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    addToast(
      'info',
      `Mode ${newTheme === 'dark' ? 'Gelap' : 'Terang'} Diaktifkan`,
      `Tampilan beralih ke theme ${newTheme === 'dark' ? 'Dark Mode' : 'Light Mode'}.`
    );
  };

  // Scroll Spy to track active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'activities', 'skills', 'projects', 'achievements', 'gallery', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToast = (type: 'success' | 'error' | 'info', title: string, message?: string) => {
    const newToast: ToastMessage = {
      id: Date.now().toString(),
      type,
      title,
      message,
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSendMessage = (msg: ContactMessage) => {
    addToast(
      'success',
      'Message Sent Successfully!',
      `Thank you ${msg.name}. Your message regarding "${msg.subject}" has been recorded.`
    );
  };

  const handleCopyEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    addToast('info', 'Email Address Copied', `${email} copied to clipboard.`);
  };

  const handleSavePortfolioData = (updated: PortfolioData) => {
    setPortfolioData(updated);
    addToast('success', 'Portfolio Saved', 'Your custom portfolio details have been updated.');
  };

  const handleResetPortfolioData = () => {
    setPortfolioData(initialPortfolioData);
    localStorage.removeItem(STORAGE_KEY);
    addToast('info', 'Reset Complete', 'Restored default portfolio settings.');
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-slate-900 dark:text-gray-100 selection:bg-indigo-500 selection:text-white relative font-sans transition-colors duration-300">
      
      {/* Navigation Header */}
      <Navbar
        profile={portfolioData.profile}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigate={handleNavigate}
        onOpenEditModal={() => setIsEditModalOpen(true)}
      />

      {/* Main Sections */}
      <main>
        {/* 1. Home / Hero */}
        <Hero
          profile={portfolioData.profile}
          socials={portfolioData.socials}
          onNavigate={handleNavigate}
        />

        {/* 2. About Me */}
        <About about={portfolioData.about} />

        {/* 3. Activities */}
        <Activities activities={portfolioData.activities} />

        {/* 4. Skills */}
        <Skills skills={portfolioData.skills} />

        {/* 5. Projects */}
        <Projects
          projects={portfolioData.projects}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />

        {/* 6. Achievements */}
        <Achievements
          achievements={portfolioData.achievements}
          onSelectAchievement={(ach) => setSelectedAchievement(ach)}
        />

        {/* 7. Gallery */}
        <Gallery
          gallery={portfolioData.gallery}
          onSelectImage={(item) => setSelectedGalleryItem(item)}
        />

        {/* 8. Contact */}
        <Contact
          socials={portfolioData.socials}
          onSendMessage={handleSendMessage}
          onCopyEmail={handleCopyEmail}
        />
      </main>

      {/* 9. Footer */}
      <Footer
        profile={portfolioData.profile}
        socials={portfolioData.socials}
        onNavigate={handleNavigate}
      />

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateModal
        achievement={selectedAchievement}
        onClose={() => setSelectedAchievement(null)}
      />

      <GalleryModal
        item={selectedGalleryItem}
        onClose={() => setSelectedGalleryItem(null)}
      />

      <EditPortfolioModal
        isOpen={isEditModalOpen}
        data={portfolioData}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSavePortfolioData}
        onReset={handleResetPortfolioData}
      />

      {/* Toast System */}
      <Toast toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}
