"use client";

import React, { useEffect } from "react";
import { X, Code2, Layers, CheckCircle2, Cpu } from "lucide-react";

export interface ProjectData {
  name: string;
  type: string;
  category: string;
  stack: string;
  desc: string;
  icon: string;
  highlights?: string[];
  roleDetails?: string;
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const stackItems = project.stack.split(" · ");

  return (
    <div className="modal-backdrop" onClick={onClose} aria-modal="true" role="dialog">
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span className="modal-icon">{project.icon}</span>
            <div>
              <span className="modal-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p className="modal-type">{project.type}</p>
            </div>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h4 className="modal-section-title">
              <Layers size={16} /> Overview
            </h4>
            <p className="modal-desc">{project.desc}</p>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Cpu size={16} /> Technical Architecture & Features
            </h4>
            <ul className="modal-highlights">
              {project.highlights ? (
                project.highlights.map((item, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={16} className="check-icon" />
                    <span>{item}</span>
                  </li>
                ))
              ) : (
                <>
                  <li>
                    <CheckCircle2 size={16} className="check-icon" />
                    <span>Architected high-performance modular frontend components designed for scalability and maintainability.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} className="check-icon" />
                    <span>Integrated robust state management and real-time backend synchronization using REST APIs and sockets.</span>
                  </li>
                  <li>
                    <CheckCircle2 size={16} className="check-icon" />
                    <span>Ensured responsive cross-device layout rendering and WCAG accessibility compliance.</span>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-title">
              <Code2 size={16} /> Technology Stack
            </h4>
            <div className="modal-stack-tags">
              {stackItems.map((tech) => (
                <span key={tech} className="modal-stack-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="modal-btn secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
