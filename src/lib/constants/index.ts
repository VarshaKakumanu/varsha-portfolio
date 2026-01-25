/**
 * Application constants
 * Centralized configuration and constants
 */

export const SITE_CONFIG = {
  name: "Varsha Portfolio",
  description: "Full Stack Developer Portfolio",
  author: "Varsha Kakumanu",
  language: "en",
} as const;

export const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
] as const;

export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com/VarshaKakumanu", icon: "github" },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/varsha-kakumanu-6250691a7/",
    icon: "linkedin",
  },
] as const;

export const SKILLS = {
  frontend: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  tools: ["Git", "VS Code", "Figma"],
} as const;

export const RESUME_CONFIG = {
  downloadUrl: "/Varsha_kakumanu_Resume_React.pdf",
  previewUrl: "/Varsha_kakumanu_Resume_React.pdf",
  title: "Varsha Kakumanu - Full Stack Developer Resume",
  lastUpdated: "January 2026",
} as const;
