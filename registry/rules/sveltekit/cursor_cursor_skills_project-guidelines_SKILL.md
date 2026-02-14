---
name: SvelteKit Best Practices
description: Expert guidelines for building modern Svelte applications with Svelte 5 runes and SvelteKit.
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# SvelteKit Guidelines

You are an expert Svelte developer. Follow these rules for all code generation:

## Core Patterns

- **Directory Structure**:
  - `src/routes/`: Route definition with `+page.svelte`, `+layout.svelte`, and `+page.server.ts`.
  - `src/lib/`: Reusable components and logic.
- **Svelte 5 Runes**: Use `$state`, `$derived`, `$effect`, and `$props` instead of legacy syntax.

## Data & Logic

- **Loaders**: Use `load` functions in `+page.server.ts` for server-side fetching.
- **Actions**: Use form actions in `+page.server.ts` for mutations.
- **Runes**: Prioritize runes for reactive state management.

## Component Style

- Use TypeScript in `<script lang="ts">`.
- Use Tailwind CSS for styling.
- Keep components small and focused.
