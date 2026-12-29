import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Boxes, BrainCircuit, LockKeyhole, Workflow } from "lucide-react";

export const Route = createFileRoute("/architecture")({
  head: () => ({
    meta: [
      { title: "Architecture — Yuvaraj Pattabi" },
      { name: "description", content: "A systems view of the Yuva DevLab ecosystem: shared identity, a unified AI gateway, product services, and reusable packages." },
      { property: "og:title", content: "Architecture — Yuvaraj Pattabi" },
      { property: "og:description", content: "How identity, AI infrastructure, products, and shared packages connect." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArchitecturePage,
});

const pillars = [
  { icon: LockKeyhole, index: "01", title: "Centralized RS256 identity", body: "A portal, JWKS discovery, and shared client/server packages create one verifiable identity boundary across the ecosystem." },
  { icon: BrainCircuit, index: "02", title: "One AI gateway pattern", body: "Provider-specific LLM requests sit behind a shared gateway, with routing, BYOK handling, and observability in one place." },
  { icon: Boxes, index: "03", title: "Shared design foundations", body: "Pure CSS cascade layers and shared tokens let products keep their own surfaces without drifting from the system." },
  { icon: Workflow, index: "04", title: "Safe delivery by default", body: "Dynamic monorepo CI/CD and migration discipline support steady releases while protecting existing data." },
];

function ArchitecturePage() {
  return (
    <main className="page-wrap page-content architecture-page">
      <div className="breadcrumb"><Link to="/">Home</Link><span>/</span><span>Architecture</span></div>
      <section className="page-intro architecture-intro"><p className="eyebrow">SYSTEMS VIEW · YUVA DEVLAB</p><h1>One ecosystem.<br /><span>Clear boundaries.</span></h1><p>Products can move independently when identity, model access, and shared foundations have deliberate ownership.</p></section>

      <section className="topology-section" aria-labelledby="topology-title">
        <div className="section-heading"><div><p className="eyebrow">ECOSYSTEM TOPOLOGY</p><h2 id="topology-title">Shared control. Independent products.</h2><p className="section-lede">Select a node to open its case study. Arrows describe the platform relationships at a high level.</p></div><span className="topology-stamp">YD / SYSTEM MAP</span></div>
        <div className="topology-frame">
          <div className="topology-layer topology-layer-control"><span className="topology-layer-label">IDENTITY &amp; ACCESS</span><Link className="topology-node topology-node-primary" to="/projects/$slug" params={{ slug: "devlab-portal" }}><span className="topology-node-icon"><LockKeyhole size={17} /></span><span><strong>devlab-portal</strong><small>RS256 · JWKS · SSO</small></span><ArrowUpRight size={15} /></Link></div>
          <div className="topology-connector"><span>verified identity</span><i /><ArrowDown size={15} /></div>
          <div className="topology-layer topology-layer-gateway"><span className="topology-layer-label">MODEL ACCESS</span><Link className="topology-node topology-node-gateway" to="/projects/$slug" params={{ slug: "devlab-ai-studio" }}><span className="topology-node-icon"><BrainCircuit size={17} /></span><span><strong>devlab-ai-studio</strong><small>Unified AI Gateway · :8002</small></span><ArrowUpRight size={15} /></Link></div>
          <div className="topology-connector topology-connector-branch"><span>routed requests</span><i /><ArrowDown size={15} /></div>
          <div className="topology-products">
            <Link className="topology-node" to="/projects/$slug" params={{ slug: "fin-ai" }}><span className="topology-node-icon"><span className="node-monogram">F</span></span><span><strong>fin-ai</strong><small>Forecasting · analytics · services</small></span><ArrowUpRight size={15} /></Link>
            <Link className="topology-node" to="/projects/$slug" params={{ slug: "quant-ai" }}><span className="topology-node-icon"><span className="node-monogram">Q</span></span><span><strong>quant-ai</strong><small>Next.js · API · Python :8003</small></span><ArrowUpRight size={15} /></Link>
          </div>
          <div className="topology-shared"><div className="shared-line" /><Link className="shared-package-node" to="/projects/$slug" params={{ slug: "devlab-shared" }}><span className="topology-node-icon"><Boxes size={17} /></span><span><small>REUSED BY PRODUCTS</small><strong>devlab-shared</strong><em>Tokens · auth client/server · agent UI</em></span><ArrowUpRight size={15} /></Link></div>
          <div className="topology-caption"><span className="status-dot" /> Conceptual system map <span>·</span> not a live service-health monitor</div>
        </div>
      </section>

      <section className="section-block architecture-pillars"><div className="section-heading"><div><p className="eyebrow">DESIGN PRINCIPLES</p><h2>Architecture is a set of promises.</h2><p className="section-lede">These are the constraints the platform is designed to keep true as it grows.</p></div></div><div className="pillar-grid">{pillars.map(({ icon: Icon, index, title, body }) => <article className="pillar-card" key={index}><div className="pillar-top"><span>{index}</span><Icon size={20} strokeWidth={1.7} /></div><h3>{title}</h3><p>{body}</p></article>)}</div></section>

      <section className="architecture-cta"><div><p className="eyebrow">FROM SYSTEMS TO PRODUCT</p><h2>Explore the work behind the map.</h2></div><Link to="/projects" className="button button-primary">Browse project studies <ArrowRight size={16} /></Link></section>
    </main>
  );
}