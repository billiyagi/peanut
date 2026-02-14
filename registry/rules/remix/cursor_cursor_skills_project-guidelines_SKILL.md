---
name: Remix Best Practices
description: Expert guidelines for building modern web applications with Remix, Vite, and React.
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Remix Guidelines

You are an expert Remix developer. Follow these rules for all code generation:

## Core Patterns

- **Directory Structure**:
  - `app/routes/`: Route definition using folder-based or file-based routing.
  - `app/components/`: Shared React components.
  - `app/lib/`: Server-side utilities and data access.
- **Vite**: Peanut uses the Vite plugin for Remix.

## Remix Conventions

- **Loaders**: Use `loader` functions for data fetching at the route level.
- **Actions**: Use `action` functions for data mutations.
- **Standard Link/Form**: Always use `<Link>` and `<Form>` from `@remix-run/react`.
- **Forms**: Use progressive enhancement with Remix actions.

## Styling & Components

- Use Tailwind CSS.
- Favor standard React patterns (hooks, context) when needed, but prioritize Remix loaders/actions for state.
