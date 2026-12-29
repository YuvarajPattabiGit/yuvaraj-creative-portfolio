import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects } from "@/lib/portfolio-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yuvaraj Pattabi — Senior Software & AI Engineer" },
      { name: "description", content: "6+ years building full-stack platforms, distributed systems, and production AI infrastructure. Creator of the Yuva DevLab ecosystem." },
      { property: "og:title", content: "Yuvaraj Pattabi — Senior Software & AI Engineer" },
      { property: "og:description", content: "Full-stack platforms, distributed systems, and production AI infrastructure." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const expertise = [
  { icon: Layers3, title: "Full-stack architecture", description: "Product-minded frontend systems and dependable service boundaries, designed to evolve together." },
  { icon: ShieldCheck, title: "Distributed systems & auth", description: "Shared identity, RS256 JWKS SSO, and clear trust boundaries across applications." },
  { icon: Sparkles, title: "AI engineering", description: "Provider-agnostic LLM routing, BYOK patterns, and the observability production systems need." },
  { icon: Check, title: "Cloud & safe delivery", description: "Practical CI/CD, migration discipline, and delivery workflows built to protect existing data." },
];

function HomePage() {
  return (
    <main>
      <section className="home-hero page-wrap">
        <div className="hero-copy">
          <div className="availability"><span className="status-dot" /> Open to Senior Software & AI Engineer roles</div>
          <p className="eyebrow hero-eyebrow">YUVA DEVLAB · ENGINEERING PORTFOLIO</p>
          <h1>Building systems<br /><span>that hold up</span><br />in production.</h1>
          <p className="hero-intro">I’m Yuvaraj Pattabi — a Senior Software &amp; AI Engineer with 6+ years building full-stack platforms, distributed systems, and production AI infrastructure.</p>
          <p className="hero-subline">Creator of the Yuva DevLab ecosystem.</p>
          <div className="hero-actions">
            <Link to="/projects" className="button button-primary">View projects <ArrowRight size={16} /></Link>
            <Link to="/contact" className="button button-quiet">Get in touch <ArrowUpRight size={16} /></Link>
          </div>
          <div className="hero-footnote"><span className="hero-rule" />Thoughtful architecture. Useful software. Safe delivery.</div>
        </div>
        <aside className="systems-card" aria-label="Engineering highlights">
          <div className="systems-card-head"><span className="eyebrow">SYSTEMS, IN PRACTICE</span><span className="system-live"><span className="status-dot" /> Operating view</span></div>
          <div className="systems-orbit" aria-hidden="true"><div className="orbit orbit-outer" /><div className="orbit orbit-inner" /><div className="orbit-core">YD</div><span className="orbit-node node-a">SSO</span><span className="orbit-node node-b">AI</span><span className="orbit-node node-c">DATA</span></div>
          <div className="system-metrics">
            <div className="system-metric"><strong>6<span>+</span></strong><div><b>Years experience</b><small>Engineering in production</small></div></div>
            <div className="system-metric"><strong>5<span>+</span></strong><div><b>Ecosystem apps &amp; packages</b><small>One connected platform</small></div></div>
            <div className="system-metric"><strong className="metric-word">RS256</strong><div><b>JWKS SSO</b><small>Shared identity foundation</small></div></div>
            <div className="system-metric"><strong className="metric-word">1<span>x</span></strong><div><b>Unified AI gateway</b><small>Provider-agnostic routing</small></div></div>
          </div>
          <div className="systems-card-foot"><span>Yuva DevLab ecosystem</span><span>01 — 04</span></div>
        </aside>
      </section>

      <section className="section-block section-lined page-wrap" id="projects">
        <div className="section-heading"><div><p className="eyebrow">SELECTED WORK</p><h2>Built to work together.</h2><p className="section-lede">A small ecosystem of products and infrastructure—designed as one coherent system.</p></div><Link to="/projects" className="text-link">All projects <ArrowUpRight size={16} /></Link></div>
        <div className="project-grid featured-grid">{featuredProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>

      <section className="section-block page-wrap expertise-section">
        <div className="section-heading"><div><p className="eyebrow">HOW I WORK</p><h2>Engineering, end to end.</h2><p className="section-lede">A systems view from product surface to production infrastructure.</p></div></div>
        <div className="expertise-grid">{expertise.map(({ icon: Icon, title, description }, index) => <article className="expertise-card" key={title}><span className="expertise-index">0{index + 1}</span><Icon className="expertise-icon" size={21} strokeWidth={1.7} /><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="signal-band"><div className="page-wrap signal-inner"><div className="signal-label"><span className="signal-mark">/</span><span>Engineering signals</span></div><div className="signal"><strong>6<span>+</span></strong><span>years building<br />software systems</span></div><div className="signal"><strong>05</strong><span>connected apps<br />&amp; packages</span></div><div className="signal"><strong>01</strong><span>unified gateway<br />pattern</span></div><div className="signal signal-plain"><strong>Production</strong><span>is the real<br />design constraint</span></div><ArrowDown className="signal-arrow" size={16} /></div></section>

      <section className="closing-cta page-wrap"><div><p className="eyebrow">NEXT STEP</p><h2>Interested in working together?</h2><p>Let’s talk about the systems you’re building and where I can help.</p></div><div className="closing-actions"><Link to="/contact" className="button button-primary">Contact me <ArrowRight size={16} /></Link><Link to="/architecture" className="button button-outline">Explore architecture <ArrowUpRight size={16} /></Link></div></section>
    </main>
  );
}