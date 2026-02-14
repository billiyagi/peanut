---
description: common development workflows for vite vue
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Vite + Vue Development Workflow

## 1. Creating a Component

1. Create `src/components/MyComponent.vue`.
2. Use `<script setup lang="ts">`.

## 2. Using Composables

1. Create `src/composables/useMyLogic.ts`.
2. Import in components.

## 3. Build & Preview

// turbo

1. Run `npm run build`.
2. Run `npm run preview`.
