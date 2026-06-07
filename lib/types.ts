export type Status = "backlog" | "todo" | "in_progress" | "done";
export type Priority = "urgent" | "high" | "medium" | "low";

export interface Issue {
  id: string;
  number: number;
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  assigneeInitials: string;
  order: number;
  createdAt: string;
}

export const STATUSES: { key: Status; label: string; color: string }[] = [
  { key: "backlog",     label: "Backlog",     color: "#4f8ef7" },
  { key: "todo",        label: "Todo",        color: "#8b949e" },
  { key: "in_progress", label: "In Progress", color: "#f0a830" },
  { key: "done",        label: "Done",        color: "#3fb950" },
];

export const PRIORITY_META: Record<Priority, { label: string; color: string }> = {
  urgent: { label: "Urgent", color: "#f85149" },
  high:   { label: "High",   color: "#f0a830" },
  medium: { label: "Medium", color: "#d29922" },
  low:    { label: "Low",    color: "#6e7681" },
};
