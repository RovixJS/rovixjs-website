import { spawnSync } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import type { DiscoveredExample, ExecutionAssertionResult, ExecutionResult } from "./types.ts";
import type { HomepageDiscoveredExample } from "./discovery.ts";

export interface MarkdownTutorialRunReport {
  readonly results: readonly ExecutionResult[];
  readonly totalTutorials: number;
  readonly passedTutorials: number;
  readonly failedTutorials: number;
  readonly skippedExternalTutorials: number;
  readonly skippedDetails: readonly { readonly id: string; readonly reason: string }[];
  readonly homepageCompiled: number;
  readonly homepageExecuted: number;
}

const RUNTIME_VITEST_SHIM = `
import assert from "node:assert/strict";

const beforeAllHooks = [];
const afterAllHooks = [];
const tests = [];

export function describe(_name, fn) {
  fn();
}
export function beforeAll(fn) {
  beforeAllHooks.push(fn);
}
export function afterAll(fn) {
  afterAllHooks.push(fn);
}
export function it(name, fn) {
  tests.push({ name, fn });
}
export const test = it;

function deepEqual(actual, expected) {
  assert.deepEqual(actual, expected);
}

export function expect(actual) {
  const api = {
    toBe(expected) {
      assert.strictEqual(actual, expected);
    },
    toEqual(expected) {
      deepEqual(actual, expected);
    },
    toStrictEqual(expected) {
      deepEqual(actual, expected);
    },
    toContain(expected) {
      assert.ok(String(actual).includes(String(expected)), \`Expected \${actual} to contain \${expected}\`);
    },
    toBeDefined() {
      assert.notStrictEqual(actual, undefined);
    },
    toBeUndefined() {
      assert.strictEqual(actual, undefined);
    },
    toBeNull() {
      assert.strictEqual(actual, null);
    },
    toBeTruthy() {
      assert.ok(actual);
    },
    toBeGreaterThan(n) {
      assert.ok(Number(actual) > n, \`Expected \${actual} > \${n}\`);
    },
    toHaveLength(n) {
      assert.strictEqual(actual.length, n);
    },
    toThrow() {
      assert.throws(actual);
    },
    get rejects() {
      return {
        async toThrow() {
          await assert.rejects(actual);
        },
      };
    },
  };
  return api;
}

export async function __runCollectedTests() {
  for (const h of beforeAllHooks) await h();
  try {
    for (const t of tests) {
      await t.fn();
    }
  } finally {
    for (const h of afterAllHooks.slice().reverse()) await h();
  }
}
`;

const RUNTIME_VITEST_DTS = `
export declare function describe(name: string, fn: () => void): void;
export declare function it(name: string, fn: () => unknown): void;
export declare const test: typeof it;
export declare function beforeAll(fn: () => unknown): void;
export declare function afterAll(fn: () => unknown): void;
export interface ExpectChain {
  toBe(expected: unknown): void;
  toEqual(expected: unknown): void;
  toStrictEqual(expected: unknown): void;
  toContain(expected: unknown): void;
  toBeDefined(): void;
  toBeUndefined(): void;
  toBeNull(): void;
  toBeTruthy(): void;
  toBeGreaterThan(n: number): void;
  toHaveLength(n: number): void;
  toThrow(): void;
  readonly rejects: { toThrow(): Promise<void> };
}
export declare function expect(value: unknown): ExpectChain;
`;

function symlinkJunction(target: string, linkPath: string): void {
  fs.mkdirSync(path.dirname(linkPath), { recursive: true });
  if (!fs.existsSync(linkPath)) {
    fs.symlinkSync(target, linkPath, process.platform === "win32" ? "junction" : "dir");
  }
}

function linkSandboxDeps(sandboxDir: string, rootDir: string, includeVitestRuntime = false): void {
  const nm = path.join(sandboxDir, "node_modules");
  fs.mkdirSync(nm, { recursive: true });
  symlinkJunction(path.join(rootDir, "node_modules/@rovixjs-internal"), path.join(nm, "@rovixjs-internal"));
  symlinkJunction(path.join(rootDir, "node_modules/create-rovixjs"), path.join(nm, "create-rovixjs"));
  symlinkJunction(path.join(rootDir, "node_modules/zod"), path.join(nm, "zod"));
  symlinkJunction(path.join(rootDir, "node_modules/typescript"), path.join(nm, "typescript"));
  symlinkJunction(path.join(rootDir, "node_modules/@types"), path.join(nm, "@types"));
  if (includeVitestRuntime) {
    const vitestDir = path.join(nm, "vitest");
    fs.mkdirSync(vitestDir, { recursive: true });
    fs.writeFileSync(
      path.join(vitestDir, "package.json"),
      JSON.stringify({ name: "vitest", version: "0.0.0", type: "module", main: "./index.js", types: "./index.d.ts" }),
    );
    fs.writeFileSync(path.join(vitestDir, "index.js"), RUNTIME_VITEST_SHIM);
    fs.writeFileSync(path.join(vitestDir, "index.d.ts"), RUNTIME_VITEST_DTS);
  }
}

function initProjectFiles(dir: string, extraTypesDir = false): void {
  fs.writeFileSync(
    path.join(dir, "package.json"),
    JSON.stringify({ name: "md-verify-sandbox", type: "module", private: true }, null, 2),
  );
  const includes = extraTypesDir ? ["src/**/*.ts", "tests/**/*.ts", "types/**/*.d.ts"] : ["src/**/*.ts", "tests/**/*.ts"];
  fs.writeFileSync(
    path.join(dir, "tsconfig.json"),
    JSON.stringify(
      {
        compilerOptions: {
          target: "ES2023",
          module: "NodeNext",
          moduleResolution: "NodeNext",
          outDir: "dist",
          rootDir: ".",
          strict: true,
          exactOptionalPropertyTypes: true,
          erasableSyntaxOnly: true,
          skipLibCheck: true,
        },
        include: includes,
      },
      null,
      2,
    ),
  );
}

function compileSandboxTsc(dir: string, rootDir: string): void {
  const tscBin = path.join(rootDir, "node_modules/typescript/bin/tsc");
  const r = spawnSync(process.execPath, [tscBin, "-p", path.join(dir, "tsconfig.json")], {
    cwd: dir,
    encoding: "utf8",
  });
  if (r.status !== 0) {
    throw new Error(`tsc failed in ${dir}:\n${r.stdout}\n${r.stderr}`);
  }
}

function runCompiledFile(jsRelPath: string, cwd: string, timeoutMs = 15000): string {
  const r = spawnSync(process.execPath, [path.join(cwd, jsRelPath)], {
    cwd,
    encoding: "utf8",
    timeout: timeoutMs,
  });
  if (r.status !== 0) {
    throw new Error(`node ${jsRelPath} exited ${r.status}:\n${r.stdout}\n${r.stderr}`);
  }
  return r.stdout.trim();
}

function runVitestJsFile(jsRelPath: string, cwd: string, timeoutMs = 15000): string {
  const runnerCode = `
import { pathToFileURL } from "node:url";
import { __runCollectedTests } from "vitest";
await import(pathToFileURL(${JSON.stringify(path.join(cwd, jsRelPath))}).href);
await __runCollectedTests();
`;
  const r = spawnSync(process.execPath, ["--input-type=module", "-e", runnerCode], {
    cwd,
    encoding: "utf8",
    timeout: timeoutMs,
  });
  if (r.status !== 0) {
    throw new Error(`vitest shim ${jsRelPath} exited ${r.status}:\n${r.stdout}\n${r.stderr}`);
  }
  return r.stdout.trim();
}

function resolvePinoStoreDir(rootDir: string): string | null {
  const localPino = path.join(rootDir, "node_modules/pino");
  if (fs.existsSync(localPino)) return path.join(rootDir, "node_modules");
  const siblingPinoBase = path.resolve(rootDir, "../rovixjs/node_modules/.pnpm/pino@9.6.0/node_modules");
  if (fs.existsSync(path.join(siblingPinoBase, "pino"))) return siblingPinoBase;
  return null;
}

function attachPinoSandboxDeps(dir: string, rootDir: string, pinoStore: string): void {
  // Copy @rovixjs-internal so logger-pino's createRequire resolves pino inside dir/node_modules
  const scopeDir = path.join(dir, "node_modules/@rovixjs-internal");
  fs.rmSync(scopeDir, { recursive: true, force: true });
  fs.cpSync(path.join(rootDir, "node_modules/@rovixjs-internal"), scopeDir, { recursive: true });
  for (const dep of fs.readdirSync(pinoStore)) {
    const target = path.join(pinoStore, dep);
    const dest = path.join(dir, "node_modules", dep);
    if (dep.startsWith("@") && fs.statSync(target).isDirectory()) {
      fs.mkdirSync(dest, { recursive: true });
      for (const sub of fs.readdirSync(target)) {
        symlinkJunction(path.join(target, sub), path.join(dest, sub));
      }
    } else {
      symlinkJunction(target, dest);
    }
  }
}

function writeFilesFromMap(dir: string, entries: ReadonlyMap<string, string>): void {
  for (const [relPath, content] of entries) {
    const cleanRel = relPath.replace(/^\.?\//, "");
    const abs = path.join(dir, cleanRel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, "utf8");
  }
}

function namedBlocksBySlug(allExamples: readonly DiscoveredExample[], slug: string): Map<string, string> {
  const map = new Map<string, string>();
  for (const ex of allExamples) {
    if (ex.source.docSlug !== slug || ex.language !== "typescript") continue;
    if (ex.filename && ex.filename.includes("/")) {
      map.set(ex.filename.replace(/^\.?\//, ""), ex.content);
    }
  }
  return map;
}

async function runCase(
  id: string,
  title: string,
  fn: (check: (desc: string, ok: boolean, err?: string) => void) => Promise<void> | void,
): Promise<ExecutionResult> {
  const t0 = performance.now();
  const assertions: ExecutionAssertionResult[] = [];
  const check = (desc: string, ok: boolean, err?: string) => {
    assertions.push({ description: desc, passed: ok, error: err });
    if (!ok) throw new Error(`${desc}${err ? `: ${err}` : ""}`);
  };
  let passed = false;
  let error: string | undefined;
  try {
    await fn(check);
    passed = assertions.every((a) => a.passed);
  } catch (err) {
    passed = false;
    error = err instanceof Error ? err.message : String(err);
  }
  return {
    id,
    title,
    passed,
    durationMs: performance.now() - t0,
    assertions,
    error,
  };
}

export async function executeMarkdownTutorialsAndExamples(
  allExamples: readonly DiscoveredExample[],
  homepageExamples: readonly HomepageDiscoveredExample[],
  rootDir = process.cwd(),
): Promise<MarkdownTutorialRunReport> {
  // Occupy TCP port 3000 during Markdown tutorial execution if not already bound,
  // ensuring any hidden fixed-port 3000 collision is caught immediately.
  let portHolder: net.Server | null = null;
  await new Promise<void>((resolve) => {
    const srv = net.createServer();
    srv.once("error", () => resolve());
    srv.listen(3000, "127.0.0.1", () => {
      portHolder = srv;
      resolve();
    });
  });

  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "rovix-md-exec-"));
  const results: ExecutionResult[] = [];
  const skippedDetails: { id: string; reason: string }[] = [];
  let homepageCompiled = 0;
  let homepageExecuted = 0;

  try {
    // 1. Beginner Projects (Hello World + Tasks API)
    results.push(
      await runCase("md:beginner-projects", "Markdown Tutorial: Beginner Projects (Hello + Tasks API)", (check) => {
        const begBlocks = namedBlocksBySlug(allExamples, "beginner-projects");
        const helloCode = begBlocks.get("src/hello-api.ts");
        if (!helloCode) throw new Error("Missing src/hello-api.ts in docs/tutorials/BEGINNER_PROJECTS.md");
        const dir1 = path.join(tempRoot, "beg-hello");
        linkSandboxDeps(dir1, rootDir);
        initProjectFiles(dir1);
        writeFilesFromMap(dir1, new Map([["src/hello-api.ts", helloCode]]));
        compileSandboxTsc(dir1, rootDir);
        const out1 = runCompiledFile("dist/src/hello-api.js", dir1);
        check("Beginner Hello API executes and verifies HTTP greeting endpoint", out1.includes("Verified greeting:"));

        const tasksBlocks = namedBlocksBySlug(allExamples, "beginner-projects");
        const dir2 = path.join(tempRoot, "beg-tasks");
        linkSandboxDeps(dir2, rootDir);
        initProjectFiles(dir2);
        writeFilesFromMap(
          dir2,
          new Map([
            ["src/tasks.store.ts", tasksBlocks.get("src/tasks.store.ts") ?? ""],
            ["src/tasks.validator.ts", tasksBlocks.get("src/tasks.validator.ts") ?? ""],
            ["src/server.ts", tasksBlocks.get("src/server.ts") ?? ""],
          ]),
        );
        compileSandboxTsc(dir2, rootDir);
        const out2 = runCompiledFile("dist/src/server.js", dir2);
        check("Beginner Tasks multi-file project verifies 400, 201, 200, 204", out2.includes("Beginner Tasks API flow verified!"));
      }),
    );

    // 2. Track A: Functional Development
    results.push(
      await runCase("md:track-a-functional", "Markdown Track A: Functional Users CRUD API", (check) => {
        const blocks = namedBlocksBySlug(allExamples, "functional-development");
        const dir = path.join(tempRoot, "track-a");
        linkSandboxDeps(dir, rootDir);
        initProjectFiles(dir);
        writeFilesFromMap(dir, blocks);
        compileSandboxTsc(dir, rootDir);
        runCompiledFile("dist/src/functional/users-api.verify.js", dir);
        check("Extracted users-api.verify.ts passes CRUD, 409, and strict PATCH checks", true);
        runCompiledFile("dist/src/functional/users-api.test.js", dir);
        check("Extracted users-api.test.ts unit test passes without import side effects", true);
      }),
    );

    // 3. Track B: Class-Based Development
    results.push(
      await runCase("md:track-b-class", "Markdown Track B: Class-Based Users CRUD API", (check) => {
        const blocks = namedBlocksBySlug(allExamples, "class-based-development");
        const dir = path.join(tempRoot, "track-b");
        linkSandboxDeps(dir, rootDir);
        initProjectFiles(dir);
        writeFilesFromMap(dir, blocks);
        compileSandboxTsc(dir, rootDir);
        runCompiledFile("dist/src/class-based/users-api.verify.js", dir);
        check("Extracted class users-api.verify.ts passes CRUD, 409, and strict PATCH checks", true);
        runCompiledFile("dist/src/class-based/users-override.test.js", dir);
        check("Extracted users-override.test.ts swaps repository via DI override cleanly", true);
      }),
    );

    // 4. CRUD Tutorial (via Vitest shim executing extracted tests/users.test.ts)
    results.push(
      await runCase("md:crud-tutorial", "Markdown Tutorial: Users CRUD API + Vitest Suite", (check) => {
        const blocks = namedBlocksBySlug(allExamples, "crud-tutorial");
        const runnableFiles = new Map(blocks);
        // src/server.ts binds long-running port 3000 listener intentionally; compile all 6 files first, then verify tests/users.test.ts
        const dir = path.join(tempRoot, "crud-tutorial");
        linkSandboxDeps(dir, rootDir, true);
        initProjectFiles(dir);
        writeFilesFromMap(dir, runnableFiles);
        compileSandboxTsc(dir, rootDir);
        runVitestJsFile("dist/tests/users.test.js", dir);
        check("Extracted CRUD_TUTORIAL.md multi-file app & tests/users.test.ts pass HTTP CRUD lifecycle", true);
      }),
    );

    // 5. E-Commerce Orders Tutorial
    results.push(
      await runCase("md:ecommerce-tutorial", "Markdown Tutorial: Multi-Feature E-Commerce Orders API", (check) => {
        const blocks = namedBlocksBySlug(allExamples, "ecommerce-api-tutorial");
        const dir = path.join(tempRoot, "ecommerce");
        linkSandboxDeps(dir, rootDir);
        initProjectFiles(dir);
        writeFilesFromMap(dir, blocks);
        compileSandboxTsc(dir, rootDir);
        const out = runCompiledFile("dist/src/main.js", dir);
        check("Extracted catalog + orders features verify 201, 409 stock exhaustion, and 400 validation", out.includes("E-Commerce multi-feature order flow verified!"));
      }),
    );

    // 6. Production API Tutorial (checks real pino availability cleanly without mocking runtime!)
    const pinoStore = resolvePinoStoreDir(rootDir);
    if (pinoStore) {
      results.push(
        await runCase("md:production-api", "Markdown Tutorial: Production REST API (with real Pino)", (check) => {
          const blocks = namedBlocksBySlug(allExamples, "production-api-tutorial");
          const dir = path.join(tempRoot, "prod-api");
          linkSandboxDeps(dir, rootDir);
          attachPinoSandboxDeps(dir, rootDir, pinoStore);
          initProjectFiles(dir);
          writeFilesFromMap(dir, blocks);
          compileSandboxTsc(dir, rootDir);
          const out = runCompiledFile("dist/src/production-server.js", dir);
          check("Extracted production-server.ts executes config redaction, Pino logging, security headers, and Prometheus /metrics", out.includes("Production REST API verified cleanly!"));
        }),
      );
    } else {
      skippedDetails.push({
        id: "md:production-api",
        reason: "Requires optional peer dependency 'pino' (not installed in website node_modules)",
      });
    }

    // 7. Testing Guide Suites
    results.push(
      await runCase("md:testing-guide", "Markdown Guide: Testing Guide Suites", (check) => {
        const blocks = namedBlocksBySlug(allExamples, "testing");
        const dir = path.join(tempRoot, "testing-guide");
        linkSandboxDeps(dir, rootDir, true);
        initProjectFiles(dir);
        writeFilesFromMap(dir, blocks);
        compileSandboxTsc(dir, rootDir);
        runVitestJsFile("dist/tests/in-memory-vitest.test.js", dir);
        check("Extracted tests/in-memory-vitest.test.ts passes in-memory dispatch assertions", true);
        for (const rel of [
          "dist/tests/health-endpoint.test.js",
          "dist/src/orders.unit.test.js",
          "dist/src/orders.overrides.test.js",
          "dist/src/exercises/ex1-config-failure.test.js",
          "dist/src/exercises/ex2-db-spans.test.js",
          "dist/tests/tasks.test.js",
        ]) {
          runCompiledFile(rel, dir);
        }
        check("All 6 standalone assert test files in TESTING.md compile and pass", true);
      }),
    );

    // 8. Runnable Guide Quickstarts & Exercises (independent executable Markdown snippets)
    results.push(
      await runCase("md:runnable-guides", "Markdown Guides: Standalone Runnable Examples", (check) => {
        const targets: { slug: string; file: string; expectSub?: string }[] = [
          { slug: "core-concepts", file: "src/di-quickstart.ts" },
          { slug: "core-concepts", file: "src/exercises/ex1-request-scope.ts" },
          { slug: "application-lifecycle", file: "src/lifecycle-quickstart.ts", expectSub: "dispose:queue-channel" },
          { slug: "application-lifecycle", file: "src/rollback-demo.ts", expectSub: "Is init error: true" },
          { slug: "application-lifecycle", file: "src/exercises/ex1-reverse-cleanup.ts", expectSub: "second-resource" },
          { slug: "http-and-error-handling", file: "src/http-errors-quickstart.ts" },
          { slug: "validation", file: "src/validation-quickstart.ts" },
          { slug: "security", file: "src/security-quickstart.ts" },
          { slug: "database-integration", file: "src/database-quickstart.ts" },
          { slug: "database-integration", file: "src/exercises/ex2-multi-health.ts" },
          ...(pinoStore ? [{ slug: "observability", file: "src/observability-quickstart.ts" }] : []),
        ];
        if (!pinoStore) {
          skippedDetails.push({
            id: "md:runnable-guides/observability-quickstart",
            reason: "Requires optional peer dependency 'pino' (not installed in website node_modules)",
          });
        }
        const dir = path.join(tempRoot, "runnable-guides");
        linkSandboxDeps(dir, rootDir);
        if (pinoStore) {
          attachPinoSandboxDeps(dir, rootDir, pinoStore);
        }
        initProjectFiles(dir);
        let idx = 0;
        const entryMap: { rel: string; expectSub?: string }[] = [];
        for (const t of targets) {
          const blocks = namedBlocksBySlug(allExamples, t.slug);
          const code = blocks.get(t.file);
          if (!code) throw new Error(`Missing ${t.file} in docs/${t.slug}`);
          const uniqueRel = `src/run_${String(++idx).padStart(2, "0")}_${path.basename(t.file)}`;
          writeFilesFromMap(dir, new Map([[uniqueRel, code]]));
          entryMap.push({ rel: uniqueRel.replace(/\.ts$/, ".js"), expectSub: t.expectSub });
        }
        compileSandboxTsc(dir, rootDir);
        for (const item of entryMap) {
          const out = runCompiledFile(`dist/${item.rel}`, dir);
          if (item.expectSub) {
            assertContain(out, item.expectSub, item.rel);
          }
        }
        check(`Compiled and executed ${targets.length} standalone runnable guide files with port 3000 busy`, true);
      }),
    );

    // 8B. Authentication Guide E2E Verification
    results.push(
      await runCase("md:auth-guide", "Markdown Guide: Authentication & RBAC Guards", (check) => {
        const blocks = namedBlocksBySlug(allExamples, "authentication-guide");
        const dir = path.join(tempRoot, "auth-guide");
        linkSandboxDeps(dir, rootDir);
        initProjectFiles(dir);
        writeFilesFromMap(dir, blocks);
        compileSandboxTsc(dir, rootDir);
        const out = runCompiledFile("dist/src/auth-verify.js", dir);
        check("Extracted auth-app.ts + auth-verify.ts enforce 401/403 RFC 7807 responses", out.includes("Authentication & RBAC guards verified cleanly!"));
      }),
    );

    // 8C. Pagination Guide E2E Verification
    results.push(
      await runCase("md:pagination-guide", "Markdown Guide: Pagination Validation & Bounds", (check) => {
        const blocks = namedBlocksBySlug(allExamples, "pagination-guide");
        const dir = path.join(tempRoot, "pagination-guide");
        linkSandboxDeps(dir, rootDir);
        initProjectFiles(dir);
        writeFilesFromMap(dir, blocks);
        compileSandboxTsc(dir, rootDir);
        const out = runCompiledFile("dist/src/pagination-verify.js", dir);
        check("Extracted pagination-app.ts + pagination-verify.ts verify 200 metadata & 400 allowlist rejection", out.includes("Pagination allowlist & RFC 7807 validation verified cleanly!"));
      }),
    );

    // 9. Homepage src/shared/routes.tsx codeExamples
    results.push(
      await runCase("homepage:routes-examples", "Homepage Interactive Studio: routes.tsx TypeScript Examples", (check) => {
        const tsBlocks = homepageExamples.filter((e) => e.language === "typescript");
        const dir = path.join(tempRoot, "homepage");
        linkSandboxDeps(dir, rootDir);
        initProjectFiles(dir, true);
        fs.mkdirSync(path.join(dir, "types"), { recursive: true });
        fs.mkdirSync(path.join(dir, "src/features/users"), { recursive: true });
        fs.writeFileSync(
          path.join(dir, "src/features/users/schema.ts"),
          `export const users = { id: "id", createdAt: "createdAt" } as const;\n`,
        );
        fs.writeFileSync(
          path.join(dir, "types/peers.d.ts"),
          `declare module "drizzle-orm" {
  export function eq(col: unknown, val: unknown): unknown;
  export function desc(col: unknown): unknown;
}
declare module "drizzle-orm/node-postgres" {
  export interface NodePgDatabase {
    readonly $client?: unknown;
    execute(query: unknown): Promise<unknown>;
    transaction<T>(fn: (tx: NodePgDatabase) => Promise<T>): Promise<T>;
    insert(t: unknown): { values(v: unknown): { returning(): Promise<unknown[]> } };
    select(): { from(t: unknown): { where(c: unknown): Promise<unknown[]>; limit(n: number): { offset(o: number): { orderBy(o: unknown): Promise<unknown[]> } } } };
    update(t: unknown): { set(v: unknown): { where(c: unknown): { returning(): Promise<unknown[]> } } };
    delete(t: unknown): { where(c: unknown): Promise<unknown> };
  }
  export function drizzle(pool: unknown): NodePgDatabase;
}
declare module "pg" {
  export default class Pg {
    static Pool: new (opts: { connectionString?: string }) => unknown;
  }
}
`,
        );
        const files = new Map<string, string>();
        for (const item of tsBlocks) {
          files.set(item.filename, item.code);
        }
        writeFilesFromMap(dir, files);
        compileSandboxTsc(dir, rootDir);
        homepageCompiled = tsBlocks.length;
        check(`All ${tsBlocks.length} Homepage TS examples compile under strict + exactOptionalPropertyTypes + erasableSyntaxOnly`, true);

        const runnable = ["minimal-server", "constructor-di", "security-suite"];
        for (const id of runnable) {
          const item = tsBlocks.find((x) => x.id === id);
          if (!item) throw new Error(`Missing homepage example ${id}`);
          runCompiledFile(`dist/${item.filename.replace(/\.ts$/, ".js")}`, dir);
          homepageExecuted++;
        }
        check(`Executed ${homepageExecuted} runnable Homepage examples cleanly`, true);
      }),
    );
  } finally {
    if (portHolder) {
      (portHolder as net.Server).close();
    }
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }

  const passedTutorials = results.filter((r) => r.passed).length;
  const failedTutorials = results.filter((r) => !r.passed).length;

  return {
    results,
    totalTutorials: results.length,
    passedTutorials,
    failedTutorials,
    skippedExternalTutorials: skippedDetails.length,
    skippedDetails,
    homepageCompiled,
    homepageExecuted,
  };
}

function assertContain(haystack: string, needle: string, label: string): void {
  if (!haystack.includes(needle)) {
    throw new Error(`Expected output of ${label} to contain "${needle}", got: "${haystack}"`);
  }
}
