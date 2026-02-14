#!/usr/bin/env node
import { Command } from "commander";
import { intro, outro, spinner, note } from "@clack/prompts";
import color from "picocolors";
import { runPrompts } from "./cli.js";
import { scaffoldProject } from "./scaffold.js";
import { injectRules, rulesMap } from "./rules.js";
import { selfUpdate } from "./update.js"; // Import selfUpdate
import { getVersion } from "./utils.js";

const program = new Command();

program
  .name("peanut")
  .description("The AI-First Project Bootstrapper 🥜")
  .version(
    `${color.bgYellow(color.black(" PEANUT STARTER "))} ${color.yellow(`v${getVersion()}`)}`,
    "-v, --version",
  )
  .action(() => {
    // Default action if no command is provided
    console.log(`
${color.bgYellow(color.black(" PEANUT STARTER "))} ${color.dim(`v${getVersion()}`)}
${color.dim("The AI-First Project Bootstrapper 🥜")}

${color.bold("Usage:")}
  ${color.cyan("peanut create")}   Start the interactive project wizard
  ${color.cyan("peanut update")}   Update PeanutStarter to the latest version
  ${color.cyan("peanut --help")}   Show this help message

${color.bold("Info:")}
  ${color.dim("License:")}  MIT
  ${color.dim("Issues:")}   ${color.blue("https://github.com/billiyagi/peanut/issues")}
  ${color.dim("Contribute:")} ${color.blue("https://github.com/billiyagi/peanut/pulls")}

${color.dim("Run 'peanut create' to start planting seeds for your AI-ready project! 🌱")}
`);
  });

program
  .command("create")
  .description("Scaffold a new AI-ready project")
  .option("-y, --yes", "skip prompts and use defaults")
  .option("-d, --dry-run", "show what would happen without doing anything")
  .action(async (options) => {
    try {
      // 1. Get configuration
      const config = await runPrompts();
      if (!config) return;

      const s = spinner();

      // 2. Scaffold project
      s.start(`Planting seeds for ${color.cyan(config.name)}...`);
      const scaffoldSuccess = await scaffoldProject(
        config.frameworkId,
        config.name,
        config.selectedLibraries,
        config.usageMode,
        config.databaseService,
        config.customScaffoldFlags,
        config.aiTool,
        rulesMap[config.aiTool],
      );

      if (!scaffoldSuccess) {
        s.stop(`Failed to scaffold framework.`);
        process.exit(1);
      }
      s.stop(`Framework scaffolded successfully.`);

      // 3. Inject AI Rules
      s.start(`Injecting intelligence for ${color.magenta(config.aiTool)}...`);
      const rulesSuccess = await injectRules(
        config.aiTool,
        config.frameworkId,
        config.name,
      );

      if (!rulesSuccess) {
        s.stop(`Warning: Failed to inject some AI rules.`);
      } else {
        s.stop(`AI intelligence injected.`);
      }

      // 4. Final success message
      outro(`${color.green("Success!")} Your AI-ready project is here. 🥜`);

      const nextSteps = `
        cd ${config.name}
        code .
      `;
      note(nextSteps, "Next steps:");
    } catch (err: any) {
      console.error(color.red(`\nAn error occurred: ${err.message}`));
      process.exit(1);
    }
  });

program
  .command("update")
  .description("Update PeanutStarter to the latest version")
  .action(async () => {
    await selfUpdate();
  });

program.parse(process.argv);
