---
description: common development workflows for sveltekit
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# SvelteKit Development Workflow

## 1. Creating a Route

1. Create a folder in `src/routes/` (e.g., `src/routes/about`).
2. Create `+page.svelte`.

## 2. Server Data Fetching

1. Create `+page.server.ts`.
2. Export a `load` function.

## 3. Form Actions

1. Export `const actions = { ... }` in `+page.server.ts`.
2. Use `<form method="POST">`.
