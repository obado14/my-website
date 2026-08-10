export interface Profile {
  name: string;
  role: string;
  photoUrl: string;
  shortIntro: string;
  tagline: string;
  location: string;
  availability: string;
  experienceYears: number;
  completedProjects: number;
  happyClients: number;
  githubCommits: string;
  resumeUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
  honors?: string;
}

export interface InterestItem {
  id: string;
  title: string;
  iconName: string;
  description: string;
}

export interface GoalItem {
  id: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  timeline: string;
  description: string;
  progress: number;
}

export interface AboutData {
  biography: string[];
  education: EducationItem[];
  interests: InterestItem[];
  goals: GoalItem[];
}

export interface ActivityCard {
  id: string;
  title: string;
  iconName: string;
  description: string;
  category: string;
  highlightTag: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Tools & Platforms' | 'Languages & Core';
  iconName: string;
  level: number; // percentage 0-100
  experienceYears: string;
  isMainRequirement: boolean; // HTML, CSS, JavaScript, TypeScript, React, Git, GitHub, Vercel
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  fullDetails?: string;
  image: string;
  category: 'Web App' | 'AI / Cloud' | 'Full Stack' | 'UI & Design';
  technologies: string[];
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  metrics?: string;
  screenshots?: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  certificateImage: string;
  category: 'Certificate' | 'Award' | 'Milestone';
  credentialUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Workspace' | 'Hackathons' | 'Speaking & Tech' | 'Creative & Design' | 'Lifestyle' | string;
  image: string;
  description: string;
  date: string;
}

export interface SocialLink {
  id: string;
  platform: 'Email' | 'GitHub' | 'Instagram' | 'LinkedIn' | 'Twitter' | 'Discord';
  label: string;
  url: string;
  iconName: string;
  handle: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp?: string;
}

export interface PortfolioData {
  profile: Profile;
  about: AboutData;
  activities: ActivityCard[];
  skills: SkillItem[];
  projects: ProjectItem[];
  achievements: AchievementItem[];
  gallery: GalleryItem[];
  socials: SocialLink[];
}
