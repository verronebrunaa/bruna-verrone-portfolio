import { caseStudies } from "@/data/caseStudies";
import { projectTranslations } from "@/data/translations";
import { ProjectCategory } from "@/types/project";

export interface ProjectEntry {
  id: number;
  slug: string;
  title: string;
  description: string;
  category: ProjectCategory;
  liveLink?: string;
  gitHubLink?: string;
  extraLinks?: readonly { url: string; label: string }[];
  images?: readonly string[];
  video?: { src: string; poster: string; caption: string };
  tags?: readonly string[];
  caseStudy?: {
    role: string;
    highlights: readonly string[];
    outcome?: string;
  };
}

const CATEGORY_ORDER: Record<ProjectCategory, number> = {
  professional: 0,
  personal: 1,
  academic: 2,
};

export function getProjects(language: "pt" | "en"): ProjectEntry[] {
  const projects = (
    projectTranslations[language] as unknown as ProjectEntry[]
  ).map((project) => ({
    ...project,
    caseStudy: project.caseStudy ?? caseStudies[language][project.slug],
  }));

  return projects.sort(
    (a, b) =>
      CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category] || b.id - a.id
  );
}
