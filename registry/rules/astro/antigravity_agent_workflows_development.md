---
description: common development workflows for astro
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Astro Development Workflow

## 1. Creating a Page

1. Create `src/pages/page.astro`.

## 2. Using Content Collections

1. Create a collection in `src/content/config.ts`.
2. Use `getCollection` to fetch data.

## 3. Adding an Island

1. Drop a React/Vue/Svelte component in `src/components/`.
2. Use it in an Astro file with `<MyComponent client:visible />`.
