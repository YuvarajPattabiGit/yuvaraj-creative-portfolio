export type ProjectCategory = "Platform" | "AI Systems" | "Full-Stack" | "Packages";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  summary: string;
  tags: string[];
  number: string;
  detail: string;
};

export const projects: Project[] = [
  { slug: "devlab-portal", name: "devlab-portal", category: "Platform", summary: "A shared identity and control plane for the Yuva DevLab ecosystem.", tags: ["RS256 JWKS", "SSO", "Access requests", "Control plane"], number: "01", detail: "Centralized RS256 JWKS SSO, multi-app control plane, and access-request management." },
  { slug: "devlab-ai-studio", name: "devlab-ai-studio", category: "AI Systems", summary: "A unified gateway that makes multi-provider AI routing observable and consistent.", tags: ["AI Gateway :8002", "LLM routing", "BYOK", "Observability"], number: "02", detail: "Unified AI Gateway (:8002), multi-provider LLM routing, BYOK encryption, and observability." },
  { slug: "fin-ai", name: "fin-ai", category: "Full-Stack", summary: "Personal finance tools pairing forecasting and analytics with a multi-service backend.", tags: ["Forecasting", "Analytics", "Full-stack", "Services"], number: "03", detail: "AI-powered personal finance platform with forecasting, analytics, and multi-service backend." },
  { slug: "quant-ai", name: "quant-ai", category: "AI Systems", summary: "A research platform connecting a web experience, API, and Python prediction engine.", tags: ["Next.js", "API", "Python", "Engine :8003"], number: "04", detail: "Quantitative research & prediction platform with Next.js web, API, and Python engine (:8003)." },
  { slug: "devlab-shared", name: "devlab-shared", category: "Packages", summary: "Shared foundations that keep design, identity, and agent experiences consistent.", tags: ["Design system", "Tokens", "Auth client/server", "Agent UI"], number: "05", detail: "Shared design system, tokens, auth-client, auth-server, and agent-ui packages." },
];

export const featuredProjects = projects.slice(0, 4);
export const projectCategories = ["All", "Platform", "AI Systems", "Full-Stack", "Packages"] as const;