
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# SvelteKit Guidelines for Cline

- Use `$state` and `$derived` for reactivity.
- Keep server logic in `+page.server.ts`.
- Use `src/lib/` for shared components.
