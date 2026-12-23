export type Link = {
  label: string;
  href: string;
  kind: "github" | "linkedin" | "email" | "live" | "resume" | "other";
  isPlaceholder?: boolean;
};

export type Person = {
  name: string;
  title: string;
  summary: string;
  bio: string[];
};

export type Experience = {
  id: string;
  organization: string;
  title: string;
  start: string;
  end?: string;
  location?: string;
  summary: string;
  highlights?: string[];
  technologies?: string[];
  links?: Link[];
  isPlaceholder?: boolean;
};

export type Project = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description?: string;
  technologies: string[];
  links: Link[];
  status?: string;
  isPlaceholder?: boolean;
};

export type ResumeMetadata = {
  href: string | null;
  label: string;
  isAvailable: boolean;
};

export type Portfolio = {
  status: "provisional" | "ready";
  person: Person;
  links: Link[];
  education: string[];
  experience: Experience[];
  projects: Project[];
  resume: ResumeMetadata;
};
