import projectsRaw from "@/data/projects.json";
import profileRaw from "@/data/profile.json";
import type { ProfileData, Project, ProjectCategory } from "@/types/portfolio";

export const profile: ProfileData = profileRaw as ProfileData;
export const projects: Project[] = projectsRaw as Project[];

export const PROJECT_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Software Development",
  "AI & ML",
  "AI Workflows",
  "AI Agents",
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
