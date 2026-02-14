
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Windsurf Rules for Next.js

## Project Standards

- Tech: Next.js (App Router), TypeScript, Tailwind CSS, Prisma/Supabase.
- Always use `src/` directory.
- Use `lucide-react` for icons.

## Guidelines

1. **Server-First**: Keep components as Server Components unless interactivity is required.
2. **Components**: Build reusable UI components in `src/components/`.
3. **API**: Prefer Server Actions over Route Handlers unless required for external consumption.
4. **Prisma**: Always run `npx prisma generate` after schema changes.
