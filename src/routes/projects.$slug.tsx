import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { projects } from "@/lib/portfolio-data";

const caseStudyContent: Record<string, { role: string; stack: string; problem: string; constraints: string[]; decisions: string[]; outcomes: string[] }> = {
  "devlab-portal": {
    role: "Platform architecture · Identity · Control plane",
    stack: "RS256 · JWKS · SSO · Access management",
    problem: "A growing family of apps needs one trusted way to establish identity and coordinate access. Building sign-in and control workflows separately would multiply complexity and leave each product with its own security boundary.",
    constraints: ["Serve multiple apps from one shared identity foundation.", "Keep public-key verification independently discoverable through JWKS.", "Make access requests and app-level controls part of the same operating model."],
    decisions: ["Use RS256-signed tokens so services can verify identity without sharing a signing secret.", "Centralize app registration and access management in one portal.", "Treat shared auth packages as platform primitives for the wider ecosystem."],
    outcomes: ["Centralized RS256 JWKS SSO across the ecosystem.", "A multi-app control plane with access-request management.", "A reusable identity foundation for downstream products."],
  },
  "devlab-ai-studio": { role: "AI platform · Gateway · Observability", stack: "Unified AI Gateway · Multi-provider LLMs · BYOK", problem: "Product teams need access to multiple model providers without rebuilding routing, credential handling, and observability in each app.", constraints: ["Keep provider choices behind a consistent gateway surface.", "Support customer-provided keys with encrypted BYOK handling.", "Make routed requests observable across the shared platform."], decisions: ["Route provider requests through a unified AI Gateway on :8002.", "Separate application integrations from provider-specific differences.", "Treat secure key handling and request observability as first-class system concerns."], outcomes: ["One consistent gateway for multi-provider LLM routing.", "An encrypted BYOK path for provider credentials.", "Shared observability for AI requests." ] },
  "fin-ai": { role: "Full-stack product · AI · Analytics", stack: "Personal finance · Forecasting · Multi-service backend", problem: "Personal finance insights need more than a static dashboard: forecasting and analytics need to connect with the services that support the product.", constraints: ["Keep financial context organized across service boundaries.", "Make forecasts and analytics useful as part of a cohesive product.", "Allow the platform to grow without coupling every capability together."], decisions: ["Shape the product around finance workflows and decision support.", "Separate backend responsibilities across services.", "Bring AI-powered forecasting and analytics into the user experience."], outcomes: ["An AI-powered personal finance platform.", "Forecasting and analytics as core product capabilities.", "A multi-service backend supporting the product." ] },
  "quant-ai": { role: "Full-stack product · Quant research · Python services", stack: "Next.js · API · Python prediction engine :8003", problem: "Quantitative research needs a connected workflow from a web-facing product to APIs and a dedicated Python engine for prediction work.", constraints: ["Keep the research interface distinct from the compute engine.", "Connect the product to its engine through a defined API surface.", "Support quantitative exploration and prediction as related capabilities."], decisions: ["Use a Next.js web app for the product surface.", "Keep an API boundary between the web experience and prediction engine.", "Run the Python quant engine on :8003 as a separate system."], outcomes: ["A connected web, API, and Python-engine architecture.", "A platform for quantitative research and prediction.", "A distinct service boundary around the quant engine." ] },
  "devlab-shared": { role: "Platform packages · Design system · Shared auth", stack: "Design tokens · Auth client/server · Agent UI", problem: "As multiple apps evolve, repeated UI and identity primitives drift. Shared packages let individual products move faster while keeping the ecosystem consistent.", constraints: ["Share foundations without erasing each product's boundaries.", "Keep visual tokens and shared UI patterns consistent.", "Provide auth helpers for both client and server contexts."], decisions: ["Separate reusable design-system assets from individual apps.", "Package tokens, auth-client, auth-server, and agent-ui for reuse.", "Treat shared packages as explicit platform infrastructure."], outcomes: ["A shared design system and token foundation.", "Reusable client/server auth packages.", "Common agent UI components across the ecosystem." ] },
};

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => {
    const title = loaderData ? `${loaderData.name} — Case Study` : "Project case study — Yuvaraj Pattabi";
    const description = loaderData?.detail ?? "A systems-oriented engineering case study from the Yuva DevLab ecosystem.";
    return { meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "article" }, { name: "twitter:card", content: "summary_large_image" }] };
  },
  component: CaseStudyPage,
  notFoundComponent: () => <div className="page-wrap not-found"><h1>Project not found.</h1><Link to="/projects" className="text-link">Back to projects <ArrowRight size={15} /></Link></div>,
});

function CaseStudyPage() {
  const project = Route.useLoaderData();
  const narrative = caseStudyContent[project.slug];
  if (!narrative) return <div className="page-wrap not-found"><h1>Case study coming soon.</h1><Link to="/projects" className="text-link">Back to projects <ArrowRight size={15} /></Link></div>;
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="page-wrap page-content case-study-page">
      <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><Link to="/projects">Projects</Link><span>/</span><span>{project.name}</span></div>
      <section className="case-hero"><span className="category-pill">{project.category} · Case study</span><p className="eyebrow case-index">PROJECT {project.number} / 05</p><h1>{project.name}</h1><p className="case-summary">{project.detail}</p><div className="case-meta"><div><span>ROLE / FOCUS</span><strong>{narrative.role}</strong></div><div><span>STACK / SYSTEMS</span><strong>{narrative.stack}</strong></div></div><div className="case-actions"><Link className="button button-primary" to="/architecture">View ecosystem architecture <ArrowUpRight size={15} /></Link><span className="case-link-note">Live demo and project repository URLs were not supplied.</span></div></section>
      <section className="case-section"><div className="case-section-label"><span>01</span><span>Problem</span></div><div className="case-section-body"><h2>The system needed a better boundary.</h2><p>{narrative.problem}</p></div></section>
      <section className="case-section"><div className="case-section-label"><span>02</span><span>Constraints</span></div><div className="case-section-body"><h2>What had to stay true.</h2><ul className="case-list">{narrative.constraints.map((item) => <li key={item}><span className="list-bullet" />{item}</li>)}</ul></div></section>
      <section className="case-section"><div className="case-section-label"><span>03</span><span>Architecture</span></div><div className="case-section-body"><h2>One platform. Clear responsibilities.</h2><div className="case-diagram"><div className="diagram-node diagram-client"><span>APPLICATION</span><strong>{project.name}</strong><small>Product surface</small></div><div className="diagram-connector"><span>signed request</span><i /></div><div className="diagram-node diagram-platform"><span>SHARED PLATFORM</span><strong>{project.slug === "devlab-portal" ? "devlab-portal" : "devlab-ai-studio"}</strong><small>{project.slug === "devlab-portal" ? "RS256 · JWKS · SSO" : "Gateway · provider routing"}</small></div><div className="diagram-connector"><span>verified / routed</span><i /></div><div className="diagram-node diagram-service"><span>SERVICE LAYER</span><strong>{project.slug === "quant-ai" ? "quant-engine :8003" : "devlab-shared"}</strong><small>Reusable, independent services</small></div></div><p className="diagram-caption">A simplified view of the system boundary described in this case study.</p></div></section>
      <section className="case-section"><div className="case-section-label"><span>04</span><span>Decisions</span></div><div className="case-section-body"><h2>Key trade-offs &amp; decisions.</h2><div className="decision-list">{narrative.decisions.map((item, index) => <article key={item}><span>0{index + 1}</span><p>{item}</p></article>)}</div></div></section>
      <section className="case-section"><div className="case-section-label"><span>05</span><span>Outcomes</span></div><div className="case-section-body"><h2>What the architecture enables.</h2><ul className="case-list outcome-list">{narrative.outcomes.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul></div></section>
      {nextProject ? <Link to="/projects/$slug" params={{ slug: nextProject.slug }} className="next-project"><div><span className="eyebrow">NEXT PROJECT · {nextProject.number}</span><strong>{nextProject.name}</strong></div><ArrowRight size={20} /></Link> : null}
      <Link to="/projects" className="case-back"><ArrowLeft size={15} /> All projects</Link>
    </main>
  );
}