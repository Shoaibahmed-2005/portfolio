export type ProjectCategory =
  | "Software Development"
  | "AI & ML"
  | "AI Workflows"
  | "AI Agents";

export interface ProjectDetails {
  whatItIs: string;
  problem: string;
  need: string;
  whyIBuiltIt: string;
  scope: {
    does: string[];
    doesNotYet: string[];
  };
  howItWorks: string[];
}

export interface Project {
  slug: string;
  title: string;
  featured: boolean;
  categories: ProjectCategory[];
  summary: string;
  techStack: string[];
  codeUrl: string;
  codeLabel: "View Code" | "View Space";
  codePlatform: "github" | "huggingface";
  videoUrl: string | null;
  details: ProjectDetails;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  year: number;
  location: string;
  highlights: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  location: string;
  email: string;
  github: string;
  huggingface: string;
  linkedin: string;
  resumeUrl: string | null;
  photos: {
    about: string;
    desktop: string;
  };
  marqueeText: string;
  intro: string;
  education: {
    degree: string;
    institution: string;
    period: string;
    gpa: string;
    highlights: string[];
  }[];
  experience: ExperienceItem[];
  skills: {
    group: string;
    items: string[];
  }[];
  certifications: {
    title: string;
    issuer: string;
    category: string;
    url: string | null;
  }[];
}
