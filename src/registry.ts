import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { Registry, Framework, AITool, DatabaseService } from "./types.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let registryCache: Registry | null = null;

export function getRegistry(): Registry {
  if (registryCache) return registryCache;

  const registryPath = path.resolve(__dirname, "../registry/registry.json");
  const content = readFileSync(registryPath, "utf8");
  registryCache = JSON.parse(content);
  return registryCache!;
}

export function getFrameworks(): Framework[] {
  return getRegistry().frameworks;
}

export function getFramework(id: string): Framework | undefined {
  return getFrameworks().find((f) => f.id === id);
}

export function getAITools() {
  return getRegistry().aiTools;
}

export function getAITool(id: AITool) {
  return getRegistry().aiTools[id];
}

export function getDatabaseServices() {
  return getRegistry().databaseServices || [];
}

export function getDatabaseService(id: string) {
  return getDatabaseServices().find((ds: DatabaseService) => ds.id === id);
}
