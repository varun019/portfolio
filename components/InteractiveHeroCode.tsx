"use client";

import React, { useState } from "react";
import { Copy, Check, FileCode, Terminal, Layers } from "lucide-react";

const codeTabs = [
  {
    id: "varun.tsx",
    label: "varun.tsx",
    icon: <FileCode size={13} />,
    lines: [
      { num: "01", content: <><b>const</b> developer = &#123;</> },
      { num: "02", content: <>&nbsp;&nbsp;name: <em className="str">&quot;Varun Saraswat&quot;</em>,</> },
      { num: "03", content: <>&nbsp;&nbsp;title: <em className="str">&quot;Frontend Developer&quot;</em>,</> },
      { num: "04", content: <>&nbsp;&nbsp;exp: <span className="num">3.5</span> <span className="cmt">{"// Years of professional excellence"}</span></> },
      { num: "05", content: <>&nbsp;&nbsp;stack: [</> },
      { num: "06", content: <>&nbsp;&nbsp;&nbsp;&nbsp;<em className="str">&quot;React.js&quot;</em>, <em className="str">&quot;Next.js&quot;</em>,</> },
      { num: "07", content: <>&nbsp;&nbsp;&nbsp;&nbsp;<em className="str">&quot;TypeScript&quot;</em>, <em className="str">&quot;Tailwind&quot;</em></> },
      { num: "08", content: <>&nbsp;&nbsp;],</> },
      { num: "09", content: <>&nbsp;&nbsp;status: <strong className="highlight">&quot;Ready for Impact&quot;</strong></> },
      { num: "10", content: <>&#125;;</> },
    ],
    rawText: `const developer = {
  name: "Varun Saraswat",
  title: "Frontend Developer",
  exp: 3.5, // Years of professional excellence
  stack: ["React.js", "Next.js", "TypeScript", "Tailwind"],
  status: "Ready for Impact"
};`,
  },
  {
    id: "skills.config.ts",
    label: "skills.config.ts",
    icon: <Terminal size={13} />,
    lines: [
      { num: "01", content: <><b>export const</b> capabilities = &#123;</> },
      { num: "02", content: <>&nbsp;&nbsp;architecture: <em className="str">&quot;Component-Driven&quot;</em>,</> },
      { num: "03", content: <>&nbsp;&nbsp;state: [<em className="str">&quot;Zustand&quot;</em>, <em className="str">&quot;TanStack Query&quot;</em>],</> },
      { num: "04", content: <>&nbsp;&nbsp;styling: [<em className="str">&quot;Tailwind CSS&quot;</em>, <em className="str">&quot;CSS3&quot;</em>],</> },
      { num: "05", content: <>&nbsp;&nbsp;quality: <strong className="highlight">&quot;100% Responsive & Performant&quot;</strong></> },
      { num: "06", content: <>&#125;;</> },
    ],
    rawText: `export const capabilities = {
  architecture: "Component-Driven",
  state: ["Zustand", "TanStack Query"],
  styling: ["Tailwind CSS", "CSS3"],
  quality: "100% Responsive & Performant"
};`,
  },
  {
    id: "experience.json",
    label: "experience.json",
    icon: <Layers size={13} />,
    lines: [
      { num: "01", content: <>&#123;</> },
      { num: "02", content: <>&nbsp;&nbsp;<em className="str">&quot;currentCompany&quot;</em>: <strong className="highlight">&quot;Devstree Services&quot;</strong>,</> },
      { num: "03", content: <>&nbsp;&nbsp;<em className="str">&quot;domain&quot;</em>: [<em className="str">&quot;Fintech&quot;</em>, <em className="str">&quot;Enterprise&quot;</em>, <em className="str">&quot;B2B&quot;</em>],</> },
      { num: "04", content: <>&nbsp;&nbsp;<em className="str">&quot;location&quot;</em>: <em className="str">&quot;Ahmedabad, Gujarat&quot;</em></> },
      { num: "05", content: <>&#125;</> },
    ],
    rawText: `{
  "currentCompany": "Devstree Services",
  "domain": ["Fintech", "Enterprise", "B2B"],
  "location": "Ahmedabad, Gujarat"
}`,
  },
];

export default function InteractiveHeroCode() {
  const [activeTabId, setActiveTabId] = useState("varun.tsx");
  const [copied, setCopied] = useState(false);

  const activeTab = codeTabs.find((t) => t.id === activeTabId) || codeTabs[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeTab.rawText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="hero-art" aria-label="Interactive code preview and skills highlight">
      <div className="hero-glow" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />

      <div className="code-window">
        <div className="window-bar">
          <div className="window-dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>

          <div className="window-tabs">
            {codeTabs.map((tab) => (
              <button
                key={tab.id}
                className={`window-tab ${activeTabId === tab.id ? "active" : ""}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <button className="copy-code-btn" onClick={handleCopy} title="Copy Code">
            {copied ? <Check size={14} className="copied-icon" /> : <Copy size={14} />}
          </button>
        </div>

        <div className="code-content">
          {activeTab.lines.map((line, idx) => (
            <p key={idx}>
              <i>{line.num}</i>
              {line.content}
            </p>
          ))}
          <p className="cursor-line">
            <i>{String(activeTab.lines.length + 1).padStart(2, "0")}</i>
            <span className="cursor">▍</span>
          </p>
        </div>
      </div>

      <div className="float-card card-react">
        <span className="react-icon">⚛</span> React.js
      </div>
      <div className="float-card card-ts">
        <span className="ts-icon">TS</span> TypeScript
      </div>
      <div className="float-card card-next">
        <span className="next-icon">▲</span> Next.js 15
      </div>
    </div>
  );
}
