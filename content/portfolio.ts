import type { Portfolio } from "./types";

export const portfolio: Portfolio = {
  status: "provisional",
  person: {
    name: "Criminal Loaf",
    title: "Software Engineer",
    summary:
      "I build reliable, user-focused software with a strong bias toward clean architecture, performance, and thoughtful UX.",
    bio: [
      "I enjoy shipping full-stack web products that combine strong technical execution with distinctive design.",
      "Outside coding, I explore game-inspired interfaces, retro computing aesthetics, and developer tooling.",
    ],
  },
  links: [
    { label: "GitHub", href: "https://github.com/", kind: "github", isPlaceholder: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/", kind: "linkedin", isPlaceholder: true },
    { label: "Email", href: "mailto:hello@example.com", kind: "email", isPlaceholder: true },
  ],
  education: [],
  experience: [],
  projects: [
    {
      id: "retro-portfolio",
      slug: "retro-portfolio",
      name: "Retro Portfolio",
      summary: "Interactive portfolio with typing race and nostalgic UI.",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
      links: [{ label: "Repository", href: "https://github.com/", kind: "github", isPlaceholder: true }],
      status: "provisional",
      isPlaceholder: true,
    },
    {
      id: "typing-engine",
      slug: "typing-engine",
      name: "Typing Engine",
      summary: "Reusable typing test logic with real-time WPM and accuracy tracking.",
      technologies: ["React", "Zustand", "Zod"],
      links: [{ label: "Repository", href: "https://github.com/", kind: "github", isPlaceholder: true }],
      status: "provisional",
      isPlaceholder: true,
    },
  ],
  resume: {
    href: null,
    label: "Resume PDF unavailable",
    isAvailable: false,
  },
};
