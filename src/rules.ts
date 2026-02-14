import fs from "fs-extra";
const { copySync, writeFileSync, mkdirpSync, existsSync } = fs;
import path from "node:path";
import { fileURLToPath } from "node:url";
import color from "picocolors";
import type { AITool } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Mapping of tool to filename/path
export const rulesMap: Record<AITool, string[]> = {
  cursor: [
    ".cursor/skills/project-guidelines/SKILL.md",
    ".cursorrules",
    ".cursorignore",
  ],
  windsurf: [".windsurfrules"],
  claude: ["CLAUDE.md", "CLAUDE.local.md"],
  copilot: [".github/copilot-instructions.md"],
  cline: [
    ".clinerules/01-project-guidelines.md",
    ".clinerules/02-tech-stack.md",
  ],
  gemini: ["GEMINI.md", ".gemini/settings.json"],
  antigravity: [
    "GEMINI.md",
    ".cursor/skills/project-guidelines/SKILL.md",
    ".agent/workflows/development.md",
  ],
};

export async function injectRules(
  aiTool: AITool,
  frameworkId: string,
  projectName: string,
): Promise<boolean> {
  const targetDir = path.join(process.cwd(), projectName);
  const templateDir = path.resolve(
    __dirname,
    `../registry/rules/${frameworkId}`,
  );

  const filesToInject = rulesMap[aiTool];
  if (!filesToInject) return false;

  console.log(color.cyan(`\nInjecting rules for ${color.bold(aiTool)}...`));

  for (const relPath of filesToInject) {
    // We expect templates to be named after their target, e.g. registry/rules/nextjs/cursor.md
    // For tools with multiple files, we might need a more complex mapping or folder structure.
    // Simplified for now: registry/rules/{framework}/{tool}_{filename}.md

    const fileNameSuffix = relPath.replace(/\//g, "_").replace(/^\./, "");
    const templatePath = path.join(
      templateDir,
      `${aiTool}_${fileNameSuffix}.md`,
    );
    const targetPath = path.join(targetDir, relPath);

    try {
      if (existsSync(templatePath)) {
        mkdirpSync(path.dirname(targetPath));
        copySync(templatePath, targetPath);
        console.log(color.dim(`- Created ${relPath}`));
      } else {
        // Fallback: Create a basic file if template is missing
        mkdirpSync(path.dirname(targetPath));
        writeFileSync(
          targetPath,
          `# ${aiTool} Rules for ${frameworkId}\n\nAdd your custom rules here.`,
        );
        console.log(color.dim(`- Created ${relPath} (default)`));
      }
    } catch (error: any) {
      console.error(color.red(`Failed to inject ${relPath}: ${error.message}`));
    }
  }

  return true;
}
