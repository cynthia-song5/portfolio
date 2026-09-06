import type { Project } from "@/data/projects";

export const CATEGORY_LABELS = {
  develop: "develop",
  ai: "ai / ml",
  leadership: "leadership",
  research: "research",
} as const;

export type Category = keyof typeof CATEGORY_LABELS;
export type Filter = Category | "all";

const ORDER = Object.keys(CATEGORY_LABELS) as Category[];

export function availableCategories(projects: Project[]): Category[] {
  return ORDER.filter((category) => projects.some((p) => p.category.includes(category)));
}

export function filterProjects(projects: Project[], filter: Filter): Project[] {
  if (filter === "all") return projects;
  return projects.filter((p) => p.category.includes(filter));
}
