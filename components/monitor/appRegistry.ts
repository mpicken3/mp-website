export const applicationRegistry = [
  { id: "about", displayName: "About", componentKey: "about" },
  { id: "experience", displayName: "Experience", componentKey: "experience" },
  { id: "projects", displayName: "Projects", componentKey: "projects" },
  { id: "resume", displayName: "Resume", componentKey: "resume" },
  { id: "contact", displayName: "Contact", componentKey: "contact" },
  { id: "terminal", displayName: "Terminal", componentKey: "terminal" },
] as const;

export type ApplicationId = (typeof applicationRegistry)[number]["id"];
export type ApplicationDefinition = (typeof applicationRegistry)[number];

export function getApplication(id: string): ApplicationDefinition | undefined {
  return applicationRegistry.find((application) => application.id === id);
}
