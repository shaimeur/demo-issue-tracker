"use client";

import { useEffect, useMemo, useState } from "react";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragOverEvent,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import type { Issue, Priority, Status } from "@/lib/types";
import { STATUSES } from "@/lib/types";
import Column from "./Column";

const STATUS_KEYS = STATUSES.map((s) => s.key);

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) throw new Error(`${init?.method ?? "GET"} ${path} failed`);
  return res.status === 204 ? (undefined as T) : res.json();
}

type SortKey = "priority" | "created" | "title";

const PRIORITY_ORDER: Record<Priority, number> = { urgent: 0, high: 1, medium: 2, low: 3 };

export default function Board() {
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState<SortKey>("priority");
  const [showModal, setShowModal] = useState(false);
  const [modalStatus, setModalStatus] = useState<Status>("backlog");
  const [modalTitle, setModalTitle] = useState("");
  const [modalPriority, setModalPriority] = useState<Priority>("medium");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
  );

  useEffect(() => {
    api<Issue[]>("/api/issues").then((data) => {
      setIssues(data);
      setLoading(false);
    });
  }, []);

  // Listen for nav-level "+ New Issue" button
  useEffect(() => {
    function handler() { setModalStatus("backlog"); setShowModal(true); }
    window.addEventListener("open-new-issue", handler);
    return () => window.removeEventListener("open-new-issue", handler);
  }, []);

  const byStatus = useMemo(() => {
    const map: Record<Status, Issue[]> = { backlog: [], todo: [], in_progress: [], done: [] };
    [...issues]
      .sort((a, b) => {
        if (sortBy === "priority") return PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
        if (sortBy === "title") return a.title.localeCompare(b.title);
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      })
      .forEach((i) => map[i.status].push(i));
    return map;
  }, [issues, sortBy]);

  const findContainer = (id: string): Status | undefined => {
    if (STATUS_KEYS.includes(id as Status)) return id as Status;
    return issues.find((i) => i.id === id)?.status;
  };

  async function handleAdd(status: Status, title: string) {
    const created = await api<Issue>("/api/issues", {
      method: "POST",
      body: JSON.stringify({ title, status }),
    });
    setIssues((prev) => [...prev, created]);
  }

  async function handleModalSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = modalTitle.trim();
    if (!value) return;
    const created = await api<Issue>("/api/issues", {
      method: "POST",
      body: JSON.stringify({ title: value, status: modalStatus, priority: modalPriority }),
    });
    setIssues((prev) => [...prev, created]);
    setModalTitle("");
    setShowModal(false);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;
    const from = findContainer(active.id as string);
    const to = findContainer(over.id as string);
    if (!from || !to || from === to) return;
    setIssues((prev) => {
      const moving = prev.find((i) => i.id === active.id);
      if (!moving) return prev;
      const maxOrder = Math.max(-1, ...prev.filter((i) => i.status === to).map((i) => i.order));
      return prev.map((i) => i.id === active.id ? { ...i, status: to, order: maxOrder + 1 } : i);
    });
  }

  async function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;
    const to = findContainer(over.id as string);
    if (!to) return;
    let column = byStatus[to];
    const fromIdx = column.findIndex((i) => i.id === active.id);
    const toIdx = column.findIndex((i) => i.id === over.id);
    if (fromIdx !== -1 && toIdx !== -1 && fromIdx !== toIdx) {
      column = arrayMove(column, fromIdx, toIdx);
    }
    const orderedIds = column.map((i) => i.id);
    setIssues((prev) =>
      prev.map((i) => {
        const idx = orderedIds.indexOf(i.id);
        return idx === -1 ? i : { ...i, status: to, order: idx };
      }),
    );
    await api(`/api/columns/${to}/reorder`, { method: "PUT", body: JSON.stringify({ orderedIds }) });
  }

  return (
    <>
      {/* Board toolbar */}
      <div className="board-toolbar">
        <div />
        <div className="sort-control">
          <span className="sort-label">Sort:</span>
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
          >
            <option value="priority">Priority</option>
            <option value="created">Date created</option>
            <option value="title">Title</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="empty">Loading…</div>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="board">
            {STATUSES.map((s) => (
              <Column
                key={s.key}
                status={s.key}
                label={s.label}
                color={s.color}
                issues={byStatus[s.key]}
                onAdd={handleAdd}
              />
            ))}
          </div>
        </DndContext>
      )}

      {/* New Issue modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span>New Issue</span>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <form onSubmit={handleModalSubmit} className="modal-form">
              <input
                className="modal-input"
                placeholder="Issue title"
                value={modalTitle}
                onChange={(e) => setModalTitle(e.target.value)}
                autoFocus
              />
              <div className="modal-row">
                <div className="modal-field">
                  <label className="modal-label">Status</label>
                  <select
                    className="modal-select"
                    value={modalStatus}
                    onChange={(e) => setModalStatus(e.target.value as Status)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s.key} value={s.key}>{s.label}</option>
                    ))}
                  </select>
                </div>
                <div className="modal-field">
                  <label className="modal-label">Priority</label>
                  <select
                    className="modal-select"
                    value={modalPriority}
                    onChange={(e) => setModalPriority(e.target.value as Priority)}
                  >
                    <option value="urgent">Urgent</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" className="modal-cancel" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="modal-submit" disabled={!modalTitle.trim()}>Create Issue</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
