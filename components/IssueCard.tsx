"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Issue } from "@/lib/types";
import { STATUSES, PRIORITY_META } from "@/lib/types";

interface Props {
  issue: Issue;
}

function PriorityIcon({ priority }: { priority: Issue["priority"] }) {
  const { color } = PRIORITY_META[priority];
  if (priority === "urgent") {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill={color}>
        <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm-.75 3.5h1.5v5h-1.5v-5zm0 6h1.5v1.5h-1.5v-1.5z"/>
      </svg>
    );
  }
  if (priority === "high") {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill={color}>
        <path d="M8 2 L14 13 L2 13 Z"/>
      </svg>
    );
  }
  if (priority === "medium") {
    return (
      <svg width="12" height="12" viewBox="0 0 16 16" fill={color}>
        <rect x="2" y="5" width="12" height="2.5" rx="1.25"/>
        <rect x="2" y="9" width="8" height="2.5" rx="1.25"/>
      </svg>
    );
  }
  // low
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill={color}>
      <rect x="2" y="7" width="12" height="2.5" rx="1.25"/>
    </svg>
  );
}

function StatusBadge({ status }: { status: Issue["status"] }) {
  const found = STATUSES.find((s) => s.key === status);
  const label = found?.label ?? status;
  const badgeClass = {
    backlog:     "badge badge-backlog",
    todo:        "badge badge-todo",
    in_progress: "badge badge-progress",
    done:        "badge badge-done",
  }[status];

  return <span className={badgeClass}>• {label}</span>;
}

export default function IssueCard({ issue }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: issue.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card ${isDragging ? "dragging" : ""}`}
      {...attributes}
      {...listeners}
    >
      <div className="card-top">
        <PriorityIcon priority={issue.priority} />
        <span className="card-id">ITR-{issue.number}</span>
      </div>

      <div className="card-title">{issue.title}</div>

      {issue.description && (
        <div className="card-desc">{issue.description}</div>
      )}

      <div className="card-footer">
        <StatusBadge status={issue.status} />
        <div className="card-avatar" title={issue.assigneeInitials}>
          {issue.assigneeInitials}
        </div>
      </div>
    </div>
  );
}
