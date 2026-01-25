/**
 * Core type definitions for the portfolio
 * Centralized location for all TypeScript types
 */

export type Project = {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  image?: string;
};

export type Skill = {
  category: string;
  items: string[];
};

export type SocialLink = {
  name: string;
  url: string;
  icon: string;
};

export type HeroContentType = {
  title: string;
  subtitle: string;
  description: string;
};

export type ContactFormData = {
  name: string;
  email: string;
  message: string;
};

export type Resume = {
  title: string;
  downloadUrl: string;
  previewUrl: string;
  lastUpdated: string;
};
