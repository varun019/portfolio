"use client";

import dynamic from "next/dynamic";
import { ArrowUp, ArrowUpRight, RotateCcw, MessageCircle, X, CodeXml, BriefcaseBusiness, Layers, FolderOpen, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { email } from "./portfolioData";
import styles from "./AskVarun.module.css";

const Markdown = dynamic(() => import("react-markdown"), { loading: () => <span>Formatting reply...</span> });
const prompts = [
  "What are Varun's technical skills?",
  "Tell me about his professional experience.",
  "Does he have full-stack development experience?",
  "What projects has he worked on?",
  "How can I contact him?",
];
const icons = [CodeXml, BriefcaseBusiness, Layers, FolderOpen, Mail];
const links = new Set(["mailto:" + email, "/varun-saraswat.pdf", "https://github.com/varun019", "https://www.linkedin.com/in/varun-saraswat-86815a220/"]);
type Turn = { question: string; answer: string; suggestions?: string[]; complete?: boolean };

function conversation(question: string, previous: Turn[]) {
  // Keep whole successful exchanges within the server's request budget.
  const history = previous.filter(t => t.complete).slice(-10)
    .map(t => ({ question: t.question, answer: t.answer }));
  const encoder = new TextEncoder();
  let body = JSON.stringify({ question, history });
  while (encoder.encode(body).length > 131072 && history.length) {
    history.shift();
    body = JSON.stringify({ question, history });
  }
  return body;
}

export default function AskVarun() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const active = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const follow = useRef(true);

  useEffect(() => () => active.current?.abort(), []);
  useEffect(() => {
    if (open) {
      void import("react-markdown");
      input.current?.focus();
    } else if (launcher.current?.dataset.restore) launcher.current.focus();
  }, [open]);
  useEffect(() => {
    if (log.current && follow.current) log.current.scrollTop = log.current.scrollHeight;
  }, [turns, open, error, busy]);

  function reset() {
    active.current?.abort();
    active.current = null;
    setTurns([]);
    setDraft("");
    setError("");
    setBusy(false);
    input.current?.focus();
  }

  async function ask(question: string, retry = false) {
    if (!question || active.current) return;
    const previous = retry ? turns.slice(0, -1) : turns;
    const controller = new AbortController();
    active.current = controller;
    follow.current = true;
    setBusy(true);
    setError("");
    if (!retry) setDraft("");
    input.current?.focus();
    setTurns([...previous, { question, answer: "" }]);
    let failure = "The connection was interrupted. Check your network and retry.";
    try {
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: conversation(question, previous),
        signal: controller.signal,
      });
      if (response.status === 429 || response.status === 503) {
        const detail = await response.json().catch(() => null);
        if (controller.signal.aborted) return;
        if (detail?.error === "visitor") failure = "This network has reached 15 questions today. Try after midnight Pacific time.";
        else if (detail?.error === "daily") failure = "Today's chat limit has been reached. Try after midnight Pacific time.";
        else if (response.status === 429) failure = "Please wait a minute before asking again.";
        else failure = "Chat is temporarily unavailable. Please try again later.";
      }
      if (response.status === 400 || response.status === 413) failure = "The conversation could not be processed. Try a shorter question or reset the chat.";
      if (!response.ok || !response.body) throw new Error();
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let pending = "";
      let complete = false;
      while (true) {
        const { done, value } = await reader.read();
        if (controller.signal.aborted) return;
        if (done) break;
        const lines = (pending + value).split("\n");
        pending = lines.pop()!;
        for (const line of lines) {
          const event = JSON.parse(line);
          if (event.error) {
            failure = event.error === "quota" ? "Gemini has reached its usage limit. Try again later." :
              event.error === "timeout" ? "Gemini took too long to respond. Please retry." :
              event.error === "configuration" ? "Gemini rejected the server configuration. Please contact Varun." :
              "Gemini couldn't finish this reply. Please retry.";
            throw new Error();
          }
          complete = event.done === true;
          setTurns([...previous, { question, answer: event.answer, suggestions: event.suggestions, complete }]);
        }
      }
      if (!complete) throw new Error();
    } catch {
      if (!controller.signal.aborted) setError(failure);
    } finally {
      if (active.current === controller) {
        active.current = null;
        setBusy(false);
      }
    }
  }

  return <div className={styles.widget} onKeyDown={e => {
    if (e.key === "Escape") setOpen(false);
  }}>
    <button className={styles.launch} ref={launcher} hidden={open} aria-expanded={open}
      onClick={e => { e.currentTarget.dataset.restore = "true"; setOpen(true); }}>
      <MessageCircle size={18}/> Ask Varun AI
    </button>
    {open && <section className={styles.panel} role="dialog" aria-label="Ask Varun AI">
      <header>
        <span className={styles.mark}>VS</span>
        <div><strong>Ask Varun AI</strong><small>Portfolio assistant</small></div>
        {!!turns.length && <button title="New conversation" aria-label="Reset conversation" onClick={reset}><RotateCcw size={17}/></button>}
        <button aria-label="Close chat" onClick={() => setOpen(false)}><X size={20}/></button>
      </header>
      <div className={styles.log} ref={log} role="log" aria-busy={busy} onScroll={e => {
        const el = e.currentTarget;
        follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
      }}>
        {!turns.length && <>
          <h2>What would you like<br/>to know about Varun<span>?</span></h2>
          {prompts.map((q, i) => {
            const Icon = icons[i];
            return <button key={q} onClick={() => ask(q)}><Icon size={17}/>{q}<ArrowUpRight size={15}/></button>;
          })}
        </>}
        {turns.map(({ question, answer, suggestions }, i) => <div key={i} className={styles.turn}>
          <p className={styles.question}>{question}</p>
          {answer && <Markdown skipHtml disallowedElements={["img"]}
            components={{ a: ({ href, children }) => href && links.has(href)
              ? <a href={href} target="_blank" rel="noopener noreferrer">{children}</a> : <>{children}</> }}>
            {answer}
          </Markdown>}
          {i === turns.length - 1 && !!suggestions?.length && <div className={styles.next}>
            <small>Follow up</small>
            {suggestions.map((q, index) => <button key={index} onClick={() => ask(q)}>{q}<ArrowUpRight size={15}/></button>)}
          </div>}
        </div>)}
        {busy && <span role="status" aria-label="Writing reply" className={styles.typing}><i/><i/><i/></span>}
        {error && <div role="alert">{error}
          <button onClick={() => ask(turns[turns.length - 1].question, true)}>Retry <RotateCcw size={14}/></button>
        </div>}
      </div>
      <form onSubmit={e => { e.preventDefault(); void ask(draft.trim()); }}>
        <input ref={input} aria-label="Ask about Varun" placeholder={turns.length ? "Ask a follow-up..." : "Write your question..."} maxLength={500}
          value={draft} onChange={e => setDraft(e.target.value)}/>
        <button aria-label="Send question" disabled={busy || !draft.trim()}><ArrowUp size={19}/></button>
      </form>
      <small>Powered by Gemini · Avoid sharing sensitive details</small>
    </section>}
  </div>;
}
