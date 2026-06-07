"use client";

import { useState } from "react";

export default function MarkupPanel() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [showTools, setShowTools] = useState(false);

  if (!open) {
    return (
      <button className="markup-trigger" onClick={() => setOpen(true)}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 12.5 L2 14 L3.5 14 L12 5.5 L10.5 4 Z"/>
          <path d="M10.5 2.5 L13.5 5.5"/>
        </svg>
        Mark up
      </button>
    );
  }

  return (
    <div className="markup-panel">
      <div className="markup-panel-header">
        <span>Mark up</span>
        <button className="markup-close" onClick={() => setOpen(false)}>✕</button>
      </div>

      <textarea
        className="markup-textarea"
        placeholder="Describe the issue or suggestion..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
      />

      <div className="markup-btns">
        <button className="markup-btn-secondary">Add comment</button>
        <button className="markup-btn-primary">Send to Claude</button>
      </div>

      <div className="markup-tools">
        <button className="markup-tool-toggle" onClick={() => setShowTools((v) => !v)}>
          {showTools ? "Hide tools" : "Show capture tools"}
        </button>
        {showTools && (
          <ul className="markup-tool-list">
            {[
              {
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <rect x="1" y="3" width="14" height="10" rx="1.5"/>
                    <circle cx="8" cy="8" r="2.5"/>
                  </svg>
                ),
                label: "Screenshot",
              },
              {
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <rect x="1" y="3" width="10" height="10" rx="1.5"/>
                    <path d="M11 6l4-2v8l-4-2V6z"/>
                  </svg>
                ),
                label: "Screenrecord",
              },
              {
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <line x1="2" y1="4" x2="14" y2="4"/>
                    <line x1="2" y1="8" x2="10" y2="8"/>
                    <line x1="2" y1="12" x2="12" y2="12"/>
                  </svg>
                ),
                label: "Text Extraction",
              },
              {
                icon: (
                  <svg width="16" height="16" viewBox="0 0 16 16">
                    <circle cx="8" cy="8" r="6" fill="conic-gradient(red, yellow, lime, cyan, blue, magenta, red)" />
                    <circle cx="8" cy="8" r="6" stroke="none" fill="url(#cg)"/>
                    <defs>
                      <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#f85149"/>
                        <stop offset="50%" stopColor="#d29922"/>
                        <stop offset="100%" stopColor="#3fb950"/>
                      </linearGradient>
                    </defs>
                    <circle cx="8" cy="8" r="6" fill="url(#cg)"/>
                  </svg>
                ),
                label: "Color",
              },
            ].map(({ icon, label }) => (
              <li key={label} className="markup-tool-item">
                <span className="markup-tool-icon">{icon}</span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
