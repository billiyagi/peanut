---
description: common development workflows for nuxt
---

> [!IMPORTANT]
> Always read `peanut.toon` first to understand the current project context, installed packages, and tech stack. This prevents hallucinations and reduces token usage.

# Nuxt Development Workflow

## 1. Creating a New Page

1. Create a file in `pages/` (e.g., `pages/about.vue`).
2. Add `<template>` and `<script setup>`.

## 2. Using Composables

1. Create `composables/useMyLogic.ts`.
2. It will be auto-imported.

## 3. Server Logic

1. Create `server/api/hello.ts`.
2. Export `defineEventHandler`.
