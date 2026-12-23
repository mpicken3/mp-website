import { portfolio } from "@/content/portfolio";

export type ProjectItem = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  repoUrl: string;
  demoUrl?: string;
};

export const projects: ProjectItem[] = portfolio.projects.map((project) => ({
  slug: project.slug,
  title: project.name,
  description: project.summary,
  tech: project.technologies,
  repoUrl: project.links.find((link) => link.kind === "github")?.href ?? "",
  demoUrl: project.links.find((link) => link.kind === "live")?.href,
}));