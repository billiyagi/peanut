
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Claude Rules for Nuxt

- Stack: Nuxt 3, Vue 3, TypeScript, Tailwind.
- Use `useRuntimeConfig()` for environment variables.
- Use `definePageMeta()` for layout and middleware configuration.
- Prefer `const { data } = await useFetch('/api/...')` pattern.
