/**
 * Sample projects data
 * Type-safe project definitions
 */

import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Enterprise SAP Dashboard",
    description:
      "Developed a comprehensive dashboard for enterprise SAP system with real-time data visualization and complex UI components. Implemented responsive design for seamless user experience across devices.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Chart.js",
      "Tailwind CSS",
    ],
    github: "#",
    link: "#",
  },
  {
    id: 2,
    title: "Full-Featured Ecommerce Platform",
    description:
      "Built a complete ecommerce solution with product catalog, shopping cart, payment integration, and admin panel. Managed both frontend and backend development with secure authentication and database design.",
    technologies: [
      "React",
      "Next.js",
      "Express.js",
      "MongoDB",
      "Stripe API",
      "TypeScript",
    ],
    github: "#",
    link: "#",
  },
  {
    id: 3,
    title: "Interactive Mapping Application",
    description:
      "Created a feature-rich mapping application with geolocation services, real-time location tracking, and interactive map components. Integrated third-party mapping libraries with custom UI enhancements.",
    technologies: [
      "React",
      "Leaflet",
      "Mapbox",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    github: "#",
    link: "#",
  },
  {
    id: 4,
    title: "Admin Management Dashboard",
    description:
      "Developed a powerful admin dashboard for managing users, content, and system analytics. Features include role-based access control, data tables with filtering/sorting, and comprehensive reporting tools.",
    technologies: [
      "React",
      "Next.js",
      "Material UI",
      "Express.js",
      "PostgreSQL",
      "TypeScript",
    ],
    github: "#",
    link: "#",
  },
];
