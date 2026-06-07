import type { Issue, Priority, Status } from "./types";

class IssueStore {
  private issues = new Map<string, Issue>();
  private counter = 100;

  constructor() {
    this.seed();
  }

  list(): Issue[] {
    return [...this.issues.values()].sort((a, b) => a.order - b.order);
  }

  get(id: string): Issue | undefined {
    return this.issues.get(id);
  }

  create(input: {
    title: string;
    description?: string;
    status?: Status;
    priority?: Priority;
    assigneeInitials?: string;
  }): Issue {
    const status = input.status ?? "backlog";
    const issue: Issue = {
      id: crypto.randomUUID(),
      number: ++this.counter,
      title: input.title,
      description: input.description ?? "",
      status,
      priority: input.priority ?? "medium",
      assigneeInitials: input.assigneeInitials ?? "NP",
      order: this.nextOrder(status),
      createdAt: new Date().toISOString(),
    };
    this.issues.set(issue.id, issue);
    return issue;
  }

  update(
    id: string,
    patch: Partial<Pick<Issue, "title" | "description" | "status" | "order" | "priority" | "assigneeInitials">>,
  ): Issue | undefined {
    const issue = this.issues.get(id);
    if (!issue) return undefined;
    if (patch.status && patch.status !== issue.status && patch.order === undefined) {
      patch.order = this.nextOrder(patch.status);
    }
    Object.assign(issue, patch);
    return issue;
  }

  delete(id: string): boolean {
    return this.issues.delete(id);
  }

  reorder(status: Status, orderedIds: string[]): Issue[] {
    orderedIds.forEach((id, idx) => {
      const issue = this.issues.get(id);
      if (issue) {
        issue.status = status;
        issue.order = idx;
      }
    });
    return this.list().filter((i) => i.status === status);
  }

  private nextOrder(status: Status): number {
    const col = [...this.issues.values()].filter((i) => i.status === status);
    return col.length === 0 ? 0 : Math.max(...col.map((i) => i.order)) + 1;
  }

  private seed() {
    this.create({ title: "auth token leak", description: "on /api/refresh", status: "backlog", priority: "urgent" });
    this.create({ title: "Write integration tests for board API", status: "backlog", priority: "high" });
    this.create({ title: "Update dependency versions", status: "backlog", priority: "low" });
    this.create({ title: "Design the board layout & card system", status: "in_progress", priority: "high" });
    this.create({ title: "Refine drag-and-drop affordances", status: "in_progress", priority: "medium" });
    this.create({ title: "Set up project skeleton", status: "done", priority: "medium" });
  }
}

const globalForStore = globalThis as unknown as { __issueStore?: IssueStore };
export const store = globalForStore.__issueStore ?? new IssueStore();
if (process.env.NODE_ENV !== "production") globalForStore.__issueStore = store;
