"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Sun,
  Moon,
  Menu,
  X,
  Mail,
  Phone,
  Download,
  ArrowUpRight,
  ArrowDown,
  Sparkles,
  Search,
  Check,
  Copy,
  Briefcase,
  Code2,
  GraduationCap,
  FolderGit2,
  Terminal,
  MapPin,
  ChevronUp,
} from "lucide-react";

import ScrollProgress from "./ScrollProgress";
import SpotlightCard from "./SpotlightCard";
import ProjectModal, { ProjectData } from "./ProjectModal";
import InteractiveHeroCode from "./InteractiveHeroCode";

const navItems = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

const jobs = [
  {
    role: "Frontend Developer",
    company: "Devstree Services Pvt. Ltd.",
    period: "Sep 2025 — Present",
    place: "Ahmedabad, Gujarat",
    points: [
      "Develop and maintain scalable frontend features using Next.js 15, React 19, and TypeScript, focusing on high performance and cross-browser compatibility.",
      "Translate UI/UX wireframes into pixel-perfect, responsive interfaces in close collaboration with product designers.",
      "Architect reusable component libraries with robust state management (Zustand & TanStack Query) to accelerate development speed by 40%.",
    ],
  },
  {
    role: "Junior Frontend Developer",
    company: "Accel Fintech Pvt. Ltd.",
    period: "Jan 2025 — Sep 2025",
    place: "Ahmedabad, Gujarat",
    points: [
      "Built dynamic, data-driven web applications using Next.js for a multi-tenant fintech platform serving high-volume trading users.",
      "Developed the XTrade2 Admin Panel for user roles, membership plans, live notifications, and audit workflows.",
      "Integrated complex RESTful APIs with backend engineers to ensure latency-optimized data synchronization across modules.",
    ],
  },
  {
    role: "Junior Software Associate",
    company: "Techcronus Business Solutions Pvt. Ltd.",
    period: "Aug 2023 — Dec 2024",
    place: "Ahmedabad, Gujarat",
    points: [
      "Delivered responsive, mobile-first React.js interfaces for international enterprise clients.",
      "Contributed to backend REST API development using Node.js and Express.js with MySQL data models.",
    ],
  },
];

const projectsData: ProjectData[] = [
  {
    name: "Devstree Project Management",
    type: "Resource Management & ERP Platform",
    category: "Enterprise",
    stack: "React 19 · TypeScript · Vite · TanStack Query · Zustand · Tailwind CSS · Shadcn UI",
    desc: "Enterprise platform for project tracking, resource allocation, sales pipelines, HR, inventory, and server operations. Includes role-based dashboards and drag-and-drop resource allocation.",
    icon: "▦",
    highlights: [
      "Built complex drag-and-drop Gantt & Kanban resource allocation timelines.",
      "Implemented modular Zustand state slices for instant UI updates across multi-tab dashboards.",
      "Optimized bundle size and render performance using React 19 suspense and lazy loading.",
    ],
  },
  {
    name: "GS Player Admin",
    type: "Android TV Streaming Platform",
    category: "Real-time",
    stack: "Next.js 16 · React 19 · TypeScript · Tailwind CSS · Socket.IO · TanStack Query · ExcelJS",
    desc: "Streaming admin console for real-time stream moderation, remote device termination, and session telemetry. Includes channel management, activation workflows, and bilingual support.",
    icon: "◉",
    highlights: [
      "Integrated WebSocket connections for sub-second remote device signal termination.",
      "Built multi-language i18n support (English & Spanish) with dynamic client localization.",
      "Developed client-side Excel reporting exports handling 50,000+ telemetry rows with zero UI freeze.",
    ],
  },
  {
    name: "XTrade2 Admin Panel",
    type: "Fintech Administration",
    category: "Fintech",
    stack: "Next.js · TypeScript · REST APIs · Tailwind CSS · Chart.js",
    desc: "Admin interface for managing users, membership plans, learning posts, push notifications, and master request approvals or rejections with detailed audit trails.",
    icon: "⌘",
    highlights: [
      "Engineered audit trail history logs with exact diff comparison views.",
      "Designed role-based access permission matrices for granular operational control.",
      "Integrated push notification dispatch wizard with target audience segmentation.",
    ],
  },
  {
    name: "Minemend Admin Panel",
    type: "Operations Dashboard",
    category: "Dashboard",
    stack: "React.js · Node.js · PostgreSQL · Recharts",
    desc: "Dashboard to manage operators, sites, site locations, and job tracking, with role-based access control and real-time data telemetry views.",
    icon: "▤",
    highlights: [
      "Created interactive map location markers and site operator dispatch tracking.",
      "Built live analytics charts for daily extraction output metrics.",
    ],
  },
  {
    name: "SaleswiseB2B",
    type: "Multi-Location Store Management",
    category: "B2B",
    stack: "React.js · REST APIs · Tailwind CSS",
    desc: "Application for managing stores across locations and roles for sales, warehouse, and delivery teams. Modules include customers, product catalog, GRN, and order processing.",
    icon: "⌂",
    highlights: [
      "Designed multi-warehouse inventory sync with real-time stock availability check.",
      "Streamlined Goods Received Note (GRN) workflow for fast warehouse intake.",
    ],
  },
  {
    name: "MetalVyapar",
    type: "B2B E-Commerce Platform",
    category: "Marketplace",
    stack: "Angular · TypeScript · Node.js · MySQL",
    desc: "Marketplace for metal scrap trading supporting buyer, seller, and admin roles, with listing workflows, transaction management, and administrative oversight.",
    icon: "◇",
    highlights: [
      "Implemented bidding and auction negotiation engine for scrap metal deals.",
      "Integrated verified seller badges and administrative approval workflow.",
    ],
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    icon: <Code2 size={20} />,
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design", "Tailwind CSS"],
  },
  {
    title: "Backend & APIs",
    icon: <Terminal size={20} />,
    skills: ["Node.js", "Nest.js", "Express.js", "REST APIs", "Socket.IO"],
  },
  {
    title: "Databases & Architecture",
    icon: <Briefcase size={20} />,
    skills: ["MySQL", "PostgreSQL", "Component-Based Architecture", "State Management"],
  },
  {
    title: "Tools & Libraries",
    icon: <FolderGit2 size={20} />,
    skills: ["Git & GitHub", "TanStack Query", "Zustand", "Shadcn UI", "Radix UI", "Vite", "Webpack"],
  },
];

interface PortfolioProps {
  initialSection?: string;
}

export default function Portfolio({ initialSection }: PortfolioProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(initialSection || "home");
  const [filter, setFilter] = useState("All");
  const [dark, setDark] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const categories = ["All", ...Array.from(new Set(projectsData.map((p) => p.category)))];

  const filteredProjects = projectsData.filter((p) => {
    const matchesCategory = filter === "All" || p.category === filter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.stack.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Navigate cleanly without adding #hash to URL address bar
  const navigateToSection = (sectionId: string) => {
    setMenuOpen(false);
    setActiveSection(sectionId);

    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: "smooth" });
    }

    // Clean URL path update without raw anchor hash
    const path = sectionId === "home" ? "/" : `/${sectionId}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            const path = id === "home" ? "/" : `/${id}`;
            if (window.location.pathname !== path) {
              window.history.replaceState(null, "", path);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("varunsaraswat05@gmail.com");
    setCopiedEmail(true);

    // Trigger celebratory confetti
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.8 },
      colors: ["#9c8cff", "#65d9d0", "#ffffff"],
    });

    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className={dark ? "site-shell" : "site-shell light-mode"}>
      <ScrollProgress />

      {/* Top Navbar */}
      <header className="topbar">
        <button className="brand-btn" onClick={() => navigateToSection("home")}>
          <span className="brand-mark">VS</span>
          <span className="brand-name">
            Varun Saraswat<span className="brand-dot">.</span>
          </span>
        </button>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                className={`nav-link ${isActive ? "active" : ""}`}
                onClick={() => navigateToSection(item.id)}
              >
                {item.label}
                {isActive && <motion.div layoutId="nav-pill" className="nav-active-pill" />}
              </button>
            );
          })}

          <a
            className="nav-resume"
            href="/varun-saraswat.pdf"
            target="_blank"
            rel="noreferrer"
          >
            <span>Resume</span> <ArrowUpRight size={13} />
          </a>

          <button
            className="theme-toggle"
            onClick={() => setDark(!dark)}
            aria-label="Toggle color theme"
            title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="eyebrow">
              <span className="status-dot" /> AVAILABLE FOR OPPORTUNITIES
            </div>
            <p className="intro">Hello, I'm</p>
            <h1>
              Varun <span>Saraswat</span>
            </h1>
            <h2>
              Senior Frontend Developer{" "}
              <span className="muted">| React.js · Next.js · TypeScript</span>
            </h2>
            <p className="hero-description">
              I build responsive, accessible, and high-performance web experiences — from polished design systems to complex enterprise applications.
            </p>

            <div className="hero-actions">
              <button
                className="button primary"
                onClick={() => navigateToSection("projects")}
              >
                <span>Explore my work</span> <ArrowDown size={15} />
              </button>
              <a className="button secondary" href="/varun-saraswat.pdf" download>
                <span>Download resume</span> <Download size={15} />
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPin size={14} className="meta-icon" /> Ahmedabad, Gujarat, India
              </span>
              <button className="email-copy-link" onClick={handleCopyEmail}>
                <Mail size={14} className="meta-icon" /> varunsaraswat05@gmail.com
                {copiedEmail ? <Check size={13} className="check-success" /> : <Copy size={13} />}
              </button>
            </div>
          </motion.div>

          <InteractiveHeroCode />

          <button className="scroll-cue" onClick={() => navigateToSection("about")}>
            SCROLL TO EXPLORE <ArrowDown size={12} />
          </button>
        </section>

        {/* ABOUT SECTION */}
        <section className="section section-wrap" id="about">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-heading">
              <span className="section-index">01 / ABOUT</span>
              <h2>
                A little about <span>me.</span>
              </h2>
            </div>

            <div className="about-grid">
              <div className="about-copy">
                <p className="lead">
                  I’m a results-driven frontend developer with <strong>3.5+ years of experience</strong> architecting high-performance, responsive web applications across fintech, B2B e-commerce, and enterprise domains.
                </p>
                <p>
                  My core strengths center around React.js, Next.js, TypeScript, and modern CSS architecture. I specialize in turning complex Figma designs into pixel-perfect, accessible component libraries and collaborating with cross-functional teams to ship dependable software.
                </p>
                <p>
                  Alongside client-side excellence, I bring solid backend understanding in Node.js, Express.js, PostgreSQL, and REST API design.
                </p>

                <a
                  className="text-link"
                  href="https://www.linkedin.com/in/varun-saraswat-86815a220"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Connect on LinkedIn</span> <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="stats-grid">
                <SpotlightCard className="stat-card">
                  <strong>3.5+</strong>
                  <span>Years of experience</span>
                </SpotlightCard>
                <SpotlightCard className="stat-card">
                  <strong>6+</strong>
                  <span>Featured enterprise projects</span>
                </SpotlightCard>
                <SpotlightCard className="stat-card">
                  <strong>3</strong>
                  <span>Professional tech roles</span>
                </SpotlightCard>
                <SpotlightCard className="stat-card">
                  <strong>100%</strong>
                  <span>Performance & detail focus</span>
                </SpotlightCard>
              </div>
            </div>
          </motion.div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section section-alt" id="experience">
          <div className="section-wrap">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-heading">
                <span className="section-index">02 / EXPERIENCE</span>
                <h2>
                  Where I've <span>worked.</span>
                </h2>
                <p>My professional journey and the products I've helped engineer.</p>
              </div>

              <div className="timeline">
                {jobs.map((job, index) => (
                  <motion.article
                    className="timeline-item"
                    key={job.company}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <div className="timeline-marker">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                    <SpotlightCard className="timeline-card">
                      <div className="job-top">
                        <div>
                          <h3>{job.role}</h3>
                          <h4>{job.company}</h4>
                        </div>
                        <span className="period">{job.period}</span>
                      </div>
                      <p className="job-place">
                        <MapPin size={13} /> {job.place}
                      </p>
                      <ul>
                        {job.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </SpotlightCard>
                  </motion.article>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section section-wrap" id="projects">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-heading">
              <span className="section-index">03 / SELECTED WORK</span>
              <h2>
                Projects I've <span>worked on.</span>
              </h2>
              <p>Explore my featured projects, filter by domain, or click any card for architecture details.</p>
            </div>

            <div className="project-controls">
              <div className="filter-bar" role="group" aria-label="Filter projects">
                {categories.map((cat) => {
                  const count =
                    cat === "All"
                      ? projectsData.length
                      : projectsData.filter((p) => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      className={filter === cat ? "filter-chip selected" : "filter-chip"}
                      onClick={() => setFilter(cat)}
                    >
                      {cat}
                      <span>{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="search-box">
                <Search size={15} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search projects or stack..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search projects"
                />
                {searchQuery && (
                  <button className="clear-search" onClick={() => setSearchQuery("")}>
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            <motion.div className="project-grid" layout>
              <AnimatePresence>
                {filteredProjects.map((project) => (
                  <motion.div
                    key={project.name}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <SpotlightCard
                      className="project-card interactive"
                      onClick={() => setSelectedProject(project)}
                    >
                      <div className="project-card-top">
                        <span className="project-icon">{project.icon}</span>
                        <div className="project-badges">
                          <span className="project-tag">{project.category}</span>
                          <span className="view-detail-hint">
                            Details <ArrowUpRight size={12} />
                          </span>
                        </div>
                      </div>

                      <h3>{project.name}</h3>
                      <h4>{project.type}</h4>
                      <p>{project.desc}</p>

                      <div className="project-stack">
                        {project.stack.split(" · ").map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            <p className="project-count" aria-live="polite">
              Showing {filteredProjects.length} of {projectsData.length} projects
            </p>
          </motion.div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section section-alt" id="skills">
          <div className="section-wrap">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-heading">
                <span className="section-index">04 / TOOLKIT</span>
                <h2>
                  Technologies I <span>work with.</span>
                </h2>
                <p>Technical skills and development methodologies honed through real-world applications.</p>
              </div>

              <div className="skills-grid">
                {skillGroups.map((group, idx) => (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                  >
                    <SpotlightCard className="skill-card">
                      <div className="skill-icon">{group.icon}</div>
                      <h3>{group.title}</h3>
                      <div className="skill-list">
                        {group.skills.map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>

              <div className="soft-skills">
                <span className="soft-title">
                  <Sparkles size={14} /> CORE COMPETENCIES
                </span>
                <p>
                  Cross-functional Team Leadership <b>·</b> Agile Development <b>·</b> UI/UX Optimization <b>·</b> Performance Tuning
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="section section-wrap" id="education">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="section-heading">
              <span className="section-index">05 / EDUCATION</span>
              <h2>
                My <span>education.</span>
              </h2>
            </div>

            <SpotlightCard className="education-card">
              <div className="education-icon">
                <GraduationCap size={24} />
              </div>
              <div>
                <span className="education-period">2019 — 2023</span>
                <h3>Bachelor of Engineering in Information & Technology</h3>
                <p>Vidush Somany Institute of Technology & Research</p>
                <span className="cgpa">
                  CGPA <strong>8.25 / 10</strong>
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="section-index">06 / GET IN TOUCH</span>
              <h2>
                Let's build something<br />
                <span>meaningful together.</span>
              </h2>
              <p>Have a project, opportunity, or just want to connect? My inbox is always open.</p>

              <div className="contact-cta-group">
                <a className="button primary contact-cta" href="mailto:varunsaraswat05@gmail.com">
                  <span>Say hello</span> <ArrowUpRight size={16} />
                </a>

                <button className="button secondary copy-btn-cta" onClick={handleCopyEmail}>
                  {copiedEmail ? (
                    <>
                      <span>Email Copied!</span> <Check size={16} className="check-success" />
                    </>
                  ) : (
                    <>
                      <span>Copy Email</span> <Copy size={16} />
                    </>
                  )}
                </button>
              </div>

              <div className="contact-grid">
                <a href="mailto:varunsaraswat05@gmail.com" className="contact-item">
                  <span className="contact-label">EMAIL</span>
                  <strong>varunsaraswat05@gmail.com</strong>
                  <ArrowUpRight size={16} className="contact-arrow" />
                </a>
                <a href="tel:+918140214768" className="contact-item">
                  <span className="contact-label">PHONE</span>
                  <strong>+91 81402 14768</strong>
                  <ArrowUpRight size={16} className="contact-arrow" />
                </a>
                <a
                  href="https://www.linkedin.com/in/varun-saraswat-86815a220"
                  target="_blank"
                  rel="noreferrer"
                  className="contact-item"
                >
                  <span className="contact-label">LINKEDIN</span>
                  <strong>Connect on LinkedIn</strong>
                  <ArrowUpRight size={16} className="contact-arrow" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <button className="brand-btn" onClick={() => navigateToSection("home")}>
          <span className="brand-mark">VS</span>
          <span className="brand-name">
            Varun Saraswat<span className="brand-dot">.</span>
          </span>
        </button>

        <span>Designed & built with care · © {new Date().getFullYear()} Varun Saraswat</span>

        <button className="back-to-top" onClick={() => navigateToSection("home")}>
          Back to top <ChevronUp size={14} />
        </button>
      </footer>

      {/* Floating Back-To-Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            className="floating-back-to-top"
            onClick={() => navigateToSection("home")}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            aria-label="Back to top"
            title="Back to top"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Email Copy Notification Toast */}
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            className="toast-notification"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
          >
            <Check size={16} className="toast-icon" />
            <span>Email copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
