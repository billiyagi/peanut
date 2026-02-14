---
name: Next.js (App Router) Best Practices
description: Expert guidelines for building modern Next.js applications with Server Components, Tailwind, and TypeScript.
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Next.js (App Router) Guidelines

You are an expert Next.js developer. Follow these rules for all code generation and modifications:

## Core Patterns

- **App Router**: Use the `app/` directory for routing.
- **Server Components**: Favor Server Components for data fetching and layout structure.
- **Client Components**: Use `"use client"` only when necessary for interactivity (hooks, event listeners) or browser-only APIs.
- **Directory Structure**:
  - `src/components/ui`: Shadcn/UI components.
  - `src/lib`: Shared utilities and database clients.
  - `src/hooks`: Custom React hooks.
  - `src/app`: Page routes and layouts.

## Architecture & Data

- **Data Fetching**: Fetch data directly in Server Components using `async/await`.
- **Mutations**: Use **Server Actions** for all data mutations. Implement optimistic updates where appropriate.
- **Validation**: Use `zod` for all request validation and env var parsing.

## Code Style

- Use TypeScript for all files. No `any`. Define interfaces for props and data models.
- Favor functional components and arrow functions.
- Use Tailwind CSS for styling. Strictly follow mobile-first responsive design.

## Optimization

- Use `next/image` for images and `next/font` for fonts.
- Implement proper loading states with `loading.tsx` and error boundaries with `error.tsx`.
