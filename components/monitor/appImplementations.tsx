import type { ComponentType } from "react";
import { AboutApp } from "@/components/monitor/AboutApp";
import { ContactApp } from "@/components/monitor/ContactApp";
import { ExperienceApp } from "@/components/monitor/ExperienceApp";
import { ProjectsApp } from "@/components/monitor/ProjectsApp";
import { ResumeApp } from "@/components/monitor/ResumeApp";
import { TerminalApp } from "@/components/monitor/TerminalApp";
import type { ApplicationDefinition } from "@/components/monitor/appRegistry";

export type ApplicationComponent = ComponentType;

export const applicationImplementations: Record<ApplicationDefinition["componentKey"], ApplicationComponent> = {
  about: AboutApp,
  experience: ExperienceApp,
  projects: ProjectsApp,
  resume: ResumeApp,
  contact: ContactApp,
  terminal: TerminalApp,
};
