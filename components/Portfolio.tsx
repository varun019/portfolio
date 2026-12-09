"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Menu, X } from "lucide-react";

const email = "varunsaraswat05@gmail.com";
const projects = [
  {
    number: "01", title: "Resource Management", sector: "Enterprise software", label: "Planning made visible",
    description: "A multi-team workspace for project tracking, resource allocation, HR operations and reporting. Built around complex, role-based workflows.",
    tags: ["React 19", "TypeScript", "Zustand", "TanStack Query"], visual: "resource",
    detail: "Drag-and-drop resource allocation, role-based dashboards, attendance, approvals and project operations.",
  },
  {
    number: "02", title: "GS Player Admin", sector: "Streaming operations", label: "Control in real time",
    description: "An operations console for streaming devices, live sessions and content management, with remote actions and monitoring.",
    tags: ["Next.js", "Socket.IO", "TypeScript", "React"], visual: "stream",
    detail: "Real-time stream moderation, remote device termination, session telemetry and channel management.",
  },
  {
    number: "03", title: "XTrade2 Admin", sector: "Fintech", label: "Clarity for complex operations",
    description: "An administrative experience bringing account management, learning content, member permissions and notifications into one system.",
    tags: ["Next.js", "TypeScript", "REST APIs"], visual: "trade",
    detail: "Member administration, role permissions, notification flows and operational approval workflows.",
  },
  {
    number: "04", title: "SaleswiseB2B", sector: "Commerce & logistics", label: "From order to delivery",
    description: "A B2B store management platform connecting sales, warehouse and delivery processes, including inventory and order fulfilment.",
    tags: ["React", "Node.js", "Express", "MySQL"], visual: "sales",
    detail: "Customer and product management, GRN, multi-role order processing and FIFO inventory workflows.",
  },
  {
    number: "05", title: "MetalVyapar", sector: "B2B marketplace", label: "A marketplace with structure",
    description: "A trading platform for metal scrap with buyer, seller and administrator experiences and structured transaction journeys.",
    tags: ["Next.js", "Node.js", "Express", "MySQL"], visual: "metal",
    detail: "Listings, administrative approvals and buyer–seller transaction workflows.",
  },
  {
    number: "06", title: "MineMend Admin", sector: "Operations", label: "Operational visibility",
    description: "A management dashboard for sites, operators and job progress, designed to make operational information easier to navigate.",
    tags: ["React", "Node.js", "PostgreSQL"], visual: "mine",
    detail: "Operator, site and job tracking screens with role-specific data views.",
  },
];

const experience = [
  { date: "SEP 2025 — NOV 2026", role: "Software Engineer — Frontend", company: "Devstree IT Services", details: "Built enterprise-grade React and Next.js interfaces, reusable components and data-heavy workflows across project management and streaming products." },
  { date: "JAN 2025 — SEP 2025", role: "Frontend Developer", company: "Accel Fintech", details: "Developed the XTrade2 administrative interface for managing users, memberships, learning content and operational workflows." },
  { date: "AUG 2023 — DEC 2024", role: "Junior MERN Stack Developer", company: "Techcronus Business Solutions", details: "Worked on business applications across frontend interfaces and backend API integrations using React, Node.js, Express and MySQL." },
];

const tools = [
  { group: "The interface", items: "React.js, Next.js, TypeScript, JavaScript, HTML & CSS, Tailwind CSS" },
  { group: "The application", items: "Node.js, Express.js, REST APIs, MySQL, MongoDB, PostgreSQL" },
  { group: "The workflow", items: "TanStack Query, Zustand, Git, GitHub, Postman, Vite, Shadcn UI" },
];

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

export default function Portfolio({ initialSection }: { initialSection?: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!initialSection) return;
    const frame = requestAnimationFrame(() => document.getElementById(initialSection)?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [initialSection]);

  async function copyEmail() {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 2200); }
    catch { window.location.href = `mailto:${email}`; }
  }

  return <div className="portfolio-shell" id="top">
    <header className="site-header"><div className="container header-inner">
      <a href="/#top" className="wordmark" onClick={() => setMenuOpen(false)}>varun<span className="wordmark-star">✳</span>saraswat<span className="wordmark-period">.</span></a>
      <nav className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
        <a href="/#work" onClick={() => setMenuOpen(false)}>Work</a>
        <a href="/#about" onClick={() => setMenuOpen(false)}>About</a>
        <a href="/#experience" onClick={() => setMenuOpen(false)}>Experience</a>
        <a href="/#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        <a className="nav-resume" href="/varun-saraswat.pdf" target="_blank" rel="noopener noreferrer">Résumé <ArrowUpRight size={15}/></a>
      </nav>
      <button className="mobile-menu" type="button" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <X size={23}/> : <Menu size={23}/>}</button>
    </div></header>

    <main>
      <section className="hero-section container">
        <div className="hero-overline"><span className="availability-dot"/> AVAILABLE FOR NEW OPPORTUNITIES <span className="overline-location">AHMEDABAD, INDIA · OPEN TO RELOCATE</span></div>
        <div className="hero-main"><div className="hero-content">
          <span className="hero-kicker">HELLO, I'M VARUN — A SOFTWARE DEVELOPER</span>
          <h1>Building digital<br/>things that <em>work.</em></h1>
          <p className="hero-description">I design and develop thoughtful web experiences — from intuitive interfaces to the complex systems behind them.</p>
          <div className="hero-cta"><a href="/#work" className="pill-button primary-button">Explore selected work <ArrowUpRight size={18}/></a><a href="/varun-saraswat.pdf" target="_blank" rel="noopener noreferrer" className="pill-button outline-button">View résumé <ArrowUpRight size={17}/></a></div>
        </div>
        <div className="hero-visual"><div className="hero-visual-border"><div className="hero-monogram"><span>V</span><span>S</span><i>®</i></div><div className="visual-foot"><span>DESIGN-LED DEVELOPMENT</span><span>01 / 06</span></div></div><span className="visual-circle circle-one"/><span className="visual-circle circle-two"/></div></div>
        <div className="hero-bottom"><span>FRONTEND FOCUS. FULL-STACK THINKING.</span><a href="/#work">SCROLL TO EXPLORE <ArrowDown size={15}/></a></div>
      </section>

      <section className="work-section" id="work"><div className="container">
        <div className="section-head"><div><div className="eyebrow"><span>01 / PORTFOLIO</span> <i/></div><h2>Selected <em>work.</em></h2></div><p>Real products. Complex problems. Practical solutions.<br/>A selection of projects I&apos;ve helped build.</p></div>
        <div className="project-list">{projects.slice(0, showAll ? projects.length : 4).map(p=><article className="project-item" key={p.title}>
          <div className="project-image"><ProjectArtwork kind={p.visual}/><span className="project-counter">{p.number} / 06</span></div>
          <div className="project-info"><span className="project-sector">{p.sector.toUpperCase()}</span><h3>{p.title}</h3><p className="project-label">{p.label}</p><p className="project-desc">{p.description}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div><details className="project-details"><summary>What I worked on <ArrowUpRight size={16}/></summary><p>{p.detail}</p></details></div>
        </article>)}</div>
        <button type="button" className="more-work" onClick={()=>setShowAll(v=>!v)}>{showAll ? "Show less work" : "View all projects"} <ArrowRight size={18}/></button>
      </div></section>

      <section className="about-section" id="about"><div className="container about-grid"><div className="about-left"><div className="eyebrow"><span>02 / A LITTLE ABOUT ME</span><i/></div><h2>Curious by nature.<br/><em>Developer by craft.</em></h2><div className="about-stamp"><span>V / S</span><small>THOUGHTFUL CODE<br/>EVERY DAY</small></div></div><div className="about-right"><p className="about-lead">I&apos;m a software developer with <strong>3+ years of experience</strong> turning product ideas into reliable, easy-to-use web applications.</p><p>My main focus is React, Next.js and TypeScript, with hands-on experience working across Node.js, Express and SQL-backed applications. I enjoy the intersection of clean UI, careful engineering and problems that aren&apos;t obvious at first glance.</p><p>I&apos;ve worked across enterprise tools, fintech, B2B commerce and operational dashboards — learning that the best interface is usually the one that makes complex work feel simple.</p><a href="/#contact" className="underlined-link">Let&apos;s work together <ArrowUpRight size={18}/></a></div></div></section>

      <section className="experience-section" id="experience"><div className="container"><div className="section-head"><div><div className="eyebrow"><span>03 / THE JOURNEY</span><i/></div><h2>Where I&apos;ve <em>been.</em></h2></div><p>A bit of background on the teams and<br/>products that shaped my work.</p></div><div className="experience-list">{experience.map((job,i)=><article className="experience-row" key={job.company}><span className="experience-index">0{i+1}</span><div><h3>{job.role}</h3><p className="company-name">{job.company}</p><p className="experience-detail">{job.details}</p></div><span className="experience-date">{job.date}</span></article>)}</div></div></section>

      <section className="stack-section" id="skills"><div className="container"><div className="eyebrow"><span>04 / HOW I BUILD</span><i/></div><div className="stack-intro"><h2>Tools of <em>the trade.</em></h2><p>Technology is the toolkit, not the headline. These are the tools I reach for to build products that last.</p></div><div className="stack-grid">{tools.map((t,i)=><div className="stack-group" key={t.group}><span>0{i+1} — {t.group}</span><p>{t.items}</p></div>)}</div><div className="education-note"><span>EDUCATION</span><p>B.E. in Information Technology · Vidush Somany Institute of Technology & Research · 2019–2023</p></div></div></section>

      <section className="contact-section" id="contact"><div className="container"><div className="eyebrow contact-eyebrow"><span>05 / SAY HELLO</span><i/></div><div className="contact-grid"><div><h2>Have something<br/><em>in mind?</em></h2><p>Whether it&apos;s a new role, a collaboration or a conversation about building something useful — I&apos;d love to hear from you.</p><a href={`mailto:${email}`} className="contact-main-link">Let&apos;s talk <ArrowUpRight size={30}/></a></div><div className="contact-side"><span>REACH OUT DIRECTLY</span><button className="email-copy" type="button" onClick={copyEmail}>{email}{copied ? <Check size={18}/> : <Copy size={18}/>}</button><span className="contact-copy-status" aria-live="polite">{copied ? "Email copied to clipboard" : "Click to copy email"}</span><div className="social-links"><a href="https://github.com/varun019" target="_blank" rel="noopener noreferrer"><Github size={18}/> GitHub <ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/in/varun-saraswat-86815a220/" target="_blank" rel="noopener noreferrer"><Linkedin size={18}/> LinkedIn <ArrowUpRight size={15}/></a><a href={`mailto:${email}`}><Mail size={18}/> Email <ArrowUpRight size={15}/></a></div></div></div></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-inner"><a href="/#top" className="footer-mark">varun✳saraswat.</a><span>© {new Date().getFullYear()} Varun Saraswat. Made with intention.</span><a href="/#top">Back to top ↑</a></div></footer>
  </div>;
}
