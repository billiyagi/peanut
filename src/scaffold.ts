import { executeCommand, checkPrerequisite } from "./utils.js";
import { getFramework } from "./registry.js";
import color from "picocolors";

export async function scaffoldProject(
  frameworkId: string,
  projectName: string,
  installLibraries: boolean,
): Promise<boolean> {
  const framework = getFramework(frameworkId);
  if (!framework) {
    console.error(color.red(`Framework ${frameworkId} not found in registry.`));
    return false;
  }

  // 1. Check prerequisites
  for (const prereq of framework.prerequisites) {
    if (!checkPrerequisite(prereq)) {
      console.error(
        color.red(`Prerequisite not met: ${prereq} is not installed.`),
      );
      return false;
    }
  }

  // 2. Prepare scaffold command
  const scaffoldCmd = framework.scaffold.replace("{{name}}", projectName);

  console.log(color.dim(`\nRunning: ${scaffoldCmd}`));
  const { success, error } = executeCommand(scaffoldCmd);

  if (!success) {
    console.error(color.red(`Scaffolding failed: ${error}`));
    return false;
  }

  // 3. Install recommended libraries if requested
  if (installLibraries && framework.recommendedLibraries.length > 0) {
    console.log(color.cyan("\nInstalling recommended libraries..."));
    const projectPath = `${process.cwd()}/${projectName}`;

    for (const lib of framework.recommendedLibraries) {
      console.log(color.dim(`Installing ${lib.name}...`));
      const libResult = executeCommand(lib.command, projectPath);
      if (!libResult.success) {
        console.warn(
          color.yellow(
            `Warning: Failed to install ${lib.name}: ${libResult.error}`,
          ),
        );
      }
    }
  }

  return true;
}
