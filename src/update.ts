import { execSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync } from "node:fs";
import color from "picocolors";
import { spinner } from "@clack/prompts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(__dirname, "..");

function isGitRepo(): boolean {
  return existsSync(path.join(packageRoot, ".git"));
}

export async function selfUpdate() {
  const s = spinner();
  s.start("Checking for updates...");

  try {
    if (isGitRepo()) {
      // Source installation (git clone)
      const remoteUrl = execSync("git remote get-url origin", {
        cwd: packageRoot,
        encoding: "utf-8",
      }).trim();
      s.message(`Updating from source: ${color.dim(remoteUrl)}`);

      // Check for remote changes
      execSync("git fetch", { cwd: packageRoot, stdio: "ignore" });
      const status = execSync("git status -uno", {
        cwd: packageRoot,
        encoding: "utf-8",
      });

      if (status.includes("Your branch is up to date")) {
        s.stop(color.green("PeanutStarter is already up to date. 🥜"));
        return;
      }

      s.message("New version found! Updating...");

      // Pull latest changes
      execSync("git pull", { cwd: packageRoot, stdio: "ignore" });

      // Re-install dependencies and build
      s.message("Rebuilding extensions...");
      execSync("npm install --silent", { cwd: packageRoot });
      execSync("npm run build --silent", { cwd: packageRoot });

      s.stop(color.green("Updated successfully! 🚀"));
    } else {
      // NPM installation
      s.stop(color.yellow("PeanutStarter was installed via npm."));
      console.log(
        `\nTo update, run:\n  ${color.cyan("npm install -g peanutstarter@latest")}\n`,
      );
    }
  } catch (error: any) {
    s.stop(color.red("Update failed."));
    console.error(color.red(`Error: ${error.message}`));
  }
}
