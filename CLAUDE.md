# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun install        # install dependencies
bun run dev        # start dev server at http://localhost:3000
bun run build      # production build
bun run typecheck  # type-check without emitting (no test suite configured)
```

No linter is configured. There are no tests.

## Architecture

This is a Next.js 15 App Router project with an in-memory kanban board. Data resets on server restart.

**Data flow:**
- `lib/types.ts` — `Issue` type and `STATUSES` array (the single source of truth for column order/labels)
- `lib/store.ts` — `IssueStore` class backed by a `Map<string, Issue>`. A singleton is pinned to `globalThis` so hot-reloads don't lose state in dev. Seeds three sample issues on first construction.
- `app/api/` — Next.js route handlers that call `store` directly. Route params are `Promise`s (Next.js 15 convention — always `await params`).
- `components/Board.tsx` — the only stateful client component; owns the `issues` array and all fetch calls. Applies optimistic updates on drag events before persisting via `PUT /api/columns/:status/reorder`.
- `components/Column.tsx` / `components/IssueCard.tsx` — purely presentational; receive data and callbacks from `Board`.

**Drag-and-drop** uses `@dnd-kit/core` + `@dnd-kit/sortable`. `handleDragOver` handles cross-column moves optimistically; `handleDragEnd` finalises order and calls the reorder API.

**Adding a new status column** requires updating `STATUSES` in `lib/types.ts` and the `map` initialiser in `Board.tsx` — those two places are the only hard-coded status lists.

**Styling** is plain CSS in `app/globals.css` — no CSS framework. Add new styles there.

**Path alias:** `@/` resolves to the repo root (configured in `tsconfig.json`).
