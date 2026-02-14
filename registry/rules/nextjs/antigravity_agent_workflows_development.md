---
description: common development workflows for nextjs
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Development Workflow

## 1. Creating a new Page

1. Create a folder in `src/app/` (e.g., `src/app/dashboard`).
2. Create a `page.tsx` file inside.
3. Use a Server Component by default.

## 2. Creating a new UI Component

// turbo

1. Run `npx shadcn-ui@latest add [component-name]`
2. Or create manually in `src/components/`.

## 3. Data Migration

// turbo

1. Run `npx prisma migrate dev --name [description]`
