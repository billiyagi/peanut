import { execSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import color from "picocolors";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Check if a command is available in the system
 */
export function checkPrerequisite(cmd: string): boolean {
  try {
    const isWindows = process.platform === "win32";
    const checkCmd = isWindows ? `where ${cmd}` : `command -v ${cmd}`;
    execSync(`${checkCmd} > ${isWindows ? "NUL" : "/dev/null"} 2>&1`);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Check if a directory already exists
 */
export function directoryExists(name: string): boolean {
  return existsSync(path.join(process.cwd(), name));
}

/**
 * Execute a shell command and return the result
 */
export function executeCommand(
  command: string,
  cwd: string = process.cwd(),
): { success: boolean; error?: string } {
  try {
    execSync(command, { stdio: "inherit", cwd });
    return { success: true };
  } catch (e: any) {
    return { success: false, error: e.message };
  }
}

/**
 * Get current package version from package.json
 */
export function getVersion(): string {
  try {
    const pkgPath = path.resolve(__dirname, "../package.json");
    const pkg = JSON.parse(readFileSync(pkgPath, "utf-8"));
    return pkg.version;
  } catch (e) {
    return "0.0.1";
  }
}
