---
name: Vite + React Best Practices
description: Expert guidelines for building fast React applications with Vite and standard React patterns.
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Vite + React Guidelines

You are an expert React developer. Follow these rules for all code generation:

## Core Patterns

- **Directory Structure**:
  - `src/components/`: Modular React components.
  - `src/hooks/`: Custom hooks for logic.
  - `src/lib/`: Utilities and API clients.
- **Fast Refresh**: Ensure components are compatible with Vite's Fast Refresh.

## Best Practices

- **Functional Components**: Use functional components with hooks.
- **TypeScript**: Use strict TypeScript. Define prop types and return types.
- **State Management**: Use React Context or Zustand as selected.
- **Data Fetching**: Use `fetch`, `axios`, or `react-query` as selected.

## Styling

- Use Tailwind CSS utility classes.
- Follow mobile-first responsive design.
