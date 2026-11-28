import fs from "node:fs";
import path from "node:path";
import { ensureRovixSymlinks } from "./symlinks.ts";
import { discoverAllDocumentationExamples, discoverHomepageRouteExamples } from "./discovery.ts";
import { compileVirtualProject } from "./compiler.ts";
import { executeAllVerificationFixtures } from "./executor.ts";
import { executeMarkdownTutorialsAndExamples } from "./markdown-runner.ts";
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

const PEER_DTS_STUBS: Record<string, { pkgJson: string; files: Record<string, string> }> = {
  "drizzle-orm": {
    pkgJson: JSON.stringify({
      name: "drizzle-orm",
      version: "0.0.0",
      type: "module",
      exports: {
        ".": { types: "./index.d.ts" },
        "./node-postgres": { types: "./node-postgres.d.ts" },
        "./mysql2": { types: "./mysql2.d.ts" },
        "./better-sqlite3": { types: "./better-sqlite3.d.ts" },
      },
    }),
    files: {
      "index.d.ts": `export declare function eq(col: unknown, val: unknown): unknown;
export declare function desc(col: unknown): unknown;
export declare const sql: ((strings: TemplateStringsArray, ...vals: readonly unknown[]) => unknown) & {
  raw(query: string): unknown;
};
`,
      "node-postgres.d.ts": `export interface NodePgDatabase<TSchema extends Record<string, unknown> = Record<string, unknown>> {
  readonly $client?: unknown;
  execute(query: unknown): Promise<unknown>;
  transaction<T>(fn: (tx: NodePgDatabase<TSchema>) => Promise<T>): Promise<T>;
  insert(t: unknown): { values(v: unknown): { returning(): Promise<unknown[]> } };
  select(): { from(t: unknown): { where(c: unknown): Promise<unknown[]>; limit(n: number): { offset(o: number): { orderBy(o: unknown): Promise<unknown[]> } } } };
  update(t: unknown): { set(v: unknown): { where(c: unknown): { returning(): Promise<unknown[]> } } };
  delete(t: unknown): { where(c: unknown): Promise<unknown> };
}
export declare function drizzle<TSchema extends Record<string, unknown> = Record<string, unknown>>(pool: unknown, config?: { schema?: TSchema }): NodePgDatabase<TSchema>;
`,
      "mysql2.d.ts": `export interface MySql2Database {
  readonly $client?: unknown;
  execute(query: unknown): Promise<unknown>;
  transaction<T>(fn: (tx: MySql2Database) => Promise<T>): Promise<T>;
}
export declare function drizzle(pool: unknown, config?: unknown): MySql2Database;
`,
      "better-sqlite3.d.ts": `export interface BetterSQLite3Database {
  readonly $client?: unknown;
  execute(query: unknown): Promise<unknown>;
  transaction<T>(fn: (tx: BetterSQLite3Database) => Promise<T>): Promise<T>;
}
export declare function drizzle(db: unknown, config?: unknown): BetterSQLite3Database;
`,
    },
  },
  pg: {
    pkgJson: JSON.stringify({ name: "pg", version: "0.0.0", type: "module", types: "./index.d.ts" }),
    files: {
      "index.d.ts": `export class Pool {
  constructor(config?: { connectionString?: string; max?: number });
  query(text: string, values?: readonly unknown[]): Promise<{ rows: unknown[]; rowCount: number }>;
  end(): Promise<void>;
}
const pgDefault: { Pool: typeof Pool };
export default pgDefault;
`,
    },
  },
  mysql2: {
    pkgJson: JSON.stringify({
      name: "mysql2",
      version: "0.0.0",
      type: "module",
      exports: { "./promise": { types: "./promise.d.ts" } },
    }),
    files: {
      "promise.d.ts": `export interface MySqlPool { end(): Promise<void>; }
export declare function createPool(uriOrConfig: string | Record<string, unknown>): MySqlPool;
const mysqlDefault: { createPool: typeof createPool };
export default mysqlDefault;
`,
    },
  },
  "better-sqlite3": {
    pkgJson: JSON.stringify({ name: "better-sqlite3", version: "0.0.0", type: "module", types: "./index.d.ts" }),
    files: {
      "index.d.ts": `export default class Database {
  constructor(filename?: string);
  close(): this;
}
`,
    },
  },
  "@prisma/client": {
    pkgJson: JSON.stringify({ name: "@prisma/client", version: "0.0.0", type: "module", types: "./index.d.ts" }),
    files: {
      "index.d.ts": `export class PrismaClient {
  constructor(options?: unknown);
  $connect(): Promise<void>;
  $disconnect(): Promise<void>;
  $queryRawUnsafe<T = unknown>(query: string, ...values: readonly unknown[]): Promise<T>;
  $executeRawUnsafe(query: string, ...values: readonly unknown[]): Promise<number>;
  $runCommandRaw(cmd: Readonly<Record<string, unknown>>): Promise<unknown>;
  $transaction<T>(fn: (tx: PrismaClient) => Promise<T>): Promise<T>;
  readonly [model: string]: unknown;
}
`,
    },
  },
  mongoose: {
    pkgJson: JSON.stringify({ name: "mongoose", version: "0.0.0", type: "module", types: "./index.d.ts" }),
    files: {
      "index.d.ts": `export type HydratedDocument<T = unknown> = T & { readonly _id: unknown };
export interface Model<T = unknown> {
  readonly modelName: string;
  find(...args: unknown[]): { lean(): Promise<T[]> };
  findById(id: unknown): { lean(): Promise<T | null> };
  create(doc: unknown): Promise<T>;
  readonly [key: string]: unknown;
}
export class Schema<T = unknown> {
  constructor(definition: Record<string, unknown>, options?: unknown);
}
export interface Connection {
  readonly models: Record<string, Model<unknown>>;
  readonly readyState: number;
  close(force?: boolean): Promise<void>;
  model<T = unknown>(name: string, schema?: unknown, collection?: string): Model<T>;
  asPromise(): Promise<this>;
  readonly db?: { admin?(): { ping?(): Promise<unknown> }; command?(cmd: Record<string, unknown>): Promise<unknown> } | undefined;
  readonly [key: string]: unknown;
}
export declare function createConnection(uri?: string, options?: unknown): Connection;
const mongooseDefault: { Schema: typeof Schema; createConnection: typeof createConnection };
export default mongooseDefault;
`,
    },
  },
  pino: {
    pkgJson: JSON.stringify({ name: "pino", version: "0.0.0", type: "module", types: "./index.d.ts" }),
    files: {
      "index.d.ts": `export default function pino(options?: unknown): unknown;\n`,
    },
  },
};

function attachVirtualPeerStubs(
  files: Record<string, string>,
  entries: readonly { relPath: string; content: string }[],
  baseDir: string,
): void {
  const joinedContent = entries.map((e) => e.content).join("\n");
  if (/from\s+["']vitest["']/.test(joinedContent)) {
    files[`${baseDir}/node_modules/vitest/package.json`] = VIRTUAL_VITEST_PKG;
    files[`${baseDir}/node_modules/vitest/index.d.ts`] = VIRTUAL_VITEST_STUB;
  }
  for (const [pkgName, def] of Object.entries(PEER_DTS_STUBS)) {
    const escaped = pkgName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`from\\s+["']${escaped}(?:/[^"']*)?["']`).test(joinedContent)) {
      files[`${baseDir}/node_modules/${pkgName}/package.json`] = def.pkgJson;
      for (const [subRel, subContent] of Object.entries(def.files)) {
        files[`${baseDir}/node_modules/${pkgName}/${subRel}`] = subContent;
      }
    }
  }
}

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
  const baseDir = entries[0]?.relPath.startsWith("virtual-examples/single/")
    ? "virtual-examples/single"
    : entries[0]?.relPath.split("/").slice(0, 2).join("/") || "virtual-examples/single";
  attachVirtualPeerStubs(files, entries, baseDir);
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
  const tsExamples = examples.filter(
    (e) => e.verificationType === "compile" || e.verificationType === "execute",
  );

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
  const homepageExamples = discoverHomepageRouteExamples(rootDir);

  const skipBreakdown: Record<string, number> = {};
  for (const ex of catalog.nonExecutable) {
    const reason = ex.skipReason || "unspecified";
    skipBreakdown[reason] = (skipBreakdown[reason] ?? 0) + 1;
  }

  console.log(`    Total Markdown Blocks:        ${catalog.all.length}`);
  console.log(`    - Executable Markdown TS:     ${catalog.executable.length}`);
  console.log(`    - Compile-Only Markdown TS:   ${catalog.compileOnly.length}`);
  console.log(`    - CLI Command Blocks:         ${catalog.cli.length}`);
  console.log(`    - Intentionally Non-Exec:     ${catalog.nonExecutable.length} (${JSON.stringify(skipBreakdown)})`);
  console.log(`    - Homepage routes.tsx Blocks: ${homepageExamples.length}\n`);

  console.log(">>> [2/4] Compiling ALL TypeScript Markdown examples (strict + erasableSyntaxOnly)...");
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

  console.log(">>> [3/4] Executing extracted Markdown tutorials + Homepage examples + runtime fixtures...");
  const mdReport = await executeMarkdownTutorialsAndExamples(catalog.all, homepageExamples, rootDir);
  const fixtureResults = await executeAllVerificationFixtures();
  const executionResults = [...mdReport.results, ...fixtureResults];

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

  for (const s of mdReport.skippedDetails) {
    console.log(`  - Skipped External [${s.id}]: ${s.reason}`);
  }

  console.log(">>> [4/4] Verifying JSON config blocks...");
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
  console.log(`  ✓ All ${catalog.all.length} documentation code blocks classified with explicit status.\n`);

  const durationMs = performance.now() - t0;

  const summary: VerificationSuiteSummary = {
    totalDiscovered: catalog.all.length,
    totalExecutable: catalog.executable.length,
    totalCompiled: compilationResults.length,
    totalExecuted: executionResults.length,
    totalMarkdownTutorials: mdReport.totalTutorials,
    passedMarkdownTutorials: mdReport.passedTutorials,
    failedMarkdownTutorials: mdReport.failedTutorials,
    skippedExternalTutorials: mdReport.skippedExternalTutorials,
    homepageExamplesCompiled: mdReport.homepageCompiled,
    homepageExamplesExecuted: mdReport.homepageExecuted,
    totalNonExecutable: catalog.nonExecutable.length,
    skipBreakdown,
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
        executableTsBlocks: summary.totalExecutable,
        compileOnlyTsBlocks: catalog.compileOnly.length,
        compilationUnits: summary.totalCompiled,
        passedCompilations: summary.passedCompilations,
        failedCompilations: summary.failedCompilations,
        markdownTutorialsExecuted: summary.totalMarkdownTutorials,
        passedMarkdownTutorials: summary.passedMarkdownTutorials,
        failedMarkdownTutorials: summary.failedMarkdownTutorials,
        skippedExternalTutorials: summary.skippedExternalTutorials,
        homepageExamplesCompiled: summary.homepageExamplesCompiled,
        homepageExamplesExecuted: summary.homepageExamplesExecuted,
        runtimeFixtures: fixtureResults.length,
        totalExecutionUnits: summary.totalExecuted,
        passedExecutions: summary.passedExecutions,
        failedExecutions: summary.failedExecutions,
        totalAssertions: summary.totalAssertions,
        passedAssertions: summary.passedAssertions,
        failedAssertions: summary.failedAssertions,
        cliBlocks: catalog.cli.length,
        nonExecutableBlocks: summary.totalNonExecutable,
        skipBreakdown: summary.skipBreakdown,
        skippedExternalDetails: mdReport.skippedDetails,
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );

  const allPassed = failedCompilations === 0 && failedExecutions === 0 && failedAssertions === 0;
  console.log("======================================================================");
  console.log(`DOCUMENTATION VERIFICATION RESULTS: ${allPassed ? "PASSED" : "FAILED"}`);
  console.log(`- Total Code Blocks Audited: ${summary.totalDiscovered}`);
  console.log(`- TypeScript Compilations:   ${summary.passedCompilations}/${summary.totalCompiled} passed`);
  console.log(`- Markdown Tutorial Suites:  ${summary.passedMarkdownTutorials}/${summary.totalMarkdownTutorials} passed (skipped external: ${summary.skippedExternalTutorials})`);
  console.log(`- Homepage routes.tsx TS:    ${summary.homepageExamplesCompiled} compiled, ${summary.homepageExamplesExecuted} executed`);
  console.log(`- Legacy Fixture Scenarios:  ${fixtureResults.filter((f) => f.passed).length}/${fixtureResults.length} passed`);
  console.log(`- Assertions Verified:       ${summary.passedAssertions}/${summary.totalAssertions} passed`);
  console.log(`- Non-Executable Classified: ${summary.totalNonExecutable} (${JSON.stringify(skipBreakdown)})`);
  console.log(`- Total Duration:            ${(durationMs / 1000).toFixed(2)}s`);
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
