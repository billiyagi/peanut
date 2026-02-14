
> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Windsurf Rules for Remix

- Framework: Remix (React, Vite, TypeScript).
- Styling: Tailwind CSS.
- Convention: Folder-based routing in `app/routes/`.

## Guidelines

1. **Loaders**: Always export an `async function loader()`.
2. **Actions**: Use `async function action()` for POST/PUT/DELETE.
3. **Optimistic UI**: Use `useNavigation` and `useFetcher` for better UX.
