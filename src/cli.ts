import {
  intro,
  outro,
  text,
  select,
  confirm,
  group,
  cancel,
  spinner,
} from "@clack/prompts";
import color from "picocolors";
import { getFrameworks, getAITools } from "./registry.js";
import type { AITool, ProjectConfig } from "./types.js";

export async function runPrompts(): Promise<ProjectConfig | null> {
  console.clear();

  intro(`${color.bgYellow(color.black(" PEANUT STARTER "))}`);

  const frameworks = getFrameworks();
  const aiTools = getAITools();

  const config = await group(
    {
      name: () =>
        text({
          message: "What is your project name?",
          placeholder: "my-ai-project",
          validate: (value) => {
            if (!value) return "Name is required!";
            if (value.includes(" ")) return "No spaces allowed!";
          },
        }),
      aiTool: () =>
        select({
          message: "Which AI Coder are you using?",
          options: Object.entries(aiTools).map(([id, tool]) => ({
            value: id as AITool,
            label: tool.name,
            hint: tool.description,
          })) as any,
        }),
      frameworkId: () =>
        select({
          message: "Pick your stack:",
          options: frameworks.map((f) => ({
            value: f.id,
            label: f.name,
          })) as any,
        }),
      installLibraries: ({ results }) => {
        const fw = frameworks.find((f) => f.id === results.frameworkId);
        if (fw && fw.recommendedLibraries.length > 0) {
          return confirm({
            message: `Install recommended libraries for ${fw.name}? (${fw.recommendedLibraries.length} items)`,
            initialValue: true,
          });
        }
        return Promise.resolve(false);
      },
    },
    {
      onCancel: () => {
        cancel("Operation cancelled.");
        process.exit(0);
      },
    },
  );

  return config as ProjectConfig;
}
