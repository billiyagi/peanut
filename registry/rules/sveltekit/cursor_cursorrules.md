
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Cursor Rules for SvelteKit

Expert Svelte developer instructions:

- **Svelte 5**: Use `$state`, `$derived`, `$effect` runes where applicable.
- **Routing**: Use `src/routes/` with `+page.svelte` and `+page.server.ts`.
- **Forms**: Use `sveltekit-superforms` for all form handling.
- **Styling**: Tailwind CSS is the preferred way.
- **TypeScript**: Use strict types and generate types with `svelte-check`.
- **Server**: Prefer `+page.server.ts` for data fetching from DB.
