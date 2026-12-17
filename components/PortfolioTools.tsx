"use client";
import { useEffect, useRef, useState } from "react";
import { Command, Moon, Sun, Terminal, X } from "lucide-react";

type Props = { navigate: (section: string) => void; skills: string; projects: string; experience: string; email: string };
export default function PortfolioTools({ navigate, skills, projects, experience, email }: Props) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [panel, setPanel] = useState<"palette" | "terminal" | null>(null);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [lines, setLines] = useState<string[]>(["Welcome to the portfolio terminal. Type help to get started."]);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const saved = localStorage.getItem("portfolio-theme");
      const next = saved === "dark" || saved === "light" ? saved : media.matches ? "dark" : "light";
      setTheme(next); document.documentElement.dataset.theme = next;
    };
    sync(); media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next);
    document.documentElement.dataset.theme = next; setTheme(next);
  }
  function open(next: "palette" | "terminal") {
    if (!dialog.current?.open) trigger.current = document.activeElement as HTMLElement;
    setQuery(""); setIndex(0); setPanel(next);
  }
  function close() { setPanel(null); }
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); open("palette");
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (panel && el) { if (!el.open) el.showModal(); input.current?.focus(); }
    else if (el?.open) { el.close(); trigger.current?.focus(); }
  }, [panel]);
  useEffect(() => { if (output.current) output.current.scrollTop = output.current.scrollHeight; }, [lines, panel]);
  const actions = [
    ...["top","work","about","experience","skills","contact"].map(section => ({
      label: "Go to " + (section === "top" ? "Home" : section), run: () => { close(); navigate(section); }
    })),
    { label: "Open interactive terminal", run: () => open("terminal") },
    { label: "Switch to " + (theme === "dark" ? "light" : "dark") + " mode", run: () => { toggleTheme(); close(); } },
    { label: "Open résumé", run: () => { window.open("/varun-saraswat.pdf", "_blank", "noopener,noreferrer"); close(); } },
    { label: "Copy email", run: async () => { try { await navigator.clipboard.writeText(email); close(); } catch { setQuery(email); } } },
  ].filter(a => a.label.toLowerCase().includes(query.toLowerCase()));
  function execute() {
    const cmd = query.trim().toLowerCase(); if (!cmd) return;
    setQuery("");
    if (cmd === "clear") { setLines([]); return; }
    const responses: Record<string,string> = {
      help: "Commands: help, whoami, skills, projects, experience, contact, hire-me, clear, sudo, theme",
      whoami: "Varun Saraswat — software developer focused on React, Next.js and full-stack applications.",
      skills, projects, experience, contact: email, "hire-me": "Let's talk: " + email,
      sudo: "Nice try. You already have access to everything worth exploring here.",
      theme: "Theme switched."
    };
    if (cmd === "theme") toggleTheme();
    setLines(old => [...old, "> " + query, Object.prototype.hasOwnProperty.call(responses, cmd) ? responses[cmd] : "Unknown command. Type help."].slice(-100));
  }
  return <div className="portfolio-tools">
    <button type="button" className="tool-trigger" onClick={() => open("palette")} aria-label="Open command palette"><Command size={17}/><span>Ctrl K</span></button>
    <button type="button" className="tool-trigger" onClick={() => open("terminal")} aria-label="Open interactive terminal"><Terminal size={18}/></button>
    <button type="button" className="tool-trigger" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>{theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}</button>
    <dialog ref={dialog} className="tool-dialog" aria-label={panel === "terminal" ? "Interactive terminal" : "Command palette"} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="tool-dialog-inner">
        <header><strong>{panel === "terminal" ? "Portfolio terminal" : "Command palette"}</strong><button type="button" onClick={close} aria-label="Close"><X size={20}/></button></header>
        {panel === "terminal" ? <>
          <div className="terminal-output" ref={output} role="log" aria-live="polite">{lines.map((line,i) => <div key={i}>{line}</div>)}</div>
          <form onSubmit={e => { e.preventDefault(); execute(); }}><label htmlFor="terminal-command">$</label><input id="terminal-command" ref={input} value={query} onChange={e => setQuery(e.target.value)} autoComplete="off" placeholder="Type a command"/><button type="submit">Run</button></form>
        </> : <>
          <input ref={input} aria-label="Search commands" placeholder="Search commands…" value={query} onChange={e => { setQuery(e.target.value); setIndex(0); }} onKeyDown={e => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setIndex(i => actions.length ? (i + (e.key === "ArrowDown" ? 1 : -1) + actions.length) % actions.length : 0); }
            if (e.key === "Enter") { e.preventDefault(); actions[index]?.run(); }
          }}/>
          <div className="palette-results">{actions.map((a,i) => <button type="button" key={a.label} data-selected={i === index} onMouseEnter={() => setIndex(i)} onClick={a.run}>{a.label}<span>↵</span></button>)}{!actions.length && <p>No matching commands.</p>}</div>
          <footer>↑ ↓ Navigate · Enter Select · Esc Close</footer>
        </>}
      </div>
    </dialog>
  </div>;
}
