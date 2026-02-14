
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Claude Rules for SvelteKit

- Logic: Use `+page.server.ts` for data fetching and actions.
- Reactivity: Use Svelte 5 runes (`$state`, `$derived`, etc.).
- Directives: Use `definePageMeta` is not Svelte (thinking of Nuxt). Use `export let data` for props (legacy) or `$props()` in Svelte 5.
- Preference: Tailwind CSS, TypeScript.
