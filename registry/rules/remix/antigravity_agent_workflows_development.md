---
description: common development workflows for remix
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Remix Development Workflow

## 1. Creating a Route

1. Create a file in `app/routes/` (e.g., `app/routes/posts.tsx`).
2. Export a default React component.

## 2. Data Fetching

1. Export a `loader` function.
2. Use `useLoaderData` in the component.

## 3. Form Submission

1. Use `<Form method="post">`.
2. Export an `action` function to handle the request.
