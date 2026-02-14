# 🥜 Peanut: The AI-First Starter Project Bootstrapper

**Peanut** is your intelligent entry point for starting new projects. Instead of building a custom framework, it acts as a **smart wrapper** around official installers (like `npx create-next-app` or `composer create-project`), injecting native AI "intelligence" and recommended library stacks immediately after creation.

## ✨ Features

- **Real Scaffolding**: Runs official commands (`npx create-next-app@latest`, etc.) to guarantee the **latest** framework versions.
- **AI Rule Injection**: Generates specific rules and configuration for 7 major AI tools.
- **Library Stacks**: Optional auto-installation of recommended libraries (Zod, Prisma, Shadcn, etc.).
- **Interactive CLI**: Beautiful terminal UI powered by `@clack/prompts`.
- **Framework Support**: Next.js, Laravel, FastAPI, Nuxt, SvelteKit, and Express.

## 🛠 Supported AI Tools

- **Cursor**: `.cursorrules`, `.cursorignore`
- **Windsurf**: `.windsurfrules`
- **Claude Code**: `CLAUDE.md`, `CLAUDE.local.md`
- **GitHub Copilot**: `.github/copilot-instructions.md`
- **Cline**: `.clinerules/` guidelines
- **Gemini CLI**: `GEMINI.md`, `.gemini/settings.json`
- **Antigravity**: `.gemini/SKILL.md`, agent workflows

## 🚀 Getting Started

### macOS & Linux (curl)

Run this command in your terminal:

```bash
curl -fsSL https://raw.githubusercontent.com/billiyagi/peanut/main/install.sh | bash
```

### Windows (PowerShell)

Run this in PowerShell as Administrator:

```powershell
iwr https://raw.githubusercontent.com/billiyagi/peanut/main/install.ps1 -useb | iex
```

### Cross-platform (npm)

If you have Node.js installed, the easiest way is:

```bash
npm install -g peanutstarter
```

### Manual Installation (Dev)

1. Clone this repository.
2. Install dependencies:
   ```bash
   npm install && npm run build
   ```
3. Link it globally:
   ```bash
   npm link
   ```

### Usage

Run the magic command:

```bash
peanut
```

Follow the prompts to choose your project name, AI tool, and framework stack.

## 📜 Registry & Templates

All configuration and best practices are stored in the `registry/` folder. You can easily add more frameworks or update AI rules by modifying `registry/registry.json` and adding Markdown templates.

---

Made with 🥜 by Febry Billiyagi.
