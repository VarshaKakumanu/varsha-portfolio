/**
 * About section content
 * Information about the developer
 */

import type { Skill } from "@/types";

export const aboutContent = {
  title: "About Me",
  intro:
    "I'm a skilled Full Stack Developer with 5 years of professional experience, specializing in frontend development using the MERN stack.",
  description:
    "I have a proven track record of delivering high-quality web applications across diverse domains including SAP enterprise systems, ecommerce platforms, mapping-based applications, and admin dashboards. My strength lies in frontend development where I create clean, maintainable, and user-centric interfaces. I'm proficient in both frontend and backend technologies, allowing me to understand the full development lifecycle and build seamless applications. I'm committed to writing scalable code, staying current with industry trends, and delivering solutions that drive real business value.",
  highlights: [
    "5+ years of professional full-stack development experience",
    "Expert in React, Next.js, and modern frontend technologies",
    "MERN Stack specialist (MongoDB, Express, React, Node.js)",
    "Experienced with enterprise projects (SAP, ecommerce, mapping, admin dashboards)",
    "Strong focus on clean code, performance, and user experience",
    "Proficient in both frontend and backend development",
  ],
};

export const skills: Skill[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Material UI",
      "CSS/SCSS",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "RESTful APIs",
      "Authentication",
    ],
  },
  {
    category: "Full Stack",
    items: [
      "MERN Stack",
      "Database Design",
      "API Development",
      "Full-Stack Architecture",
    ],
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "Docker", "Postman", "Vercel", "AWS"],
  },
  {
    category: "Domains & Experience",
    items: [
      "Enterprise Systems (SAP)",
      "Ecommerce Platforms",
      "Mapping Applications",
      "Admin Dashboards",
      "UI/UX Implementation",
    ],
  },
  {
    category: "Soft Skills",
    items: [
      "Problem Solving",
      "Communication",
      "Team Collaboration",
      "Technical Leadership",
      "Project Management",
      "Attention to Detail",
    ],
  },
];
