# API Reference — CLI & Project Initializer

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 69
- **Companion Guide:** [CLI & Tooling](../cli/CLI_AND_GENERATORS.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/cli and create-rovixjs: programmatic code generation, project health diagnostics, argument parsing, plan compilation, and safe staging utilities.

---

## Packages Covered

| Package | AST Exports | Status | Role |
| --- | ---: | --- | --- |
| `@rovixjs-internal/cli` | 32 | Implemented | Programmatic CLI runner, generator templates, and project doctor checkers. |
| `create-rovixjs` | 37 | Implemented | Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging. |

---

## `@rovixjs-internal/cli`

Programmatic CLI runner, generator templates, and project doctor checkers. Total AST-verified exports: **32**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `CliCommand` | `type` | Exported type from `@rovixjs-internal/cli`. |
| `DoctorCategory` | `type` | Exported type from `@rovixjs-internal/cli`. |
| `DoctorDiagnostic` | `interface` | Exported interface from `@rovixjs-internal/cli`. |
| `DoctorDiagnosticStatus` | `type` | Exported type from `@rovixjs-internal/cli`. |
| `DoctorReport` | `interface` | Exported interface from `@rovixjs-internal/cli`. |
| `findProjectRoot` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `generateController` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `GeneratedFile` | `interface` | Exported interface from `@rovixjs-internal/cli`. |
| `generateFeature` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `generateGuard` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `generateMiddleware` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `GenerateOptions` | `interface` | Exported interface from `@rovixjs-internal/cli`. |
| `generateRepository` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `GenerateResult` | `interface` | Exported interface from `@rovixjs-internal/cli`. |
| `generateRoute` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `generateService` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `generateValidator` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `generatorMap` | `const` | Exported const from `@rovixjs-internal/cli`. |
| `GeneratorType` | `type` | Exported type from `@rovixjs-internal/cli`. |
| `getCliVersion` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `handleDoctorCommand` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `handleGenerateCommand` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `printCliVersion` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `printDoctorHelp` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `printGenerateHelp` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `printMainHelp` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `ProgrammingStyle` | `type` | Exported type from `@rovixjs-internal/cli`. |
| `ProjectContext` | `interface` | Exported interface from `@rovixjs-internal/cli`. |
| `resolveProjectContext` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `runCli` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `runDoctor` | `function` | Exported function from `@rovixjs-internal/cli`. |
| `runGenerator` | `function` | Exported function from `@rovixjs-internal/cli`. |

### `CliCommand`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented

```ts
export type CliCommand = "generate" | "doctor" | "help" | "version";
```

### `DoctorCategory`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented

```ts
export type DoctorCategory = "project" | "dependencies" | "configuration" | "structure" | "runtime";
```

### `DoctorDiagnostic`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DoctorDiagnostic {
    readonly category: DoctorCategory;
    readonly file?: string | undefined;
    readonly message: string;
    readonly remediation?: string | undefined;
    readonly status: DoctorDiagnosticStatus;
    readonly title: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `category` | Required | `DoctorCategory` |
| `file` | Optional | `string \| undefined` |
| `message` | Required | `string` |
| `remediation` | Optional | `string \| undefined` |
| `status` | Required | `DoctorDiagnosticStatus` |
| `title` | Required | `string` |

### `DoctorDiagnosticStatus`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented

```ts
export type DoctorDiagnosticStatus = "pass" | "warn" | "error" | "info";
```

### `DoctorReport`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DoctorReport {
    readonly diagnostics: readonly DoctorDiagnostic[];
    readonly errorCount: number;
    readonly infoCount: number;
    readonly isHealthy: boolean;
    readonly passCount: number;
    readonly projectRoot: string;
    readonly warnCount: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `diagnostics` | Required | `readonly DoctorDiagnostic[]` |
| `errorCount` | Required | `number` |
| `infoCount` | Required | `number` |
| `isHealthy` | Required | `boolean` |
| `passCount` | Required | `number` |
| `projectRoot` | Required | `string` |
| `warnCount` | Required | `number` |

### `findProjectRoot`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function findProjectRoot(startDir?: string): Promise<string | undefined>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `startDir` | Optional | `string` |

### `generateController`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateController(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `GeneratedFile`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface GeneratedFile {
    readonly content: string;
    readonly path: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `content` | Required | `string` |
| `path` | Required | `string` |

### `generateFeature`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateFeature(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `generateGuard`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateGuard(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `generateMiddleware`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateMiddleware(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `GenerateOptions`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface GenerateOptions {
    readonly directory?: string | undefined;
    readonly dryRun?: boolean | undefined;
    readonly name: string;
    readonly overwrite?: boolean | undefined;
    readonly packageScope?: "@rovixjs" | "@rovixjs-internal" | undefined;
    readonly projectRoot: string;
    readonly style?: ProgrammingStyle | undefined;
    readonly type: GeneratorType;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `directory` | Optional | `string \| undefined` |
| `dryRun` | Optional | `boolean \| undefined` |
| `name` | Required | `string` |
| `overwrite` | Optional | `boolean \| undefined` |
| `packageScope` | Optional | `"@rovixjs" \| "@rovixjs-internal" \| undefined` |
| `projectRoot` | Required | `string` |
| `style` | Optional | `ProgrammingStyle \| undefined` |
| `type` | Required | `GeneratorType` |

### `generateRepository`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateRepository(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `GenerateResult`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface GenerateResult {
    readonly error?: string | undefined;
    readonly files: readonly GeneratedFile[];
    readonly skippedFiles: readonly string[];
    readonly success: boolean;
    readonly writtenFiles: readonly string[];
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `error` | Optional | `string \| undefined` |
| `files` | Required | `readonly GeneratedFile[]` |
| `skippedFiles` | Required | `readonly string[]` |
| `success` | Required | `boolean` |
| `writtenFiles` | Required | `readonly string[]` |

### `generateRoute`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateRoute(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `generateService`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateService(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `generateValidator`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateValidator(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

### `generatorMap`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const generatorMap: Record<GeneratorType, (options: GenerateOptions) => Promise<GenerateResult>>;
```

### `GeneratorType`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented

```ts
export type GeneratorType = "controller" | "route" | "service" | "repository" | "middleware" | "guard" | "validator" | "feature";
```

### `getCliVersion`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getCliVersion(): Promise<string>;
```

### `handleDoctorCommand`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function handleDoctorCommand(argv: readonly string[]): Promise<number>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `argv` | Required | `readonly string[]` |

### `handleGenerateCommand`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function handleGenerateCommand(argv: readonly string[]): Promise<number>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `argv` | Required | `readonly string[]` |

### `printCliVersion`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printCliVersion(): Promise<void>;
```

### `printDoctorHelp`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printDoctorHelp(): void;
```

### `printGenerateHelp`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printGenerateHelp(): void;
```

### `printMainHelp`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printMainHelp(): void;
```

### `ProgrammingStyle`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `type` · **Status:** Implemented

```ts
export type ProgrammingStyle = "functional" | "class";
```

### `ProjectContext`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ProjectContext {
    readonly hasTypeScript: boolean;
    readonly packageJson: Record<string, unknown>;
    readonly packageJsonPath: string;
    readonly packageScope: "@rovixjs" | "@rovixjs-internal";
    readonly projectRoot: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `hasTypeScript` | Required | `boolean` |
| `packageJson` | Required | `Record<string, unknown>` |
| `packageJsonPath` | Required | `string` |
| `packageScope` | Required | `"@rovixjs" \| "@rovixjs-internal"` |
| `projectRoot` | Required | `string` |

### `resolveProjectContext`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function resolveProjectContext(targetDir?: string): Promise<ProjectContext | undefined>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `targetDir` | Optional | `string` |

### `runCli`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function runCli(argv?: readonly string[]): Promise<number>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `argv` | Optional | `readonly string[]` |

### `runDoctor`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function runDoctor(targetDir?: string): Promise<DoctorReport>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `targetDir` | Optional | `string` |

### `runGenerator`

- **Package:** `@rovixjs-internal/cli` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function runGenerator(options: GenerateOptions): Promise<GenerateResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `GenerateOptions` |

---

## `create-rovixjs`

Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging. Total AST-verified exports: **37**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `CliOptions` | `interface` | Exported interface from `create-rovixjs`. |
| `colors` | `const` | Exported const from `create-rovixjs`. |
| `compileProjectPlan` | `function` | Exported function from `create-rovixjs`. |
| `composePackageJson` | `function` | Exported function from `create-rovixjs`. |
| `composeTemplateFiles` | `function` | Exported function from `create-rovixjs`. |
| `createStagingSession` | `function` | Exported function from `create-rovixjs`. |
| `DatabaseType` | `type` | Exported type from `create-rovixjs`. |
| `detectPackageManager` | `function` | Exported function from `create-rovixjs`. |
| `DirectoryEvaluation` | `interface` | Exported interface from `create-rovixjs`. |
| `evaluateDestinationDirectory` | `function` | Exported function from `create-rovixjs`. |
| `generateProject` | `function` | Exported function from `create-rovixjs`. |
| `getPackageScope` | `function` | Exported function from `create-rovixjs`. |
| `GitResult` | `interface` | Exported interface from `create-rovixjs`. |
| `initializeGitRepository` | `function` | Exported function from `create-rovixjs`. |
| `InstallResult` | `interface` | Exported interface from `create-rovixjs`. |
| `PackageManager` | `type` | Exported type from `create-rovixjs`. |
| `parseCliArguments` | `function` | Exported function from `create-rovixjs`. |
| `printHelp` | `function` | Exported function from `create-rovixjs`. |
| `printPlanSummary` | `function` | Exported function from `create-rovixjs`. |
| `printSuccessSummary` | `function` | Exported function from `create-rovixjs`. |
| `printWelcomeBanner` | `function` | Exported function from `create-rovixjs`. |
| `ProjectPlan` | `interface` | Exported interface from `create-rovixjs`. |
| `ProjectScaffoldResult` | `interface` | Exported interface from `create-rovixjs`. |
| `renderTemplatesToDirectory` | `function` | Exported function from `create-rovixjs`. |
| `resolveProjectPath` | `function` | Exported function from `create-rovixjs`. |
| `runCli` | `function` | Exported function from `create-rovixjs`. |
| `runInteractiveWizard` | `function` | Exported function from `create-rovixjs`. |
| `runPackageManagerInstall` | `function` | Exported function from `create-rovixjs`. |
| `SqlDialect` | `type` | Exported type from `create-rovixjs`. |
| `StagingSession` | `interface` | Exported interface from `create-rovixjs`. |
| `StarterType` | `type` | Exported type from `create-rovixjs`. |
| `TemplateFile` | `interface` | Exported interface from `create-rovixjs`. |
| `TemplateGenerator` | `type` | Exported type from `create-rovixjs`. |
| `validateProjectName` | `function` | Exported function from `create-rovixjs`. |
| `validateSymlinkBoundary` | `function` | Exported function from `create-rovixjs`. |
| `ValidationResult` | `interface` | Exported interface from `create-rovixjs`. |
| `verifyStagingIntegrity` | `function` | Exported function from `create-rovixjs`. |

### `CliOptions`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CliOptions {
    readonly projectName?: string | undefined;
    readonly targetDirectory?: string | undefined;
    readonly starter?: StarterType | undefined;
    readonly database?: DatabaseType | undefined;
    readonly dialect?: SqlDialect | undefined;
    readonly packageManager?: PackageManager | undefined;
    readonly install?: boolean | undefined;
    readonly git?: boolean | undefined;
    readonly planPath?: string | undefined;
    readonly yes?: boolean | undefined;
    readonly dryRun?: boolean | undefined;
    readonly packageScope?: "@rovixjs" | "@rovixjs-internal" | undefined;
    readonly help?: boolean | undefined;
    readonly version?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `projectName` | Optional | `string \| undefined` |
| `targetDirectory` | Optional | `string \| undefined` |
| `starter` | Optional | `StarterType \| undefined` |
| `database` | Optional | `DatabaseType \| undefined` |
| `dialect` | Optional | `SqlDialect \| undefined` |
| `packageManager` | Optional | `PackageManager \| undefined` |
| `install` | Optional | `boolean \| undefined` |
| `git` | Optional | `boolean \| undefined` |
| `planPath` | Optional | `string \| undefined` |
| `yes` | Optional | `boolean \| undefined` |
| `dryRun` | Optional | `boolean \| undefined` |
| `packageScope` | Optional | `"@rovixjs" \| "@rovixjs-internal" \| undefined` |
| `help` | Optional | `boolean \| undefined` |
| `version` | Optional | `boolean \| undefined` |

### `colors`

- **Package:** `create-rovixjs` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const colors: {
    bold: (s: string) => string;
    cyan: (s: string) => string;
    dim: (s: string) => string;
    green: (s: string) => string;
    red: (s: string) => string;
    yellow: (s: string) => string;
};
```

### `compileProjectPlan`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function compileProjectPlan(options: CliOptions): ProjectPlan;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `CliOptions` |

### `composePackageJson`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function composePackageJson(plan: ProjectPlan): Record<string, unknown>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `plan` | Required | `ProjectPlan` |

### `composeTemplateFiles`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function composeTemplateFiles(plan: ProjectPlan): TemplateFile[];
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `plan` | Required | `ProjectPlan` |

### `createStagingSession`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createStagingSession(destinationDirectory: string): Promise<StagingSession>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `destinationDirectory` | Required | `string` |

### `DatabaseType`

- **Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented

```ts
export type DatabaseType = "prisma" | "drizzle" | "mongoose" | "none";
```

### `detectPackageManager`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function detectPackageManager(): PackageManager;
```

### `DirectoryEvaluation`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DirectoryEvaluation {
    readonly allowed: boolean;
    readonly exists: boolean;
    readonly isEmpty: boolean;
    readonly reason?: string | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `allowed` | Required | `boolean` |
| `exists` | Required | `boolean` |
| `isEmpty` | Required | `boolean` |
| `reason` | Optional | `string \| undefined` |

### `evaluateDestinationDirectory`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function evaluateDestinationDirectory(targetPath: string): Promise<DirectoryEvaluation>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `targetPath` | Required | `string` |

### `generateProject`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function generateProject(plan: ProjectPlan): Promise<ProjectScaffoldResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `plan` | Required | `ProjectPlan` |

### `getPackageScope`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getPackageScope(plan: ProjectPlan): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `plan` | Required | `ProjectPlan` |

### `GitResult`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface GitResult {
    readonly error?: string | undefined;
    readonly success: boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `error` | Optional | `string \| undefined` |
| `success` | Required | `boolean` |

### `initializeGitRepository`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function initializeGitRepository(targetDirectory: string): Promise<GitResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `targetDirectory` | Required | `string` |

### `InstallResult`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface InstallResult {
    readonly error?: string | undefined;
    readonly success: boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `error` | Optional | `string \| undefined` |
| `success` | Required | `boolean` |

### `PackageManager`

- **Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented

```ts
export type PackageManager = "npm" | "pnpm" | "yarn";
```

### `parseCliArguments`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function parseCliArguments(argv: readonly string[]): Promise<CliOptions>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `argv` | Required | `readonly string[]` |

### `printHelp`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printHelp(): void;
```

### `printPlanSummary`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printPlanSummary(plan: ProjectPlan): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `plan` | Required | `ProjectPlan` |

### `printSuccessSummary`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printSuccessSummary(result: ProjectScaffoldResult): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `result` | Required | `ProjectScaffoldResult` |

### `printWelcomeBanner`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function printWelcomeBanner(): void;
```

### `ProjectPlan`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ProjectPlan {
    readonly projectName: string;
    readonly targetDirectory: string;
    readonly starter: StarterType;
    readonly database: DatabaseType;
    readonly dialect?: SqlDialect | undefined;
    readonly packageManager: PackageManager;
    readonly installDependencies: boolean;
    readonly initializeGit: boolean;
    readonly dryRun?: boolean | undefined;
    readonly packageScope?: "@rovixjs" | "@rovixjs-internal" | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `projectName` | Required | `string` |
| `targetDirectory` | Required | `string` |
| `starter` | Required | `StarterType` |
| `database` | Required | `DatabaseType` |
| `dialect` | Optional | `SqlDialect \| undefined` |
| `packageManager` | Required | `PackageManager` |
| `installDependencies` | Required | `boolean` |
| `initializeGit` | Required | `boolean` |
| `dryRun` | Optional | `boolean \| undefined` |
| `packageScope` | Optional | `"@rovixjs" \| "@rovixjs-internal" \| undefined` |

### `ProjectScaffoldResult`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ProjectScaffoldResult {
    readonly projectName: string;
    readonly targetDirectory: string;
    readonly filesCreated: readonly string[];
    readonly starter: StarterType;
    readonly database: DatabaseType;
    readonly dialect?: SqlDialect | undefined;
    readonly packageManager: PackageManager;
    readonly installExecuted: boolean;
    readonly installSucceeded: boolean;
    readonly gitInitialized: boolean;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `projectName` | Required | `string` |
| `targetDirectory` | Required | `string` |
| `filesCreated` | Required | `readonly string[]` |
| `starter` | Required | `StarterType` |
| `database` | Required | `DatabaseType` |
| `dialect` | Optional | `SqlDialect \| undefined` |
| `packageManager` | Required | `PackageManager` |
| `installExecuted` | Required | `boolean` |
| `installSucceeded` | Required | `boolean` |
| `gitInitialized` | Required | `boolean` |

### `renderTemplatesToDirectory`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function renderTemplatesToDirectory(plan: ProjectPlan, destinationDirectory: string): Promise<readonly string[]>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `plan` | Required | `ProjectPlan` |
| `destinationDirectory` | Required | `string` |

### `resolveProjectPath`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function resolveProjectPath(targetPath: string, cwd?: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `targetPath` | Required | `string` |
| `cwd` | Optional | `string` |

### `runCli`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function runCli(argv?: readonly string[]): Promise<void>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `argv` | Optional | `readonly string[]` |

### `runInteractiveWizard`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function runInteractiveWizard(options: CliOptions): Promise<ProjectPlan>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `CliOptions` |

### `runPackageManagerInstall`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function runPackageManagerInstall(packageManager: PackageManager, targetDirectory: string): Promise<InstallResult>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `packageManager` | Required | `PackageManager` |
| `targetDirectory` | Required | `string` |

### `SqlDialect`

- **Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented

```ts
export type SqlDialect = "postgresql" | "mysql" | "sqlite";
```

### `StagingSession`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface StagingSession {
    readonly stagingDirectory: string;
    readonly destinationDirectory: string;
    readonly cleanup: () => Promise<void>;
    readonly publish: () => Promise<void>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `stagingDirectory` | Required | `string` |
| `destinationDirectory` | Required | `string` |
| `cleanup` | Required | `() => Promise<void>` |
| `publish` | Required | `() => Promise<void>` |

### `StarterType`

- **Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented

```ts
export type StarterType = "minimal" | "database";
```

### `TemplateFile`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface TemplateFile {
    readonly path: string;
    readonly content: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `path` | Required | `string` |
| `content` | Required | `string` |

### `TemplateGenerator`

- **Package:** `create-rovixjs` · **Kind:** `type` · **Status:** Implemented

```ts
export type TemplateGenerator = (plan: ProjectPlan) => TemplateFile[];
```

### `validateProjectName`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function validateProjectName(name: string): ValidationResult;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |

### `validateSymlinkBoundary`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function validateSymlinkBoundary(targetPath: string): Promise<void>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `targetPath` | Required | `string` |

### `ValidationResult`

- **Package:** `create-rovixjs` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface ValidationResult {
    readonly valid: boolean;
    readonly error?: string | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `valid` | Required | `boolean` |
| `error` | Optional | `string \| undefined` |

### `verifyStagingIntegrity`

- **Package:** `create-rovixjs` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function verifyStagingIntegrity(stagingDirectory: string, requiredRelativePaths: readonly string[]): Promise<void>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `stagingDirectory` | Required | `string` |
| `requiredRelativePaths` | Required | `readonly string[]` |
