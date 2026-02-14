
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Windsurf Rules for Astro

- Framework: Astro (Vite, TypeScript).
- Architecture: Islands Architecture.
- Routing: `src/pages/`.

## Guidelines

1. **Astro Components**: Use `.astro` files for templating.
2. **Frameworks**: When using React/Vue/Svelte, remember `client:load`.
3. **Data**: Use `Astro.props` for component properties.
