
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Nuxt Guidelines for Cursor

- Use `pages/` for routing.
- Prefer `const props = defineProps<{ ... }>()` for component props.
- Use `useFetch` for data fetching.
- Keep `server/api/` logic clean.
