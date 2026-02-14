import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import color from "picocolors";

/**
 * Check if a command is available in the system
 */
export function checkPrerequisite(cmd: string): boolean {
  try {
    execSync(`command -v ${cmd} > /dev/null 2>&1`);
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
 * Get current package version (mocked for now, will read from pkg.json)
 */
export function getVersion(): string {
  return "1.1.0";
}
