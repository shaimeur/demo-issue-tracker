"use client";

import { useState, useRef, useEffect } from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import type { Issue, Status } from "@/lib/types";
import { STATUSES } from "@/lib/types";
import IssueCard from "./IssueCard";

interface Props {
  status: Status;
  label: string;
  color: string;
  issues: Issue[];
  onAdd: (status: Status, title: string) => void;
}

export default function Column({ status, label, color, issues, onAdd }: Props) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (adding) inputRef.current?.focus();
  }, [adding]);

  function submit() {
    const value = draft.trim();
    if (value) onAdd(status, value);
    setDraft("");
    setAdding(false);
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter") submit();
    if (e.key === "Escape") { setDraft(""); setAdding(false); }
  }

  return (
    <div ref={setNodeRef} className={`column ${isOver ? "over" : ""}`}>
      <div className="col-header">
        <div className="col-header-left">
          <span className="col-dot" style={{ background: color }} />
          <span className="col-label">{label}</span>
          <span className="col-count">{issues.length}</span>
        </div>
        <button className="col-add-btn" onClick={() => setAdding(true)} title={`Add to ${label}`}>
          +
        </button>
      </div>

      <SortableContext items={issues.map((i) => i.id)} strategy={verticalListSortingStrategy}>
        {issues.map((issue) => (
          <IssueCard key={issue.id} issue={issue} />
        ))}
      </SortableContext>

      {adding && (
        <div className="col-add-form">
          <input
            ref={inputRef}
            className="col-add-input"
            placeholder="Issue title…"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKey}
            onBlur={() => { if (!draft.trim()) setAdding(false); }}
          />
          <div className="col-add-actions">
            <button className="col-add-confirm" onClick={submit} disabled={!draft.trim()}>Add</button>
            <button className="col-add-cancel" onClick={() => { setDraft(""); setAdding(false); }}>✕</button>
          </div>
        </div>
      )}

      {issues.length === 0 && !adding && (
        <div className="empty">No issues</div>
      )}
    </div>
  );
}
