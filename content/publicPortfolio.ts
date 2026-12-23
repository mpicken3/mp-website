import type { Portfolio } from "./types";

export function toPublicPortfolio(portfolio: Portfolio) {
  return {
    person: portfolio.person,
    links: portfolio.links.filter((link) => !link.isPlaceholder),
    education: portfolio.education,
    experience: portfolio.experience,
    projects: portfolio.projects.map((project) => ({
      id: project.id,
      slug: project.slug,
      name: project.name,
      summary: project.summary,
      technologies: project.technologies,
      links: project.links.filter((link) => !link.isPlaceholder),
      status: project.status,
    })),
    resume: portfolio.resume,
  };
}
