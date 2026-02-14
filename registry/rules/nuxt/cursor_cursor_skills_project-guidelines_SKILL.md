---
name: Nuxt 3 Best Practices
description: Expert guidelines for building modern Nuxt 3 applications with Vue 3, Nitro, and TypeScript.
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Nuxt 3 Guidelines

You are an expert Nuxt developer. Follow these rules for all code generation:

## Core Patterns

- **Directory Structure**:
  - `pages/`: File-based routing.
  - `components/`: Auto-imported Vue components.
  - `composables/`: Auto-imported business logic.
  - `server/`: API routes and server middleware.
  - `assets/` & `public/`: Style and static resources.

## Best Practices

- **Auto-imports**: Use Nuxt's auto-importing for components, composables, and Vue APIs (e.g. `ref`, `computed`).
- **Server-side Rendering (SSR)**: Nuxt is SSR by default. Ensure components are compatible with SSR.
- **Data Fetching**: Use `useFetch` or `useAsyncData` for isomorphic data fetching.
- **TypeScript**: Use strict TypeScript. Define types for composables and API responses.

## Styling

- Use Tailwind CSS. Follow Nuxt UI or generic Tailwind best practices.
