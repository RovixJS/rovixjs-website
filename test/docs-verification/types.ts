export type ExampleVerificationType =
  | "execute"
  | "compile"
  | "fixture"
  | "cli"
  | "none";

export interface ExampleSourceLocation {
  readonly file: string;
  readonly line: number;
  readonly docSlug: string;
  readonly docTitle: string;
  readonly sectionIndex: number;
  readonly sectionTitle: string;
}

export interface DiscoveredExample {
  readonly id: string;
  readonly source: ExampleSourceLocation;
  readonly language: string;
  readonly filename?: string | undefined;
  readonly content: string;
  readonly executable: boolean;
  readonly verificationType: ExampleVerificationType;
  readonly expectedOutput?: string | undefined;
  readonly verificationNotes?: string | undefined;
}

export interface ExampleCatalog {
  readonly all: readonly DiscoveredExample[];
  readonly executable: readonly DiscoveredExample[];
  readonly compileOnly: readonly DiscoveredExample[];
  readonly fixture: readonly DiscoveredExample[];
  readonly cli: readonly DiscoveredExample[];
  readonly nonExecutable: readonly DiscoveredExample[];
}

export interface DiagnosticItem {
  readonly file?: string | undefined;
  readonly line?: number | undefined;
  readonly column?: number | undefined;
  readonly code: number;
  readonly message: string;
}

export interface CompilationResult {
  readonly id: string;
  readonly filename: string;
  readonly success: boolean;
  readonly diagnostics: readonly DiagnosticItem[];
  readonly durationMs: number;
}

export interface ExecutionAssertionResult {
  readonly description: string;
  readonly passed: boolean;
  readonly error?: string | undefined;
}

export interface ExecutionResult {
  readonly id: string;
  readonly title: string;
  readonly passed: boolean;
  readonly durationMs: number;
  readonly assertions: readonly ExecutionAssertionResult[];
  readonly error?: Error | string | undefined;
}

export interface VerificationSuiteSummary {
  readonly totalDiscovered: number;
  readonly totalCompiled: number;
  readonly totalExecuted: number;
  readonly totalNonExecutable: number;
  readonly passedCompilations: number;
  readonly failedCompilations: number;
  readonly passedExecutions: number;
  readonly failedExecutions: number;
  readonly totalAssertions: number;
  readonly passedAssertions: number;
  readonly failedAssertions: number;
  readonly durationMs: number;
  readonly compilationResults: readonly CompilationResult[];
  readonly executionResults: readonly ExecutionResult[];
}
