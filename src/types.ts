export type AITool =
  | "cursor"
  | "windsurf"
  | "claude"
  | "copilot"
  | "cline"
  | "gemini"
  | "antigravity";

export type FrameworkType = "fullstack" | "frontend";
export type UsageMode = "fullstack" | "frontend";
export type SetupMode = "recommended" | "custom";

export type LibraryCategory =
  | "orm"
  | "auth"
  | "validation"
  | "ui"
  | "state"
  | "styling"
  | "animation"
  | "fetching"
  | "other";

export interface RuleFile {
  path: string;
  source: string; // URL or relative path to embedded template
}

export interface Library {
  name: string;
  description: string;
  command: string;
  category?: LibraryCategory;
}

export interface DatabaseService {
  id: string;
  name: string;
  description: string;
  command?: string; // Command to install CLI or client
}

export interface Framework {
  id: string;
  name: string;
  type: FrameworkType;
  scaffold: string;
  defaultScaffold?: string;
  prerequisites: string[];
  recommendedLibraries?: Library[];
  fullstackLibraries?: Library[];
  frontendLibraries?: Library[];
  recommendedSetup?: {
    libraries: string[];
    databaseService?: string;
  };
}

export interface ProjectConfig {
  name: string;
  aiTool: AITool;
  frameworkId: string;
  usageMode?: UsageMode;
  setupMode?: SetupMode;
  databaseService?: string;
  customScaffoldFlags?: string;
  selectedLibraries: string[];
}

export interface Registry {
  frameworks: Framework[];
  databaseServices: DatabaseService[];
  aiTools: Record<
    AITool,
    {
      name: string;
      description: string;
      nestedRules: boolean;
    }
  >;
}
