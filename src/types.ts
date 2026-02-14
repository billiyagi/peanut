export type AITool =
  | "cursor"
  | "windsurf"
  | "claude"
  | "copilot"
  | "cline"
  | "gemini"
  | "antigravity";

export interface RuleFile {
  path: string;
  source: string; // URL or relative path to embedded template
}

export interface Library {
  name: string;
  description: string;
  command: string;
}

export interface Framework {
  id: string;
  name: string;
  scaffold: string;
  prerequisites: string[];
  recommendedLibraries: Library[];
}

export interface ProjectConfig {
  name: string;
  aiTool: AITool;
  frameworkId: string;
  installLibraries: boolean;
}

export interface Registry {
  frameworks: Framework[];
  aiTools: Record<
    AITool,
    {
      name: string;
      description: string;
      nestedRules: boolean;
    }
  >;
}
