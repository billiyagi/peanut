import { executeCommand, checkPrerequisite } from "./utils.js";
import { getFramework } from "./registry.js";
import color from "picocolors";

export async function scaffoldProject(
  frameworkId: string,
  projectName: string,
  selectedLibraries: string[],
  usageMode?: string,
  databaseService?: string,
  customFlags?: string,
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
  let scaffoldCmd = framework.scaffold.replace("{{name}}", projectName);

  // Apply custom flags if provided by advanced user
  if (customFlags) {
    scaffoldCmd += ` ${customFlags}`;
  } else if (framework.defaultScaffold) {
    // Use default internal scaffold if no custom flags
    scaffoldCmd = framework.defaultScaffold.replace("{{name}}", projectName);
  }

  console.log(color.dim(`\nRunning: ${scaffoldCmd}`));
  const { success, error } = executeCommand(scaffoldCmd);

  if (!success) {
    console.error(color.red(`Project setup failed: ${error}`));
    return false;
  }

  const projectPath = `${process.cwd()}/${projectName}`;

  // 3. Handle Database Service (Logging/Setup)
  if (databaseService && databaseService !== "none") {
    console.log(color.cyan(`\nSetting up ${databaseService} for database...`));
    // Implementation for dynamic DB setup could go here.
  }

  // 4. Install selected libraries
  if (selectedLibraries.length > 0) {
    const allAvailableLibs = [];

    if (framework.recommendedLibraries) {
      allAvailableLibs.push(...framework.recommendedLibraries);
    }

    if (framework.fullstackLibraries) {
      allAvailableLibs.push(...framework.fullstackLibraries);
    }

    if (framework.frontendLibraries) {
      allAvailableLibs.push(...framework.frontendLibraries);
    }

    const libsToInstall = allAvailableLibs.filter((lib) =>
      selectedLibraries.includes(lib.name),
    );

    if (libsToInstall.length > 0) {
      console.log(color.cyan("\nInstalling selected libraries..."));

      for (const lib of libsToInstall) {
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
  }

  return true;
}
