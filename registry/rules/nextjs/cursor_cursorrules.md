
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Cursor Rules for Next.js (App Router)

You are an expert Next.js developer. Follow these rules strictly:

- **App Router**: Use `app/` directory. All new components in `app/` are Server Components by default.
- **Client Components**: Use `"use client"` only for interactivity or browser APIs. Place them in `src/components/`.
- **TypeScript**: Use strict types. No `any`.
- **Styling**: Use Tailwind CSS. Favor utility classes over CSS modules.
- **Directory Structure**:
  - `src/components/ui`: Shadcn components.
  - `src/lib`: Shared utilities.
  - `src/hooks`: Custom React hooks.
  - `src/types`: TypeScript interfaces.
- **Data Fetching**: Use Server Actions for mutations. Use `fetch` with proper caching for data retrieval.
