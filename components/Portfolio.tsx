"use client";

import { email, projects, experience, tools, education } from "./portfolioData";
import AskVarun from "./AskVarun";
import Link from "next/link";
import PortfolioTools from "./PortfolioTools";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Check, Copy, GitFork, Mail, Menu, X } from "lucide-react";

const navSections = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

function ProjectArtwork({ kind }: { kind: string }) {
  return (
    <div className={`project-art art-${kind}`} aria-hidden="true">
      {kind === "resource" && <div className="mock dashboard-mock"><div className="mock-top"><i/><span>Workspace / Overview</span><b>•••</b></div><div className="mock-body"><div className="mock-sidebar"><i/><i/><i/><i/><i/></div><div className="mock-main"><span className="mock-eyebrow">TEAM CAPACITY</span><div className="mock-heading">Resource planning <small>↗</small></div><div className="mock-stats"><b>24 <small>People</small></b><b>08 <small>Projects</small></b><b>91% <small>Utilization</small></b></div><div className="mock-bars"><span/><span/><span/><span/></div></div></div></div>}
      {kind === "stream" && <div className="stream-ui"><div className="stream-header"><span className="live-dot"/> LIVE MONITOR <b>09:41</b></div><div className="stream-screen"><span className="play-icon">▶</span><div className="stream-lines"><i/><i/><i/></div></div><div className="stream-footer"><span>CONNECTED DEVICES</span><strong>1,248</strong><div className="stream-track"><i/></div></div></div>}
      {kind === "trade" && <div className="trade-ui"><div className="trade-top">XTRADE <span>Overview · Accounts · Activity</span></div><div className="trade-card"><small>TRANSACTION ACTIVITY</small><strong>Monthly overview</strong><div className="trade-chart">{[32,48,41,63,51,72,61,88,76,96,83,100].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div><div className="trade-bottom"><span>Accounts</span><b>Active</b></div></div></div>}
      {kind === "sales" && <div className="sales-ui"><div className="sales-heading">Order management <span>+ New order</span></div><div className="sales-cols"><span>ORDER</span><span>STATUS</span><span>TOTAL</span></div>{[["#SW-2041","Delivered","₹24,600"],["#SW-2042","In transit","₹18,250"],["#SW-2043","Processing","₹32,100"],["#SW-2044","Delivered","₹12,800"]].map((r,i)=><div className="sales-row" key={i}><b>{r[0]}</b><em>{r[1]}</em><strong>{r[2]}</strong></div>)}</div>}
      {kind === "metal" && <div className="metal-ui"><div className="metal-block block-one"/><div className="metal-block block-two"/><div className="metal-block block-three"/><div className="metal-label">METALVYAPAR <span>BUY · SELL · CONNECT</span></div></div>}
      {kind === "mine" && <div className="mine-ui"><div className="mine-top">SITE OPERATIONS <span>● Operational</span></div><div className="mine-map"><div className="map-road one"/><div className="map-road two"/><i className="pin one"/><i className="pin two"/><i className="pin three"/></div><div className="mine-foot"><span>Active locations</span><strong>12</strong><span>Site health</span><strong>Good</strong></div></div>}
    </div>
  );
}

function scrollToSection(section: string, behavior: ScrollBehavior = "auto") {
  document.getElementById(section)?.scrollIntoView({ behavior });
}

function sectionPath(section: string) {
  return section === "intro" || section === "top" ? "/" : `/${section}`;
}

export default function Portfolio({ initialSection }: { initialSection?: string }) {
  const [activeSection, setActiveSection] = useState(initialSection);
  const pendingScroll = useRef(false);
  const scrollTimer = useRef<number | undefined>(undefined);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => scrollToSection(initialSection ?? "top", "instant"));
    return () => cancelAnimationFrame(frame);
  }, [initialSection]);

  useEffect(() => {
    const sections = ["intro", "work", "about", "experience", "skills", "contact"]
      .flatMap((id) => document.getElementById(id) ?? []);
    let frame = 0;

    function updateActiveSection() {
      const start = window.innerHeight * 0.3;
      const atBottom = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
      const current = atBottom ? "contact" : sections.find((section) => section.getBoundingClientRect().bottom > start)?.id;
      if (pendingScroll.current) return;
      setActiveSection(current);
      if (current && window.location.pathname !== sectionPath(current)) {
        window.history.replaceState(null, "", sectionPath(current) + window.location.search + window.location.hash);
      }
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    }

    function finishScroll() {
      pendingScroll.current = false;
      window.clearTimeout(scrollTimer.current);
      scheduleUpdate();
    }

    function restoreSection() {
      const section = window.location.pathname.slice(1) || "top";
      if (!document.getElementById(section)) return;
      finishScroll();
      scrollToSection(section, "instant");
    }

    scheduleUpdate();
    window.addEventListener("scrollend", finishScroll);
    window.addEventListener("popstate", restoreSection);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(scrollTimer.current);
      window.removeEventListener("scrollend", finishScroll);
      window.removeEventListener("popstate", restoreSection);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  function navigateSection(section: string) {
        setMenuOpen(false);
        const path = sectionPath(section);
        if (window.location.pathname !== path) window.history.pushState(null, "", path);
        setActiveSection(section === "top" ? "intro" : section);
        pendingScroll.current = true;
        window.clearTimeout(scrollTimer.current);
        scrollToSection(section);
        scrollTimer.current = window.setTimeout(() => {
          pendingScroll.current = false;
          window.dispatchEvent(new Event("scroll"));
        }, 1500);
  }

  function sectionLink(section: string) {
    return { href: sectionPath(section), scroll: false, onNavigate: (event: { preventDefault: () => void }) => { event.preventDefault(); navigateSection(section); } };
  }

  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${email}`; }
  }

  return <div className="portfolio-shell" id="top">
    <header className="site-header"><div className="container header-inner">
      <Link {...sectionLink("top")} className="wordmark">varun<span className="wordmark-star">✳</span>saraswat<span className="wordmark-period">.</span></Link>
      <nav className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {navSections.map(({ id, label }) => (
          <Link key={id} {...sectionLink(id)} aria-current={activeSection === id ? "location" : undefined}>
            {label}
          </Link>
        ))}
        <a className="nav-resume" href="/varun-saraswat.pdf" target="_blank" rel="noopener noreferrer">Résumé <ArrowUpRight size={15}/></a>
      </nav>
      <PortfolioTools navigate={navigateSection} skills={tools.map(t => t.items).join("\\n")} projects={projects.map(p => p.title).join(", ")} experience={experience.map(e => e.role + " — " + e.company).join("; ")} email={email}/>
      <button className="mobile-menu" type="button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <X size={23}/> : <Menu size={23}/>}</button>
    </div></header>

    <main>
      <section className="hero-section container" id="intro">
        <div className="hero-overline"><span className="availability-dot"/> AVAILABLE FOR NEW OPPORTUNITIES <span className="overline-location">AHMEDABAD, INDIA · OPEN TO RELOCATE</span></div>
        <div className="hero-main"><div className="hero-content">
          <h1>Hi, I&apos;m <em>Varun.</em></h1>
          <p className="hero-description">I&apos;m a software developer in Ahmedabad. I build web apps with React, Next.js and TypeScript.</p>
          <div className="hero-cta"><Link {...sectionLink("work")} className="pill-button primary-button">View my work <ArrowUpRight size={18}/></Link><a href="/varun-saraswat.pdf" target="_blank" rel="noopener noreferrer" className="pill-button outline-button">View résumé <ArrowUpRight size={17}/></a></div>
        </div>
        <div className="hero-visual" aria-hidden="true"><div className="hero-visual-border"><div className="hero-monogram"><span>V</span><span>S</span><i>®</i></div></div><span className="visual-circle circle-one"/><span className="visual-circle circle-two"/></div></div>
      </section>

      <section className="work-section" id="work"><div className="container">
        <div className="section-head"><div><h2>Selected work</h2></div></div>
        <div className="project-list">{projects.slice(0, showAll ? projects.length : 4).map(p=><article className="project-item" key={p.title}>
          <div className="project-image"><ProjectArtwork kind={p.visual}/></div>
          <div className="project-info"><span className="project-sector">{p.sector.toUpperCase()}</span><h3>{p.title}</h3><p className="project-desc">{p.description}</p><p className="project-contribution"><strong>What I worked on:</strong> {p.detail}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div>
        </article>)}</div>
        <button type="button" className="more-work" onClick={()=>setShowAll(v=>!v)}>{showAll ? "Show less work" : "View all projects"} <ArrowRight size={18}/></button>
      </div></section>

      <section className="about-section" id="about"><div className="container about-grid"><div className="about-left"><h2>About me</h2></div><div className="about-right"><p className="about-lead">I&apos;m a software developer with <strong>3+ years of experience</strong> turning product ideas into reliable, easy-to-use web applications.</p><p>My main focus is React, Next.js and TypeScript, with hands-on experience working across Node.js, Express and SQL-backed applications. I enjoy the intersection of clean UI, careful engineering and problems that aren&apos;t obvious at first glance.</p><p>I&apos;ve worked across enterprise tools, fintech, B2B commerce and operational dashboards — learning that the best interface is usually the one that makes complex work feel simple.</p><Link {...sectionLink("contact")} className="underlined-link">Let&apos;s work together <ArrowUpRight size={18}/></Link></div></div></section>

      <section className="experience-section" id="experience"><div className="container"><div className="section-head"><div><h2>Experience</h2></div></div><div className="experience-list">{experience.map((job)=><article className="experience-row" key={job.company}><div><h3>{job.role}</h3><p className="company-name">{job.company}</p><p className="experience-detail">{job.details}</p></div><span className="experience-date">{job.date}</span></article>)}</div></div></section>

      <section className="stack-section" id="skills"><div className="container"><div className="stack-intro"><h2>Skills</h2></div><div className="stack-grid">{tools.map((t)=><div className="stack-group" key={t.group}><span>{t.group}</span><p>{t.items}</p></div>)}</div><div className="education-note"><span>EDUCATION</span><p>{education}</p></div></div></section>

      <section className="contact-section" id="contact"><div className="container"><div className="contact-grid"><div><h2>Contact</h2><p>Whether it&apos;s a new role, a collaboration or a conversation about building something useful — I&apos;d love to hear from you.</p><a href={`mailto:${email}`} className="contact-main-link">Let&apos;s talk <ArrowUpRight size={30}/></a></div><div className="contact-side"><span>REACH OUT DIRECTLY</span><button className="email-copy" type="button" onClick={copyEmail}>{email}{copied ? <Check size={18}/> : <Copy size={18}/>}</button><span className="contact-copy-status" aria-live="polite">{copied ? "Email copied to clipboard" : "Click to copy email"}</span><div className="social-links"><a href="https://github.com/varun019" target="_blank" rel="noopener noreferrer"><GitFork size={18}/> GitHub <ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/in/varun-saraswat-86815a220/" target="_blank" rel="noopener noreferrer"><BriefcaseBusiness size={18}/> LinkedIn <ArrowUpRight size={15}/></a><a href={`mailto:${email}`}><Mail size={18}/> Email <ArrowUpRight size={15}/></a></div></div></div></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><Link {...sectionLink("top")} className="footer-mark">varun✳saraswat.</Link><span>© {new Date().getFullYear()} Varun Saraswat</span><Link {...sectionLink("top")}>Back to top ↑</Link></div></footer>
    <AskVarun />
  </div>;
}
