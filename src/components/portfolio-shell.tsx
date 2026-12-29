import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Menu, Moon, Sun, X } from "lucide-react";

const navItems = [
  { label: "Home", to: "/" as const },
  { label: "Projects", to: "/projects" as const },
  { label: "Architecture", to: "/architecture" as const },
  { label: "About", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteHeader() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const isDark = window.localStorage.getItem("yuvaraj-theme") === "dark";
    document.documentElement.classList.toggle("dark", isDark);
    setDark(isDark);
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      window.localStorage.setItem("yuvaraj-theme", nextDark ? "dark" : "light");
    } catch {
      // Theme switching remains available when the browser blocks storage.
    }
  };

  return (
    <header className="site-header" id="top">
      <div className="header-inner page-wrap">
        <Link to="/" className="brand-lockup" aria-label="Yuvaraj Pattabi home" onClick={() => setMenuOpen(false)}>
          <span className="brand-monogram">YP</span>
          <span className="brand-name">Yuvaraj Pattabi<span className="brand-role">Software &amp; AI Engineer</span></span>
        </Link>
        <nav className={`desktop-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => <Link key={item.label} to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button type="button" className="theme-toggle" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={toggleTheme}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>
          <Link className="resume-link" to="/contact">Resume on request <ArrowUpRight size={14} /></Link>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-wrap footer-main">
        <div className="footer-intro"><Link to="/" className="footer-brand">Yuvaraj Pattabi<span>Senior Software &amp; AI Engineer</span></Link><p>Thoughtful systems for products that matter.</p></div>
        <div className="footer-nav"><span className="eyebrow">EXPLORE</span><div><Link to="/projects">Projects</Link><Link to="/architecture">Architecture</Link><Link to="/about">About</Link><Link to="/contact">Contact</Link></div></div>
        <div className="footer-connect"><span className="eyebrow">CONNECT</span><div className="footer-social"><a href="https://github.com/yuvadevlab" target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={17} />GitHub <ArrowUpRight size={13} /></a><span className="social-unavailable" title="LinkedIn profile URL was not included"><Linkedin size={17} />LinkedIn link needed</span><a href="mailto:yuva.devlab@gmail.com" aria-label="Email Yuvaraj">yuva.devlab@gmail.com <ArrowUpRight size={14} /></a></div></div>
      </div>
      <div className="page-wrap footer-bottom"><span>© {new Date().getFullYear()} Yuvaraj Pattabi</span><span>Designed for clarity. Built for the long run.</span><a className="back-top" href="#top">Back to top ↑</a></div>
    </footer>
  );
}