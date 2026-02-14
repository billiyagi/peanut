
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Next.js Project Rules & Standards (Claude Code)

## Architecture

- Tech Stack: Next.js 14+, TypeScript, Tailwind CSS, Prisma.
- Patterns: App Router, Server Components, Server Actions for mutations.

## Development Workflow

- **Linting**: Run `npm run lint` before committing.
- **Testing**: Run `vitest` for unit tests.
- **Schema**: Update `prisma/schema.prisma` before creating migrations.

## Code Style

- Use functional components.
- Preference for `const` functions over `function` keyword.
- Explicit return types for complex functions.
- Handle all error states with `try/catch` and appropriate UI (toast/errors).
