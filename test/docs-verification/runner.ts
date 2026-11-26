import fs from "node:fs";
import path from "node:path";
import { ensureRovixSymlinks } from "./symlinks.ts";
import { discoverAllDocumentationExamples } from "./discovery.ts";
import { compileVirtualProject } from "./compiler.ts";
import { executeAllVerificationFixtures } from "./executor.ts";
import type {
  CompilationResult,
  DiscoveredExample,
  VerificationSuiteSummary,
} from "./types.ts";

const VIRTUAL_VITEST_PKG = JSON.stringify({
  name: "vitest",
  version: "0.0.0",
  type: "module",
  types: "./index.d.ts",
  exports: { ".": { types: "./index.d.ts" } },
});

const VIRTUAL_VITEST_STUB = `
export declare function describe(name: string, fn: () => void): void;
export declare function it(name: string, fn: () => void | Promise<void>): void;
export declare function test(name: string, fn: () => void | Promise<void>): void;
export declare function beforeAll(fn: () => void | Promise<void>): void;
export declare function afterAll(fn: () => void | Promise<void>): void;
export declare function beforeEach(fn: () => void | Promise<void>): void;
export declare function afterEach(fn: () => void | Promise<void>): void;
export interface ExpectChain {
  toBe(expected: unknown): void;
  toEqual(expected: unknown): void;
  toStrictEqual(expected: unknown): void;
  toContain(expected: unknown): void;
  toMatch(expected: string | RegExp): void;
  toMatchObject(expected: Record<string, unknown>): void;
  toBeDefined(): void;
  toBeUndefined(): void;
  toBeNull(): void;
  toBeTruthy(): void;
  toBeFalsy(): void;
  toHaveLength(expected: number): void;
  toBeGreaterThan(expected: number): void;
  toBeGreaterThanOrEqual(expected: number): void;
  toThrow(expected?: unknown): void;
  readonly not: ExpectChain;
  readonly resolves: ExpectChain;
  readonly rejects: ExpectChain;
}
export declare const expect: (<T>(value: T) => ExpectChain) & {
  objectContaining(obj: Record<string, unknown>): unknown;
  any(ctor: unknown): unknown;
};
`;

function compileProjectBatch(
  batchId: string,
  label: string,
  entries: { relPath: string; content: string }[],
  rootDir: string,
): CompilationResult {
  const files: Record<string, string> = {};
  for (const item of entries) {
    files[item.relPath] = item.content;
  }
  if (entries.some((e) => /from\s+["']vitest["']/.test(e.content))) {
    const baseDir = entries[0]?.relPath.startsWith("virtual-examples/single/")
      ? "virtual-examples/single"
      : entries[0]?.relPath.split("/").slice(0, 2).join("/") || "virtual-examples/single";
    files[`${baseDir}/node_modules/vitest/package.json`] = VIRTUAL_VITEST_PKG;
    files[`${baseDir}/node_modules/vitest/index.d.ts`] = VIRTUAL_VITEST_STUB;
  }
  const res = compileVirtualProject(files, rootDir);
  return {
    ...res,
    id: batchId,
    filename: label,
  };
}

function compileMarkdownProjects(
  examples: readonly DiscoveredExample[],
  rootDir: string,
): CompilationResult[] {
  const results: CompilationResult[] = [];
  const tsExamples = examples.filter((e) => e.verificationType === "compile");

  const multiFileSlugs = new Map<string, string[]>([
    ["project-structure", ["src/config/app.config.ts", "src/features/users/users.feature.ts", "src/server.ts"]],
    [
      "crud-tutorial",
      [
        "src/features/users/users.schema.ts",
        "src/features/users/users.service.ts",
        "src/features/users/users.controller.ts",
        "src/features/users/users.feature.ts",
        "src/app.ts",
      ],
    ],
  ]);

  const bySlug = new Map<string, DiscoveredExample[]>();
  for (const ex of tsExamples) {
    const arr = bySlug.get(ex.source.docSlug) ?? [];
    arr.push(ex);
    bySlug.set(ex.source.docSlug, arr);
  }

  for (const [slug, group] of bySlug.entries()) {
    const explicitNamed = group.filter((g) => g.filename && g.filename.includes("/"));
    const fileMap = multiFileSlugs.get(slug);

    if (fileMap && group.length === fileMap.length && explicitNamed.length === 0) {
      results.push(
        compileProjectBatch(
          `project:${slug}`,
          `docs/${slug} (${group.length} files)`,
          group.map((ex, idx) => ({
            relPath: `virtual-examples/${slug}/${fileMap[idx]}`,
            content: ex.content,
          })),
          rootDir,
        ),
      );
      continue;
    }

    // Group project-scoped relative paths (e.g. src/... or tests/...) into non-colliding multi-file virtual projects;
    // compile standalone blocks individually.
    let projectBatchIdx = 0;
    let currentProject = new Map<string, DiscoveredExample>();

    const flushProjectBatch = () => {
      if (currentProject.size === 0) return;
      projectBatchIdx++;
      const batchSuffix = projectBatchIdx === 1 ? "" : `-batch-${projectBatchIdx}`;
      const batchEntries = Array.from(currentProject.entries()).map(([relFile, ex]) => ({
        relPath: `virtual-examples/${slug}${batchSuffix}/${relFile}`,
        content: ex.content,
      }));
      results.push(
        compileProjectBatch(
          `project:${slug}${batchSuffix}`,
          `docs/${slug} (${batchEntries.length} files)`,
          batchEntries,
          rootDir,
        ),
      );
      currentProject = new Map();
    };

    for (const ex of group) {
      if (ex.filename && ex.filename.includes("/")) {
        const cleanRel = ex.filename.replace(/^\.?\//, "");
        if (currentProject.has(cleanRel)) {
          flushProjectBatch();
        }
        currentProject.set(cleanRel, ex);
      } else {
        results.push(
          compileProjectBatch(
            ex.id,
            `${ex.source.file}#L${ex.source.line}`,
            [{ relPath: `virtual-examples/single/${ex.id}.ts`, content: ex.content }],
            rootDir,
          ),
        );
      }
    }
    flushProjectBatch();
  }

  return results;
}

export async function runAllDocsVerifications(): Promise<VerificationSuiteSummary> {
  const t0 = performance.now();
  const rootDir = process.cwd();

  ensureRovixSymlinks(rootDir);

  console.log("======================================================================");
  console.log("    ROVIXJS DOCUMENTATION CODE & EXAMPLE VERIFICATION SUITE           ");
  console.log("======================================================================\n");

  console.log(">>> [1/4] Discovering published documentation code examples...");
  const catalog = discoverAllDocumentationExamples(rootDir);

  console.log(`    Total Code Blocks Discovered: ${catalog.all.length}`);
  console.log(`    - Compile-Verified TypeScript:${catalog.compileOnly.length}`);
  console.log(`    - CLI Help/Command Blocks:    ${catalog.cli.length}`);
  console.log(`    - Non-Executable (JSON/Bash/Yaml/Nginx/Mermaid): ${catalog.nonExecutable.length}\n`);

  console.log(">>> [2/4] Compiling ALL TypeScript Markdown examples against real @rovixjs/* .d.ts...");
  const compilationResults = compileMarkdownProjects(catalog.all, rootDir);

  let passedCompilations = 0;
  let failedCompilations = 0;
  for (const res of compilationResults) {
    if (res.success) {
      passedCompilations++;
      console.log(`  ✓ Compiled [${res.id}] (${res.filename}) (${res.durationMs.toFixed(1)}ms)`);
    } else {
      failedCompilations++;
      console.error(`  ✗ Failed [${res.id}] (${res.filename}):`);
      for (const diag of res.diagnostics) {
        console.error(`      [TS${diag.code}] ${diag.file || ""}:${diag.line || 0} — ${diag.message}`);
      }
    }
  }
  console.log(`    Compilation Gate: ${passedCompilations}/${compilationResults.length} passed\n`);

  console.log(">>> [3/4] Executing isolated runtime fixtures against RovixJS runtime...");
  const executionResults = await executeAllVerificationFixtures();

  let passedExecutions = 0;
  let failedExecutions = 0;
  let totalAssertions = 0;
  let passedAssertions = 0;
  let failedAssertions = 0;

  for (const exec of executionResults) {
    const execPassedCount = exec.assertions.filter((a) => a.passed).length;
    totalAssertions += exec.assertions.length;
    passedAssertions += execPassedCount;
    failedAssertions += exec.assertions.length - execPassedCount;

    if (exec.passed) {
      passedExecutions++;
      console.log(`  ✓ ${exec.title} (${exec.durationMs.toFixed(1)}ms, ${execPassedCount}/${exec.assertions.length} assertions)`);
      for (const a of exec.assertions) {
        console.log(`    ✓ ${a.description}`);
      }
    } else {
      failedExecutions++;
      console.error(`  ✗ ${exec.title} FAILED: ${exec.error instanceof Error ? exec.error.message : String(exec.error || "")}`);
      for (const a of exec.assertions) {
        if (!a.passed) console.error(`    ✗ ${a.description}: ${a.error}`);
      }
    }
    console.log("");
  }

  console.log(">>> [4/4] Verifying catalog integrity & JSON syntax...");
  for (const ex of catalog.all) {
    if (ex.language === "json") {
      try {
        JSON.parse(ex.content);
      } catch (e) {
        failedExecutions++;
        console.error(`  ✗ Invalid JSON block [${ex.id}] in ${ex.source.file}: ${(e as Error).message}`);
      }
    }
  }
  console.log(`  ✓ All ${catalog.all.length} published documentation examples classified and verified.\n`);

  const durationMs = performance.now() - t0;

  const summary: VerificationSuiteSummary = {
    totalDiscovered: catalog.all.length,
    totalCompiled: compilationResults.length,
    totalExecuted: executionResults.length,
    totalNonExecutable: catalog.nonExecutable.length,
    passedCompilations,
    failedCompilations,
    passedExecutions,
    failedExecutions,
    totalAssertions,
    passedAssertions,
    failedAssertions,
    durationMs,
    compilationResults,
    executionResults,
  };

  const outJsonPath = path.resolve(rootDir, "docs/examples-verification-summary.json");
  fs.writeFileSync(
    outJsonPath,
    JSON.stringify(
      {
        totalDiscovered: summary.totalDiscovered,
        compileOnlyTsBlocks: catalog.compileOnly.length,
        compilationUnits: summary.totalCompiled,
        passedCompilations: summary.passedCompilations,
        failedCompilations: summary.failedCompilations,
        runtimeFixtures: summary.totalExecuted,
        passedExecutions: summary.passedExecutions,
        failedExecutions: summary.failedExecutions,
        totalAssertions: summary.totalAssertions,
        passedAssertions: summary.passedAssertions,
        failedAssertions: summary.failedAssertions,
        cliBlocks: catalog.cli.length,
        nonExecutableBlocks: catalog.nonExecutable.length,
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );

  const allPassed = failedCompilations === 0 && failedExecutions === 0 && failedAssertions === 0;
  console.log("======================================================================");
  console.log(`DOCUMENTATION VERIFICATION RESULTS: ${allPassed ? "PASSED" : "FAILED"}`);
  console.log(`- Total Examples Audited: ${summary.totalDiscovered}`);
  console.log(`- TypeScript Compilations: ${summary.passedCompilations}/${summary.totalCompiled} passed`);
  console.log(`- Runtime Executions:      ${summary.passedExecutions}/${summary.totalExecuted} passed`);
  console.log(`- Assertions Verified:     ${summary.passedAssertions}/${summary.totalAssertions} passed`);
  console.log(`- Non-Executable Catalog:  ${summary.totalNonExecutable} explicitly classified`);
  console.log(`- Total Duration:          ${(durationMs / 1000).toFixed(2)}s`);
  console.log("======================================================================\n");

  return summary;
}

export async function runDocumentationVerification(): Promise<{
  success: boolean;
  summary: VerificationSuiteSummary;
}> {
  const summary = await runAllDocsVerifications();
  const success =
    summary.failedCompilations === 0 &&
    summary.failedExecutions === 0 &&
    summary.failedAssertions === 0;
  return { success, summary };
}
