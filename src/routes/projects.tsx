import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { z } from "zod";
import { ProjectCard } from "@/components/project-card";
import { projectCategories, projects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/projects")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({ meta: [{ title: "Projects — Yuvaraj Pattabi" }, { name: "description", content: "Full-stack platforms, AI systems, and shared infrastructure built across the Yuva DevLab ecosystem." }, { property: "og:title", content: "Projects — Yuvaraj Pattabi" }, { property: "og:description", content: "Full-stack platforms, AI systems, and shared infrastructure." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { category } = Route.useSearch();
  const activeCategory = projectCategories.includes(category as (typeof projectCategories)[number]) ? category : "All";
  const visibleProjects = activeCategory === "All" ? projects : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="page-wrap page-content projects-page">
      <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Projects</span></div>
      <section className="page-intro"><p className="eyebrow">A CONNECTED BODY OF WORK</p><h1>Projects &amp; systems.</h1><p>Each product solves its own problem. Shared foundations make the whole ecosystem more coherent.</p></section>
      <div className="projects-toolbar"><div className="filter-tabs" role="group" aria-label="Filter projects by category">{projectCategories.map((item) => <Link key={item} to="/projects" search={item === "All" ? { category: undefined } : { category: item }} className={`filter-tab${activeCategory === item ? " filter-active" : ""}`} aria-current={activeCategory === item ? "page" : undefined}>{item}</Link>)}</div><span className="project-count">{String(visibleProjects.length).padStart(2, "0")} projects</span></div>
      <div className="project-grid all-project-grid">{visibleProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      <section className="projects-endnote"><div><span className="eyebrow">THE CONNECTIVE TISSUE</span><h2>Shared foundations, not shared friction.</h2><p>Identity, design language, and AI access are treated as platform concerns—not repeated project by project.</p></div><Link to="/architecture" className="button button-outline">Explore the architecture <ArrowRight size={15} /></Link></section>
      <div className="project-link-footnote">Individual demo and repository URLs were not included with the source brief; each project’s case study is available here.</div>
    </main>
  );
}