export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string; // for featured case-study layout
  techStack: string[];
  demoUrl?: string;
  repoUrl?: string;
  imageUrl?: string;
  featured?: boolean;
  category: "web" | "mobile" | "iot" | "design";
}

export interface Skill {
  name: string;
  level: number; // 1–5
  category: "frontend" | "backend" | "mobile" | "tools" | "design";
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string[];
  logo?: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // emoji or SVG path id
}

export interface PortfolioData {
  name: string;
  tagline: string;
  about: string;
  email: string;
  location: string;
  socials: SocialLink[];
  projects: Project[];
  skills: Skill[];
  experience: Experience[];
  testimonials: Testimonial[];
}
