import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Compass, Layers3, ShieldCheck, Wrench } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Yuvaraj Pattabi" },
      { name: "description", content: "About Yuvaraj Pattabi: six-plus years across full-stack engineering, distributed systems, and production AI infrastructure." },
      { property: "og:title", content: "About — Yuvaraj Pattabi" },
      { property: "og:description", content: "Engineering approach, experience, principles, and skills." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const principles = [
  { icon: Compass, title: "Start with the boundary", text: "Make ownership, trust, and service responsibilities clear before adding abstractions." },
  { icon: Layers3, title: "Build the whole path", text: "Treat product surfaces, APIs, data, and operations as one experience—not separate handoffs." },
  { icon: ShieldCheck, title: "Make failure legible", text: "Design for useful observability and safe recovery, not only the happy path." },
  { icon: Wrench, title: "Prefer durable choices", text: "Choose tools and patterns that make future changes understandable and reversible." },
];

const skillGroups = [
  { title: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "CSS cascade layers", "Design systems"] },
  { title: "Backend & data", items: ["API design", "Distributed services", "PostgreSQL", "Authentication"] },
  { title: "AI & LLM systems", items: ["LLM routing", "Provider integrations", "BYOK patterns", "Observability"] },
  { title: "Cloud & delivery", items: ["Cloud platforms", "CI/CD", "Monorepos", "Safe migrations"] },
];

const timelineSlots = [
  { period: "Experience 01", company: "Company name · dates to confirm", role: "Role and scope to confirm", prompts: ["Add a shipped platform or system and its users.", "Add a verified reliability, scale, or performance outcome.", "Add a release or migration delivered safely."] },
  { period: "Experience 02", company: "Company name · dates to confirm", role: "Role and scope to confirm", prompts: ["Add the product or service area owned.", "Add a measurable customer or engineering impact.", "Add the cross-functional partners involved."] },
];

function AboutPage() {
  return (
    <main className="page-wrap page-content about-page">
      <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>About</span></div>
      <section className="page-intro about-intro"><p className="eyebrow">ABOUT · ENGINEERING APPROACH</p><h1>Thoughtful software,<br /><span>built for real conditions.</span></h1><p>I’m Yuvaraj Pattabi, a Senior Software &amp; AI Engineer with 6+ years across full-stack products, distributed systems, and production AI infrastructure. I created the Yuva DevLab ecosystem to explore how shared platform foundations can make independent products more coherent.</p><div className="about-intro-note"><span className="status-dot" />Available for senior software and AI engineering roles</div></section>

      <section className="about-principles"><div className="section-heading"><div><p className="eyebrow">ENGINEERING PRINCIPLES</p><h2>Calm systems thinking.</h2></div></div><div className="principle-grid">{principles.map(({ icon: Icon, title, text }, index) => <article className="principle-card" key={title}><span className="principle-index">0{index + 1}</span><Icon size={20} strokeWidth={1.7} /><h3>{title}</h3><p>{text}</p></article>)}</div></section>

      <section className="experience-section"><div className="section-heading"><div><p className="eyebrow">EXPERIENCE</p><h2>A record of work, not assumptions.</h2><p className="section-lede">The source project did not include employer names, dates, or verified role outcomes. These editable slots are intentionally not presented as employment claims.</p></div><span className="timeline-note">DETAILS TO CONFIRM</span></div><div className="timeline-list">{timelineSlots.map((slot, index) => <article className="timeline-entry" key={slot.period}><div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span><i /></div><div className="timeline-content"><div className="timeline-heading"><div><span className="eyebrow">{slot.period}</span><h3>{slot.company}</h3><p>{slot.role}</p></div><span className="timeline-status">Awaiting verified details</span></div><div className="timeline-prompts">{slot.prompts.map((prompt) => <p key={prompt}><span className="list-bullet" />{prompt}</p>)}</div></div></article>)}</div></section>

      <section className="skills-section"><div className="section-heading"><div><p className="eyebrow">SKILLS MATRIX</p><h2>Tools in the system.</h2><p className="section-lede">Grouped from the portfolio brief; add or remove items to match the current résumé.</p></div></div><div className="skills-grid">{skillGroups.map((group) => <article className="skill-group" key={group.title}><h3>{group.title}</h3><div className="tag-list">{group.items.map((skill) => <span className="tech-tag" key={skill}>{skill}</span>)}</div></article>)}</div></section>

      <section className="closing-cta"><div><p className="eyebrow">LET’S TALK</p><h2>Good systems begin with a useful conversation.</h2><p>Share the product, platform, or engineering challenge on your mind.</p></div><Link to="/contact" className="button button-primary">Get in touch <ArrowRight size={16} /></Link></section>
    </main>
  );
}