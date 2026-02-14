
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# GitHub Copilot Instructions for Next.js

## Coding Patterns

- Use **Next.js 14+** features.
- Follow **App Router** conventions.
- Use **Tailwind CSS** for all styling. Use utility classes.
- Use **TypeScript** strictly. Define types for all function parameters and return values.

## Contextual Rules

- When creating a client component, ensure it has the `"use client"` directive at the top.
- Place shared UI components in `src/components/ui/`.
- Use `clsx` and `tailwind-merge` for conditional class names.
