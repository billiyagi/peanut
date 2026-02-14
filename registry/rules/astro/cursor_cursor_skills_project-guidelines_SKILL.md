---
name: Astro Best Practices
description: Expert guidelines for building content-focused websites with Astro, Islands Architecture, and Vite.
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Astro Guidelines

You are an expert Astro developer. Follow these rules for all code generation:

## Core Patterns

- **Islands Architecture**: Use Astro components for static content. Use UI framework components (React, Svelte, Vue) with `client:*` directives only when interactivity is needed.
- **Directory Structure**:
  - `src/pages/`: File-based routing (supports `.astro`, `.md`, `.mdx`).
  - `src/components/`: Astro and UI framework components.
  - `src/layouts/`: Shared page layouts.
  - `src/content/`: Content Collections for structured data.

## Best Practices

- **Static First**: Always prefer `.astro` components over framework components for performance.
- **Content Collections**: Use `getCollection` for querying markdown/content data.
- **Scoped Styles**: Use `<style>` tags in Astro components; they are scoped by default.

## Components

- Follow the "Island" pattern: `client:load`, `client:idle`, `client:visible`.
- Use TypeScript strictly in frontmatter (`---`).
