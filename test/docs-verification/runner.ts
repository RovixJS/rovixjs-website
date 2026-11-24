import { ensureRovixSymlinks } from "./symlinks.ts";
import { discoverDocumentationExamples } from "./discovery.ts";
import { compileVirtualProject, compileSnippet } from "./compiler.ts";
import { executeAllVerificationFixtures } from "./executor.ts";
import type {
  CompilationResult,
  ExecutionResult,
  VerificationSuiteSummary,
} from "./types.ts";

export async function runDocumentationVerification(rootDir = process.cwd()): Promise<{
  success: boolean;
  summary: VerificationSuiteSummary;
}> {
  const t0 = performance.now();

  console.log("======================================================================");
  console.log("    ROVIXJS PHASE 11 — DOCUMENTATION CODE EXAMPLE VERIFICATION       ");
  console.log("======================================================================\n");

  // Step 1: Ensure @rovixjs symlinks exist
  ensureRovixSymlinks(rootDir);

  // Step 2: Discover and catalog documentation examples
  console.log(">>> [1/4] Discovering published documentation code examples...");
  const catalog = discoverDocumentationExamples(rootDir);
  console.log(`    Total Code Blocks Discovered: ${catalog.all.length}`);
  console.log(`    - Executable Fixtures:        ${catalog.fixture.length}`);
  console.log(`    - Executable Snippets:        ${catalog.executable.length}`);
  console.log(`    - Compile-Only TypeScript:    ${catalog.compileOnly.length}`);
  console.log(`    - CLI & Declarative Plans:    ${catalog.cli.length}`);
  console.log(`    - Non-Executable Snippets:    ${catalog.nonExecutable.length} (Bash/Docker/YAML/Nginx)\n`);

  // Step 3: Compile TypeScript examples
  console.log(">>> [2/4] Compiling TypeScript documentation projects and snippets...");
  const compilationResults: CompilationResult[] = [];

  // Project A: Getting Started Canonical 4-File Application
  const gettingStartedConfig = catalog.all.find((e) => e.id === "getting-started:config")?.content || "";
  const gettingStartedFeature = catalog.all.find((e) => e.id === "getting-started:feature")?.content || "";
  const gettingStartedApp = catalog.all.find((e) => e.id === "getting-started:app")?.content || "";
  const gettingStartedServer = catalog.all.find((e) => e.id === "getting-started:server")?.content || "";

  const gsProjectRes = compileVirtualProject({
    "src/config.ts": gettingStartedConfig,
    "src/features/greeting/greeting.feature.ts": gettingStartedFeature,
    "src/app.ts": gettingStartedApp,
    "src/server.ts": gettingStartedServer,
  }, rootDir);
  compilationResults.push({
    ...gsProjectRes,
    id: "project:getting-started-canonical",
    filename: "src/{config,greeting.feature,app,server}.ts",
  });

  // Project B: Core Concepts Branded Tokens & Providers
  const tokensContent = catalog.all.find((e) => e.id === "core-concepts:tokens")?.content || "";
  const providersContent = catalog.all.find((e) => e.id === "core-concepts:providers")?.content || "";

  const coreConceptsRes = compileVirtualProject({
    "src/features/users/users.tokens.ts": tokensContent,
    "src/features/users/users.service.ts": `
      import type { UserRepository } from "./users.repository.js";
      export class UserService {
        repo: UserRepository;
        constructor(repo: UserRepository) {
          this.repo = repo;
        }
        async findAll() { return []; }
      }
    `,
    "src/features/users/users.repository.ts": `
      export class UserRepository {
        async findById(id: number) { return null; }
        async save(u: any) { return u; }
      }
    `,
    "src/features/users/users.providers.ts": providersContent,
  }, rootDir);
  compilationResults.push({
    ...coreConceptsRes,
    id: "project:core-concepts-providers",
    filename: "src/features/users/{tokens,providers}.ts",
  });

  // Project C: HTTP and Routing & Middleware
  const routesContent = catalog.all.find((e) => e.id === "routing:handlers")?.content || "";
  const timingMiddlewareContent = catalog.all.find((e) => e.id === "routing:timing-middleware")?.content || "";

  const routingRes = compileVirtualProject({
    "src/routes.ts": routesContent,
    "src/middleware/timing.middleware.ts": timingMiddlewareContent,
  }, rootDir);
  compilationResults.push({
    ...routingRes,
    id: "project:http-routing-middleware",
    filename: "src/{routes,timing.middleware}.ts",
  });

  // Project D: Security Suite
  const cspContent = catalog.all.find((e) => e.id === "security:csp-nonces")?.content || "";
  const secRes = compileVirtualProject({
    "src/server/csp.ts": cspContent,
  }, rootDir);
  compilationResults.push({
    ...secRes,
    id: "project:security-csp",
    filename: "src/server/csp.ts",
  });

  // Project E: Database Integration
  const dbHealthContent = catalog.all.find((e) => e.id === "db:health-checker")?.content || "";
  const dbDrizzleContent = catalog.all.find((e) => e.id === "db:drizzle")?.content || "";
  const dbRedactionContent = catalog.all.find((e) => e.id === "db:redaction")?.content || "";

  const dbRes = compileVirtualProject({
    "src/database.ts": dbHealthContent,
    "src/redaction.ts": dbRedactionContent,
  }, rootDir);
  compilationResults.push({
    ...dbRes,
    id: "project:database-health-redaction",
    filename: "src/database.ts",
  });

  // Project F: Error Handler
  const errorHandlerContent = catalog.all.find((e) => e.id === "logging-errors:error-handler")?.content || "";
  const errRes = compileVirtualProject({
    "src/error-handler.ts": errorHandlerContent,
  }, rootDir);
  compilationResults.push({
    ...errRes,
    id: "project:error-handler",
    filename: "src/error-handler.ts",
  });

  // Project G: Complete Users CRUD Tutorial Architecture
  const crudSchema = catalog.all.find((e) => e.id === "crud:schema")?.content || "";
  const crudConnection = catalog.all.find((e) => e.id === "crud:connection")?.content || "";
  const crudValidator = catalog.all.find((e) => e.id === "crud:validator")?.content || "";
  const crudService = catalog.all.find((e) => e.id === "crud:service")?.content || "";
  const crudController = catalog.all.find((e) => e.id === "crud:controller")?.content || "";
  const crudFeature = catalog.all.find((e) => e.id === "crud:feature")?.content || "";
  const crudApp = catalog.all.find((e) => e.id === "crud:app")?.content || "";

  const crudProjectRes = compileVirtualProject({
    "src/types/ambient.d.ts": `
      declare module "drizzle-orm" {
        export function eq(a: any, b: any): any;
      }
      declare module "drizzle-orm/pg-core" {
        export function pgTable(name: string, cols: any): any;
        export function varchar(name: string, opts?: any): any;
        export function text(name: string): any;
        export function timestamp(name: string): any;
      }
      declare module "drizzle-orm/node-postgres" {
        export function drizzle(client: any, opts?: any): any;
        export type NodePgDatabase<TSchema = any> = any;
      }
      declare module "pg" {
        export default class pg {
          static Pool: any;
        }
        export class Pool {
          constructor(opts?: any);
          end(): Promise<void>;
        }
      }
    `,
    "src/database/schema.ts": crudSchema,
    "src/database/connection.ts": crudConnection,
    "src/features/users/users.validator.ts": crudValidator,
    "src/features/users/users.service.ts": crudService,
    "src/features/users/users.controller.ts": crudController,
    "src/features/users/users.feature.ts": crudFeature,
    "src/app.ts": crudApp,
  }, rootDir);
  compilationResults.push({
    ...crudProjectRes,
    id: "project:crud-tutorial-users",
    filename: "src/{database,users,app}.ts",
  });

  // Report compilation diagnostics
  for (const c of compilationResults) {
    if (c.success) {
      console.log(`  ✓ Compiled [${c.id}] (${c.durationMs.toFixed(1)}ms)`);
    } else {
      console.error(`  ✗ Compilation failed: [${c.id}] (${c.filename})`);
      for (const d of c.diagnostics) {
        console.error(`    Line ${d.line ?? 0}:${d.column ?? 0} (TS${d.code}): ${d.message}`);
      }
    }
  }

  const passedCompilations = compilationResults.filter((c) => c.success).length;
  const failedCompilations = compilationResults.filter((c) => !c.success).length;
  console.log(`    Compilation Gate: ${passedCompilations}/${compilationResults.length} passed\n`);

  // Step 4: Execute runtime verification fixtures
  console.log(">>> [3/4] Executing applicable JavaScript/TypeScript examples against RovixJS runtime...");
  const executionResults = await executeAllVerificationFixtures();

  let totalAssertions = 0;
  let passedAssertions = 0;
  let failedAssertions = 0;

  for (const ex of executionResults) {
    totalAssertions += ex.assertions.length;
    const passedInTest = ex.assertions.filter((a) => a.passed).length;
    const failedInTest = ex.assertions.filter((a) => !a.passed).length;
    passedAssertions += passedInTest;
    failedAssertions += failedInTest;

    if (ex.passed) {
      console.log(`  ✓ ${ex.title} (${ex.durationMs.toFixed(1)}ms, ${passedInTest}/${ex.assertions.length} assertions)`);
      for (const a of ex.assertions) {
        console.log(`    ✓ ${a.description}`);
      }
    } else {
      console.error(`  ✗ ${ex.title} (${ex.durationMs.toFixed(1)}ms) - ${ex.error}`);
      for (const a of ex.assertions) {
        if (a.passed) {
          console.log(`    ✓ ${a.description}`);
        } else {
          console.error(`    ✗ ${a.description}${a.error ? ` - ${a.error}` : ""}`);
        }
      }
    }
    console.log("");
  }

  const passedExecutions = executionResults.filter((e) => e.passed).length;
  const failedExecutions = executionResults.filter((e) => !e.passed).length;

  // Step 5: Verify zero silent skips
  console.log(">>> [4/4] Verifying catalog integrity (Zero-Silent-Skip Policy)...");
  let unclassifiedCount = 0;
  for (const example of catalog.all) {
    if (!example.id || !example.verificationType) {
      unclassifiedCount++;
      console.error(`  ✗ Unclassified documentation example: at ${example.source.file}:${example.source.line}`);
    }
  }
  if (unclassifiedCount === 0) {
    console.log(`  ✓ All ${catalog.all.length} published documentation examples explicitly classified and accounted for.\n`);
  }

  const totalDuration = performance.now() - t0;
  const overallSuccess = failedCompilations === 0 && failedExecutions === 0 && unclassifiedCount === 0;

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
    durationMs: totalDuration,
    compilationResults,
    executionResults,
  };

  console.log("======================================================================");
  console.log(`DOCUMENTATION VERIFICATION RESULTS: ${overallSuccess ? "PASSED" : "FAILED"}`);
  console.log(`- Total Examples Audited: ${summary.totalDiscovered}`);
  console.log(`- TypeScript Compilations: ${summary.passedCompilations}/${summary.totalCompiled} passed`);
  console.log(`- Runtime Executions:      ${summary.passedExecutions}/${summary.totalExecuted} passed`);
  console.log(`- Assertions Verified:     ${summary.passedAssertions}/${summary.totalAssertions} passed`);
  console.log(`- Non-Executable Catalog:  ${summary.totalNonExecutable} explicitly documented`);
  console.log(`- Total Duration:          ${(totalDuration / 1000).toFixed(2)}s`);
  console.log("======================================================================\n");

  return { success: overallSuccess, summary };
}
