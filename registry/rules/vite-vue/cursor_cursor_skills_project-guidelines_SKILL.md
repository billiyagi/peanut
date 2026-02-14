---
name: Vite + Vue Best Practices
description: Expert guidelines for building fast Vue applications with Vite, Vue 3 Composition API, and SFP.
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Vite + Vue Guidelines

You are an expert Vue developer. Follow these rules for all code generation:

## Core Patterns

- **Composition API**: Use `<script setup lang="ts">` for all components.
- **Directory Structure**:
  - `src/components/`: Modular Vue components.
  - `src/composables/`: Shared business logic.
  - `src/assets/`: Styles and static files.

## Best Practices

- **Reactivity**: Use `ref()` and `computed()` for local state.
- **TypeScript**: Use strict TypeScript. Define types for props using `defineProps`.
- **Styling**: Use Tailwind CSS utility classes.
- **State Management**: Use Pinia or standard reactive objects.

## Styling

- Use Tailwind CSS.
- Follow Vue 3 style guide conventions.
