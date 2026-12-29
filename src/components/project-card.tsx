import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/portfolio-data";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return (
    <article className={`project-card project-card-${index % 4}`}>
      <div className="project-card-top"><span className="category-pill">{project.category}</span><span className="project-number">{project.number} / 05</span></div>
      <Link to="/projects/$slug" params={{ slug: project.slug }} className="project-title-link"><h3>{project.name}</h3><ArrowUpRight size={17} /></Link>
      <p className="project-summary">{project.summary}</p>
      <div className="tag-list">{project.tags.map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}</div>
      <div className="project-card-bottom"><span className="project-link-note">Ecosystem case study</span><Link to="/projects/$slug" params={{ slug: project.slug }} className="case-link">Read case study <ArrowRight size={14} /></Link></div>
    </article>
  );
}