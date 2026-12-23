import { portfolio } from "@/content/portfolio";

export const profile = {
  ...portfolio.person,
  social: {
    github: portfolio.links.find((link) => link.kind === "github")?.href ?? "",
    linkedin: portfolio.links.find((link) => link.kind === "linkedin")?.href ?? "",
    email: portfolio.links.find((link) => link.kind === "email")?.href.replace("mailto:", "") ?? "",
  },
};