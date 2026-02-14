import {
  intro,
  outro,
  text,
  select,
  confirm,
  group,
  cancel,
  spinner,
  multiselect,
} from "@clack/prompts";
import color from "picocolors";
import { getFrameworks, getAITools, getDatabaseServices } from "./registry.js";
import { rulesMap } from "./rules.js";
import { getVersion } from "./utils.js";
import type {
  AITool,
  ProjectConfig,
  Library,
  LibraryCategory,
  SetupMode,
} from "./types.js";

export async function runPrompts(): Promise<ProjectConfig | null> {
  console.clear();

  intro(
    `${color.bgYellow(color.black(" PEANUT STARTER "))} ${color.dim(`v${getVersion()}`)}`,
  );

  const frameworks = getFrameworks();
  const aiTools = getAITools();
  const dbServices = getDatabaseServices();

  const config = await group(
    {
      name: () =>
        text({
          message: "What is your project name?",
          placeholder: "my-ai-project",
          validate: (value) => {
            if (!value) return "Name is required!";
            if (value.includes(" ")) return "No spaces allowed!";
            if (value === ".")
              return "Current directory seeding is not yet supported.";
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
          message: "Pick your JS stack:",
          options: frameworks.map((f) => ({
            value: f.id,
            label: f.name,
            hint:
              f.type === "fullstack" ? "Fullstack capable" : "Frontend focus",
          })) as any,
        }),
      usageMode: ({ results }) => {
        const fw = frameworks.find((f) => f.id === results.frameworkId);
        if (fw && fw.type === "fullstack") {
          return select({
            message: `How will you use ${fw.name}?`,
            options: [
              {
                value: "fullstack",
                label: "Fullstack (API + Database)",
                hint: "Includes API routing, ORM, & Auth",
              },
              {
                value: "frontend",
                label: "Frontend only",
                hint: "Includes UI & Styling only",
              },
            ],
          });
        }
        return Promise.resolve(undefined);
      },
      setupMode: ({ results }) => {
        // Only ask for setup mode if it's fullstack mode
        if (results.usageMode === "fullstack") {
          return select({
            message: "Setup type:",
            options: [
              {
                value: "recommended",
                label: "Recommended Setup",
                hint: "Auto-select best-practice libraries & DB",
              },
              {
                value: "custom",
                label: "Custom Setup",
                hint: "Pick libraries and database manually",
              },
            ],
          });
        }
        return Promise.resolve(undefined);
      },
      databaseService: ({ results }) => {
        // Ask for DB service only in fullstack mode + custom setup
        if (
          results.usageMode === "fullstack" &&
          results.setupMode === "custom"
        ) {
          return select({
            message: "Which database service will you use?",
            options: [
              ...dbServices.map((ds: any) => ({
                value: ds.id,
                label: ds.name,
                hint: ds.description,
              })),
              { value: "none", label: "None / Skip" },
            ] as any,
          });
        }
        return Promise.resolve(undefined);
      },
      customScaffoldFlags: () =>
        confirm({
          message: "Customize setup settings? (Advanced)",
          initialValue: false,
        }).then((isAdvanced) => {
          if (isAdvanced) {
            return text({
              message: "Enter additional flags for the command:",
              placeholder: "--ts --tailwind --eslint",
            });
          }
          return undefined;
        }),
      selectedLibraries: async ({ results }) => {
        const fw = frameworks.find((f) => f.id === results.frameworkId);
        if (!fw) return [];

        // 1. If recommended setup, return the pre-selected list
        if (results.setupMode === "recommended" && fw.recommendedSetup) {
          return fw.recommendedSetup.libraries;
        }

        // 2. Gather available libraries based on usage mode
        const availableLibs: Library[] = [];
        if (results.usageMode === "fullstack") {
          if (fw.fullstackLibraries)
            availableLibs.push(...fw.fullstackLibraries);
          if (fw.frontendLibraries) availableLibs.push(...fw.frontendLibraries);
        } else {
          // Frontend only or frontend-type framework
          if (fw.recommendedLibraries)
            availableLibs.push(...fw.recommendedLibraries);
          if (fw.frontendLibraries) availableLibs.push(...fw.frontendLibraries);
        }

        if (availableLibs.length === 0) return [];

        // 3. Prompt for libraries by category (Custom Setup)
        const categories: {
          key: LibraryCategory;
          label: string;
          multiselect: boolean;
        }[] = [
          {
            key: "orm",
            label: "Object Relational Mapper (ORM)",
            multiselect: false,
          },
          { key: "auth", label: "Authentication", multiselect: false },
          { key: "validation", label: "Validation", multiselect: true },
          { key: "ui", label: "UI Components", multiselect: true },
          { key: "state", label: "State Management", multiselect: false },
          { key: "styling", label: "Styling", multiselect: true },
          { key: "animation", label: "Animation", multiselect: true },
          { key: "fetching", label: "Data Fetching", multiselect: false },
        ];

        const selections: string[] = [];

        for (const cat of categories) {
          const catLibs = availableLibs.filter((l) => l.category === cat.key);
          if (catLibs.length === 0) continue;

          if (cat.multiselect) {
            const picked = await multiselect({
              message: `Select ${cat.label}:`,
              options: catLibs.map((l) => ({
                value: l.name,
                label: l.name,
                hint: l.description,
              })),
              required: false,
            });
            if (!Array.isArray(picked)) return selections; // Cancellation
            selections.push(...(picked as string[]));
          } else {
            const picked = await select({
              message: `Select ${cat.label}:`,
              options: [
                ...catLibs.map((l) => ({
                  value: l.name,
                  label: l.name,
                  hint: l.description,
                })),
                { value: "none", label: "None / Skip" },
              ] as any,
            });
            if (typeof picked !== "string") return selections; // Cancellation
            if (picked !== "none") selections.push(picked);
          }
        }

        return selections;
      },
    },
    {
      onCancel: () => {
        cancel("Operation cancelled.");
        process.exit(0);
      },
    },
  );

  // Auto-set database for recommended setup if not manually asked
  if (config.setupMode === "recommended") {
    const fw = frameworks.find((f) => f.id === config.frameworkId);
    if (fw?.recommendedSetup?.databaseService) {
      config.databaseService = fw.recommendedSetup.databaseService;
    }
  }

  // Final Summary & Confirmation
  const finalConfig = config as ProjectConfig;
  const fw = frameworks.find((f) => f.id === finalConfig.frameworkId);
  console.log(`\n${color.cyan("Project Summary:")}`);
  console.log(`${color.dim("----------------")}`);
  console.log(`${color.bold("Name:")} ${finalConfig.name}`);
  console.log(`${color.bold("AI Tool:")} ${aiTools[finalConfig.aiTool].name}`);
  console.log(`${color.bold("Framework:")} ${fw?.name}`);
  if (finalConfig.usageMode) {
    console.log(`${color.bold("Usage:")} ${finalConfig.usageMode}`);
  }
  if (finalConfig.databaseService && finalConfig.databaseService !== "none") {
    console.log(`${color.bold("Database:")} ${finalConfig.databaseService}`);
  }
  if (finalConfig.selectedLibraries.length > 0) {
    console.log(
      `${color.bold("Libraries:")} ${finalConfig.selectedLibraries.join(", ")}`,
    );
  }
  const rules = rulesMap[finalConfig.aiTool] || [];
  if (rules.length > 0) {
    console.log(`${color.bold("AI Rules:")} ${color.dim(rules.join(", "))}`);
  }
  console.log(`${color.dim("----------------")}\n`);

  const confirmed = await confirm({
    message: "Start creating your project?",
    initialValue: true,
  });

  if (!confirmed) {
    cancel("Project creation cancelled.");
    process.exit(0);
  }

  return config as ProjectConfig;
}
