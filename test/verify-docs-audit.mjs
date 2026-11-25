import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { DOCS_MANIFEST, parseMarkdownToDoc } from "../scripts/sync-docs.mjs";
import { collectLinkAuditReport } from "./validate-docs-links.mjs";

const rootDir = path.resolve(import.meta.dirname, "..");

function runPackageExportAstInventory() {
  const pkgEntries = [
    { name: "@rovixjs-internal/core", dir: "node_modules/@rovixjs-internal/core" },
    { name: "@rovixjs-internal/http", dir: "node_modules/@rovixjs-internal/http" },
    { name: "@rovixjs-internal/router", dir: "node_modules/@rovixjs-internal/router" },
    { name: "@rovixjs-internal/node", dir: "node_modules/@rovixjs-internal/node" },
    { name: "@rovixjs-internal/validation", dir: "node_modules/@rovixjs-internal/validation" },
    { name: "@rovixjs-internal/security", dir: "node_modules/@rovixjs-internal/security" },
    { name: "@rovixjs-internal/database", dir: "node_modules/@rovixjs-internal/database" },
    { name: "@rovixjs-internal/db-drizzle", dir: "node_modules/@rovixjs-internal/db-drizzle" },
    { name: "@rovixjs-internal/db-prisma", dir: "node_modules/@rovixjs-internal/db-prisma" },
    { name: "@rovixjs-internal/db-mongoose", dir: "node_modules/@rovixjs-internal/db-mongoose" },
    { name: "@rovixjs-internal/logger-pino", dir: "node_modules/@rovixjs-internal/logger-pino" },
    { name: "@rovixjs-internal/observability", dir: "node_modules/@rovixjs-internal/observability" },
    { name: "@rovixjs-internal/cli", dir: "node_modules/@rovixjs-internal/cli" },
    { name: "create-rovixjs", dir: "node_modules/create-rovixjs" },
  ];

  const dtsPaths = pkgEntries.map((p) => path.resolve(rootDir, p.dir, "dist/index.d.ts"));
  for (const p of dtsPaths) {
    assert(fs.existsSync(p), `Missing declaration entry: ${p}`);
  }

  const program = ts.createProgram(dtsPaths, {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    skipLibCheck: true,
    strict: true,
  });
  const checker = program.getTypeChecker();

  const packages = [];
  let totalExports = 0;

  for (let i = 0; i < pkgEntries.length; i++) {
    const entry = pkgEntries[i];
    const dtsPath = dtsPaths[i];
    const sf = program.getSourceFile(dtsPath);
    assert(sf, `Could not load SourceFile for ${dtsPath}`);
    const symbol = checker.getSymbolAtLocation(sf);
    assert(symbol, `Could not resolve module symbol for ${entry.name}`);
    const exportSymbols = checker.getExportsOfModule(symbol).sort((a, b) => a.name.localeCompare(b.name));

    const manifestPath = path.resolve(rootDir, entry.dir, "package.json");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

    const exportsList = exportSymbols.map((exp) => {
      const targetSym =
        exp.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exp) : exp;
      const isValue = Boolean(
        targetSym.flags &
          (ts.SymbolFlags.Function |
            ts.SymbolFlags.Class |
            ts.SymbolFlags.Variable |
            ts.SymbolFlags.Enum |
            ts.SymbolFlags.ConstEnum),
      );
      return {
        name: exp.name,
        kind: isValue ? "value" : "type",
      };
    });

    totalExports += exportsList.length;
    packages.push({
      name: entry.name,
      version: manifest.version,
      private: Boolean(manifest.private),
      exportCount: exportsList.length,
      valueCount: exportsList.filter((e) => e.kind === "value").length,
      typeCount: exportsList.filter((e) => e.kind === "type").length,
      exports: exportsList,
    });
  }

  const inventory = {
    packageCount: packages.length,
    totalExports,
    packages,
  };

  fs.writeFileSync(
    path.join(rootDir, "docs/api-exports-inventory.json"),
    JSON.stringify(inventory, null, 2) + "\n",
    "utf8",
  );
  return inventory;
}

function checkSyncAndSidebarParity() {
  const indexText = fs.readFileSync(path.join(rootDir, "src/shared/docs-index.ts"), "utf8");
  const indexSlugs = new Set([...indexText.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]));
  assert.strictEqual(
    indexSlugs.size,
    DOCS_MANIFEST.length,
    `docs-index.ts slug count (${indexSlugs.size}) !== DOCS_MANIFEST (${DOCS_MANIFEST.length})`,
  );

  for (const entry of DOCS_MANIFEST) {
    assert(indexSlugs.has(entry.slug), `Missing slug in docs-index.ts: ${entry.slug}`);
    const pageFile = path.join(rootDir, "src/shared/docs-pages", `${entry.slug}.ts`);
    assert(fs.existsSync(pageFile), `Missing generated docs page: ${pageFile}`);

    // Verify zero drift between markdown source and generated page JSON payload
    const parsedDoc = parseMarkdownToDoc(entry);
    const pageText = fs.readFileSync(pageFile, "utf8");
    const expectedLiteral = JSON.stringify(parsedDoc, null, 2);
    assert(
      pageText.includes(expectedLiteral),
      `Drift detected in src/shared/docs-pages/${entry.slug}.ts (re-run node scripts/sync-docs.mjs)`,
    );
  }

  const sidebarText = fs.readFileSync(path.join(rootDir, "src/shared/components/DocsSidebar.tsx"), "utf8");
  assert(
    sidebarText.includes("ALL_DOCS_SUMMARY") && sidebarText.includes("SECTION_ORDER"),
    "DocsSidebar.tsx must dynamically render from ALL_DOCS_SUMMARY and SECTION_ORDER",
  );
  const routesText = fs.readFileSync(path.join(rootDir, "src/shared/routes.tsx"), "utf8");
  for (const entry of DOCS_MANIFEST) {
    assert(
      sidebarText.includes(entry.section),
      `DocsSidebar missing section '${entry.section}' for ${entry.slug}`,
    );
  }
  assert(routesText.includes("loadDocBySlug"), "routes.tsx must use lazy loadDocBySlug");
}

function checkCliHelpOutputs() {
  const createBin = path.join(rootDir, "node_modules/create-rovixjs/bin/create-rovixjs.js");
  const devBin = path.join(rootDir, "node_modules/@rovixjs-internal/cli/bin/rovix.js");

  const createHelp = execFileSync(process.execPath, [createBin, "--help"], { encoding: "utf8" });
  for (const flag of [
    "--starter",
    "--database",
    "--dialect",
    "--package-manager",
    "--install",
    "--skip-install",
    "--git",
    "--skip-git",
    "--plan",
    "--yes",
    "--dry-run",
  ]) {
    assert(createHelp.includes(flag), `create-rovixjs --help missing ${flag}`);
  }

  const mainHelp = execFileSync(process.execPath, [devBin, "--help"], { encoding: "utf8" });
  const genHelp = execFileSync(process.execPath, [devBin, "generate", "--help"], { encoding: "utf8" });
  const docHelp = execFileSync(process.execPath, [devBin, "doctor", "--help"], { encoding: "utf8" });
  assert(mainHelp.includes("generate") && mainHelp.includes("doctor"), "rovix --help missing subcommands");
  for (const genType of ["controller", "route", "service", "repository", "middleware", "guard", "validator", "feature"]) {
    assert(genHelp.includes(genType), `rovix generate --help missing generator type '${genType}'`);
  }
  assert(docHelp.includes("--json") && docHelp.includes("--cwd"), "rovix doctor --help missing flags");
}

function checkNoUnflaggedStaleClaims() {
  // Check published 30 guide docs and website src/ for stale false APIs/metrics
  const bannedPatternsInUiSrc = [
    { re: /2\.0\s*µs\s*(HTTP|roundtrip|latency per HTTP)/i, label: "misattributed 2.0 us HTTP latency" },
    { re: /132,400/i, label: "fabricated 132,400 req/s metric" },
    { re: /sub-microsecond/i, label: "fabricated sub-microsecond claim" },
    { re: /app\.start\(/, label: "non-existent app.start()" },
    { re: /app\.state\s*===\s*["']running["']/, label: "non-existent Core state 'running'" },
  ];

  function walkSrc(dir, out = []) {
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) walkSrc(full, out);
      else if (/\.(ts|tsx)$/.test(ent.name) && !full.includes("docs-pages") && !full.endsWith("docs-index.ts")) out.push(full);
    }
    return out;
  }

  for (const file of walkSrc(path.join(rootDir, "src"))) {
    const content = fs.readFileSync(file, "utf8");
    const rel = path.relative(rootDir, file).replace(/\\/g, "/");
    for (const { re, label } of bannedPatternsInUiSrc) {
      assert(!re.test(content), `Stale/inaccurate pattern (${label}) found in ${rel}`);
    }
  }

  const forbiddenDocPositiveClaims = [
    { re: /createRoute\(/, label: "non-existent createRoute()" },
    { re: /defineClassProvider\(/, label: "non-existent defineClassProvider()" },
    { re: /validateBody\(/, label: "non-existent validateBody()" },
    { re: /CircularDependencyError/, label: "non-existent CircularDependencyError" },
    { re: /toRedactedJSON/, label: "non-existent toRedactedJSON" },
    { re: /\bDRIZZLE_TOKEN\b/, label: "non-existent DRIZZLE_TOKEN" },
    { re: /\bPRISMA_TOKEN\b/, label: "non-existent PRISMA_TOKEN" },
    { re: /\bMONGOOSE_TOKEN\b/, label: "non-existent MONGOOSE_TOKEN" },
  ];

  for (const entry of DOCS_MANIFEST) {
    const mdPath = path.join(rootDir, "docs", entry.mdFile);
    const content = fs.readFileSync(mdPath, "utf8");
    const nonNegatedLines = content
      .split(/\r?\n/)
      .filter((line) => !/(never|not|missing|does not exist|neither|\bno\b|formerly|replaced)/i.test(line))
      .join("\n");
    assert(!/app\.start\(/.test(nonNegatedLines), `Positive app.start() call in docs/${entry.mdFile}`);
    for (const { re, label } of forbiddenDocPositiveClaims) {
      assert(!re.test(nonNegatedLines), `Invented symbol (${label}) found in docs/${entry.mdFile}`);
    }
  }
}

console.log("======================================================================");
console.log("         ROVIXJS DOCUMENTATION & WEBSITE MULTI-GATE AUDIT             ");
console.log("======================================================================\n");

checkSyncAndSidebarParity();
console.log(`  [PASS] Gate 1: All ${DOCS_MANIFEST.length} docs synced 1:1 with website pages & sidebar`);

const linkReport = collectLinkAuditReport("docs");
assert.strictEqual(linkReport.brokenLinks, 0, "Broken documentation links detected");
assert.strictEqual(linkReport.fileUrlViolations, 0, "Non-portable file:/// URLs detected");
console.log(
  `  [PASS] Gate 2: ${linkReport.filesScanned} Markdown files, ${linkReport.relativeMarkdownLinks} relative links, ${linkReport.internalWebRoutesChecked} /docs/ routes valid`,
);

const inventory = runPackageExportAstInventory();
console.log(
  `  [PASS] Gate 3: Extracted ${inventory.totalExports} AST exports across ${inventory.packageCount} packages -> docs/api-exports-inventory.json`,
);

checkCliHelpOutputs();
console.log("  [PASS] Gate 4: Verified live create-rovixjs & rovix CLI help output against documented flags");

checkNoUnflaggedStaleClaims();
console.log("  [PASS] Gate 5: Zero unflagged stale API names, states, or fabricated benchmarks across docs & src");

const examplesSummaryPath = path.join(rootDir, "docs/examples-verification-summary.json");
assert(fs.existsSync(examplesSummaryPath), "Run test/test-docs-examples.mjs before verify-docs-audit.mjs");
const examplesSummary = JSON.parse(fs.readFileSync(examplesSummaryPath, "utf8"));
assert.strictEqual(examplesSummary.failedCompilations, 0, "Compilation failures present in examples-verification-summary.json");
assert.strictEqual(examplesSummary.failedExecutions, 0, "Runtime fixture failures present in examples-verification-summary.json");

const metrics = {
  generatedAt: new Date().toISOString(),
  websiteDocsPages: DOCS_MANIFEST.length,
  markdownFilesAudited: linkReport.filesScanned,
  relativeLinksVerified: linkReport.relativeMarkdownLinks,
  webDocRoutesVerified: linkReport.internalWebRoutesChecked,
  packagesCount: inventory.packageCount,
  totalPackageExports: inventory.totalExports,
  packageExports: Object.fromEntries(inventory.packages.map((p) => [p.name, p.exportCount])),
  codeExamples: examplesSummary,
};

fs.writeFileSync(
  path.join(rootDir, "docs/verification-metrics.json"),
  JSON.stringify(metrics, null, 2) + "\n",
  "utf8",
);
console.log("  [PASS] Gate 6: Aggregated canonical metrics -> docs/verification-metrics.json\n");
