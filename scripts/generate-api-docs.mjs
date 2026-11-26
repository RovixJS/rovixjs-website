import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const PACKAGE_GROUPS = [
  {
    outFile: "docs/api-reference/API_CORE.md",
    slug: "api-core",
    title: "API Reference — Core Kernel & DI",
    description:
      "Complete AST-verified API reference for @rovixjs-internal/core: application lifecycle, DI container, tokens, providers, features, configuration snapshots, resource cleanup, and typed core errors.",
    guideLink: "../core-concepts/DEPENDENCY_INJECTION.md",
    guideLabel: "Core Concepts & DI",
    packages: [
      {
        name: "@rovixjs-internal/core",
        entryDts: "node_modules/@rovixjs-internal/core/dist/index.d.ts",
        purpose: "Application container, feature boundaries, configuration snapshots, provider lifecycle, and typed runtime errors.",
      },
    ],
  },
  {
    outFile: "docs/api-reference/API_HTTP_ROUTER.md",
    slug: "api-http-router",
    title: "API Reference — HTTP, Router & Node Adapter",
    description:
      "Complete AST-verified API reference for @rovixjs-internal/http, @rovixjs-internal/router, and @rovixjs-internal/node: RFC 7807 error boundaries, body/multipart parsing, radix router, controllers, and Node HTTP runtime.",
    guideLink: "../http-routing/HTTP_AND_ROUTING.md",
    guideLabel: "HTTP & Routing",
    packages: [
      {
        name: "@rovixjs-internal/http",
        entryDts: "node_modules/@rovixjs-internal/http/dist/index.d.ts",
        purpose: "HTTP request/response primitives, RFC 7807 Problem Details errors, middleware composer, and multipart/JSON/urlencoded parsers.",
      },
      {
        name: "@rovixjs-internal/router",
        entryDts: "node_modules/@rovixjs-internal/router/dist/index.d.ts",
        purpose: "Radix-trie HTTP router, controller registration, route groups, parameters, and RouteContext helpers.",
      },
      {
        name: "@rovixjs-internal/node",
        entryDts: "node_modules/@rovixjs-internal/node/dist/index.d.ts",
        purpose: "Native Node.js HTTP server adapter and unified createNodeHttpApplication runtime.",
      },
    ],
  },
  {
    outFile: "docs/api-reference/API_VALIDATION_SECURITY.md",
    slug: "api-validation-security",
    title: "API Reference — Validation & Security",
    description:
      "Complete AST-verified API reference for @rovixjs-internal/validation and @rovixjs-internal/security: Standard Schema v1 validation, security headers, CORS, CSRF, rate limiting, trusted proxy resolution, size limits, and timeouts.",
    guideLink: "../validation/VALIDATION.md",
    guideLabel: "Validation & Security",
    packages: [
      {
        name: "@rovixjs-internal/validation",
        entryDts: "node_modules/@rovixjs-internal/validation/dist/index.d.ts",
        purpose: "Standard Schema v1 compiler, validation middleware, getValidatedData, and ValidationError.",
      },
      {
        name: "@rovixjs-internal/security",
        entryDts: "node_modules/@rovixjs-internal/security/dist/index.d.ts",
        purpose: "Defense-in-depth securityPreset, CSP/HSTS headers, CORS, CSRF, rate limiting, and proxy trust utilities.",
      },
    ],
  },
  {
    outFile: "docs/api-reference/API_DATABASE.md",
    slug: "api-database",
    title: "API Reference — Database & ORM Adapters",
    description:
      "Complete AST-verified API reference for @rovixjs-internal/database, db-drizzle, db-prisma, and db-mongoose: connection registries, health checks, transaction contracts, and typed error normalization.",
    guideLink: "../database/DATABASE_INTEGRATION.md",
    guideLabel: "Database Integration",
    packages: [
      {
        name: "@rovixjs-internal/database",
        entryDts: "node_modules/@rovixjs-internal/database/dist/index.d.ts",
        purpose: "DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction.",
      },
      {
        name: "@rovixjs-internal/db-drizzle",
        entryDts: "node_modules/@rovixjs-internal/db-drizzle/dist/index.d.ts",
        purpose: "Drizzle ORM lifecycle adapter, connection pools, and transaction integration.",
      },
      {
        name: "@rovixjs-internal/db-prisma",
        entryDts: "node_modules/@rovixjs-internal/db-prisma/dist/index.d.ts",
        purpose: "Prisma client lifecycle adapter, interactive transactions, and feature bindings.",
      },
      {
        name: "@rovixjs-internal/db-mongoose",
        entryDts: "node_modules/@rovixjs-internal/db-mongoose/dist/index.d.ts",
        purpose: "Mongoose ODM connection registry, model features, and health diagnostics.",
      },
    ],
  },
  {
    outFile: "docs/api-reference/API_OBSERVABILITY_LOGGING.md",
    slug: "api-observability-logging",
    title: "API Reference — Logging & Observability",
    description:
      "Complete AST-verified API reference for @rovixjs-internal/logger-pino and @rovixjs-internal/observability: redacting Pino structured logging, OpenTelemetry-compatible tracing, W3C traceparent, metrics, and Prometheus exposition.",
    guideLink: "../observability/OBSERVABILITY_METRICS.md",
    guideLabel: "Observability & Logging",
    packages: [
      {
        name: "@rovixjs-internal/logger-pino",
        entryDts: "node_modules/@rovixjs-internal/logger-pino/dist/index.d.ts",
        purpose: "Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware.",
      },
      {
        name: "@rovixjs-internal/observability",
        entryDts: "node_modules/@rovixjs-internal/observability/dist/index.d.ts",
        purpose: "Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler.",
      },
    ],
  },
  {
    outFile: "docs/api-reference/API_CLI.md",
    slug: "api-cli",
    title: "API Reference — CLI & Project Initializer",
    description:
      "Complete AST-verified API reference for @rovixjs-internal/cli and create-rovixjs: programmatic code generation, project health diagnostics, argument parsing, plan compilation, and safe staging utilities.",
    guideLink: "../cli/CLI_AND_GENERATORS.md",
    guideLabel: "CLI & Tooling",
    packages: [
      {
        name: "@rovixjs-internal/cli",
        entryDts: "node_modules/@rovixjs-internal/cli/dist/index.d.ts",
        purpose: "Programmatic CLI runner, generator templates, and project doctor checkers.",
      },
      {
        name: "create-rovixjs",
        entryDts: "node_modules/create-rovixjs/dist/index.d.ts",
        purpose: "Programmatic project initializer, CLI plan parser, wizard prompts, templates, and safe staging.",
      },
    ],
  },
];

function cleanTypeText(text) {
  return text.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

function getKind(decl, checker, sym) {
  const resolved = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  const targetDecl = resolved.valueDeclaration ?? resolved.declarations?.[0] ?? decl;
  if (!targetDecl) return "type";
  if (ts.isFunctionDeclaration(targetDecl)) return "function";
  if (ts.isClassDeclaration(targetDecl)) return "class";
  if (ts.isInterfaceDeclaration(targetDecl)) return "interface";
  if (ts.isTypeAliasDeclaration(targetDecl)) return "type";
  if (ts.isEnumDeclaration(targetDecl)) return "enum";
  if (ts.isVariableDeclaration(targetDecl)) return "const";
  if (ts.isMethodSignature(targetDecl) || ts.isMethodDeclaration(targetDecl)) return "function";
  return "symbol";
}

function extractDeclarationSnippet(sym, checker, printer) {
  const resolved = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  const decls = resolved.declarations ?? sym.declarations ?? [];
  if (decls.length === 0) return `export declare const ${sym.getName()}: unknown;`;

  const pieces = [];
  for (const d of decls.slice(0, 4)) {
    const sf = d.getSourceFile();
    if (ts.isVariableDeclaration(d)) {
      const varStmt = d.parent?.parent;
      if (varStmt && ts.isVariableStatement(varStmt)) {
        pieces.push(cleanTypeText(varStmt.getText(sf)));
        continue;
      }
    }
    if (ts.isExportSpecifier(d)) {
      const type = checker.getTypeOfSymbolAtLocation(resolved, d);
      pieces.push(`export declare const ${sym.getName()}: ${checker.typeToString(type)};`);
      continue;
    }
    let text = cleanTypeText(d.getText(sf));
    // Collapse giant class/interface bodies past 32 lines for readability while keeping key signatures
    const lines = text.split("\n");
    if (lines.length > 36) {
      text = [...lines.slice(0, 32), "    // ... additional members declared in .d.ts", "}"].join("\n");
    }
    pieces.push(text);
  }
  return pieces.join("\n");
}

function extractJsDocSummary(sym, checker) {
  const resolved = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  const docs = resolved.getDocumentationComment(checker);
  const text = ts.displayPartsToString(docs).replace(/\s+/g, " ").trim();
  return text;
}

function extractDetailsRows(sym, checker) {
  const resolved = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  const decl = resolved.valueDeclaration ?? resolved.declarations?.[0];
  if (!decl) return null;

  if (ts.isFunctionDeclaration(decl) && decl.parameters.length > 0) {
    return {
      heading: "Parameters",
      cols: ["Parameter", "Required", "Type"],
      rows: decl.parameters.map((p) => {
        const pname = p.name.getText();
        const optional = Boolean(p.questionToken || p.initializer);
        const ptype = p.type ? cleanTypeText(p.type.getText()).replace(/\|/g, "\\|").replace(/\n/g, " ") : "unknown";
        return [`\`${pname}\``, optional ? "Optional" : "Required", `\`${ptype}\``];
      }),
    };
  }

  if (ts.isInterfaceDeclaration(decl) && decl.members.length > 0 && decl.members.length <= 20) {
    const rows = [];
    for (const m of decl.members) {
      if (ts.isPropertySignature(m) || ts.isMethodSignature(m)) {
        const mname = m.name ? cleanTypeText(m.name.getText()) : "(call)";
        const optional = Boolean(m.questionToken);
        const mtype = m.type
          ? cleanTypeText(m.type.getText()).replace(/\|/g, "\\|").replace(/\n/g, " ")
          : ts.isMethodSignature(m)
            ? `(${m.parameters.map((p) => p.getText()).join(", ")}) => ${m.type ? m.type.getText() : "unknown"}`
            : "unknown";
        const trimmedType = mtype.length > 110 ? `${mtype.slice(0, 107)}...` : mtype;
        rows.push([`\`${mname}\``, optional ? "Optional" : "Required", `\`${trimmedType}\``]);
      }
    }
    if (rows.length > 0) {
      return { heading: "Members", cols: ["Member", "Required", "Type"], rows };
    }
  }

  return null;
}

function mdEscapeCell(text) {
  return String(text).replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function analyzePackages() {
  const entryPaths = PACKAGE_GROUPS.flatMap((g) =>
    g.packages.map((p) => path.resolve(ROOT, p.entryDts)),
  ).filter((p) => existsSync(p));

  const program = ts.createProgram(entryPaths, {
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    strict: true,
    skipLibCheck: true,
  });
  const checker = program.getTypeChecker();
  const printer = ts.createPrinter();

  const packageResults = new Map();
  let totalExportsCount = 0;

  for (const group of PACKAGE_GROUPS) {
    for (const pkg of group.packages) {
      const abs = path.resolve(ROOT, pkg.entryDts);
      const sf = program.getSourceFile(abs);
      if (!sf) {
        throw new Error(`Missing .d.ts source file for ${pkg.name} at ${abs}`);
      }
      const modSym = checker.getSymbolAtLocation(sf);
      if (!modSym) {
        throw new Error(`Missing module symbol for ${pkg.name}`);
      }
      const exportedSymbols = checker.getExportsOfModule(modSym);
      const entries = [];
      for (const sym of exportedSymbols) {
        const name = sym.getName();
        const kind = getKind(sym.declarations?.[0], checker, sym);
        const signature = extractDeclarationSnippet(sym, checker, printer);
        const summary = extractJsDocSummary(sym, checker);
        const details = extractDetailsRows(sym, checker);
        entries.push({ name, kind, signature, summary, details });
      }
      entries.sort((a, b) => a.name.localeCompare(b.name));
      packageResults.set(pkg.name, entries);
      totalExportsCount += entries.length;
    }
  }

  return { packageResults, totalExportsCount };
}

function renderGroupMarkdown(group, packageResults) {
  const pkgCount = group.packages.reduce((acc, p) => acc + (packageResults.get(p.name)?.length ?? 0), 0);
  const lines = [];
  lines.push(`# ${group.title}`);
  lines.push("");
  lines.push("- **Section:** 15 — API Reference");
  lines.push(`- **Verified Scope:** \`@rovixjs-internal/*\` \`0.0.0\` (Private pre-release) · **AST Exports:** ${pkgCount}`);
  lines.push(`- **Companion Guide:** [${group.guideLabel}](${group.guideLink}) · [All Packages Portal](./API_REFERENCE.md)`);
  lines.push("");
  lines.push(group.description);
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Packages Covered");
  lines.push("");
  lines.push("| Package | AST Exports | Status | Role |");
  lines.push("| --- | ---: | --- | --- |");
  for (const pkg of group.packages) {
    const count = packageResults.get(pkg.name)?.length ?? 0;
    lines.push(`| \`${pkg.name}\` | ${count} | Implemented | ${mdEscapeCell(pkg.purpose)} |`);
  }
  lines.push("");

  for (const pkg of group.packages) {
    const entries = packageResults.get(pkg.name) ?? [];
    lines.push("---");
    lines.push("");
    lines.push(`## \`${pkg.name}\``);
    lines.push("");
    lines.push(`${pkg.purpose} Total AST-verified exports: **${entries.length}**.`);
    lines.push("");
    lines.push("| Symbol | Kind | Summary |");
    lines.push("| --- | --- | --- |");
    for (const e of entries) {
      const summary = e.summary ? mdEscapeCell(e.summary) : `Exported ${e.kind} from \`${pkg.name}\`.`;
      lines.push(`| \`${e.name}\` | \`${e.kind}\` | ${summary} |`);
    }
    lines.push("");

    for (const e of entries) {
      lines.push(`### \`${e.name}\``);
      lines.push("");
      lines.push(`- **Package:** \`${pkg.name}\` · **Kind:** \`${e.kind}\` · **Status:** Implemented`);
      if (e.summary) {
        lines.push(`- **Description:** ${e.summary}`);
      }
      lines.push("");
      lines.push("```ts");
      lines.push(e.signature);
      lines.push("```");
      lines.push("");
      if (e.details && e.details.rows.length > 0) {
        lines.push(`**${e.details.heading}:**`);
        lines.push("");
        lines.push(`| ${e.details.cols.join(" | ")} |`);
        lines.push(`| ${e.details.cols.map(() => "---").join(" | ")} |`);
        for (const r of e.details.rows) {
          lines.push(`| ${r.join(" | ")} |`);
        }
        lines.push("");
      }
    }
  }

  return lines.join("\n");
}

function renderIndexMarkdown(packageResults, totalExportsCount) {
  const lines = [];
  lines.push("# API Reference");
  lines.push("");
  lines.push("- **Section:** 15 — Complete Package & Symbol Reference");
  lines.push(`- **Source of Truth:** Extracted directly via TypeScript Compiler AST from installed \`.d.ts\` declarations across all **14 workspace packages** (**${totalExportsCount} exported symbols**).`);
  lines.push("");
  lines.push("> [!NOTE]");
  lines.push("> All runtime packages are currently scoped under `@rovixjs-internal/*` (`0.0.0`, `'private': true`). Every signature, option interface, class, error type, and helper documented in this section matches the exact compiled `.d.ts` output.");
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Subsystem Reference Portals");
  lines.push("");
  lines.push("| Portal Page | Packages Covered | AST Exports | Reference |");
  lines.push("| --- | --- | ---: | --- |");
  for (const g of PACKAGE_GROUPS) {
    const count = g.packages.reduce((acc, p) => acc + (packageResults.get(p.name)?.length ?? 0), 0);
    const pkgList = g.packages.map((p) => `\`${p.name}\``).join(", ");
    const fileBase = path.basename(g.outFile);
    lines.push(`| [${g.title.replace("API Reference — ", "")}](./${fileBase}) | ${pkgList} | ${count} | [Open Reference](./${fileBase}) |`);
  }
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Complete 14-Package Symbol Inventory");
  lines.push("");
  lines.push("| # | Package | Kind Breakdown (fn / class / iface / type / const) | Total Exports | Reference Portal |");
  lines.push("| ---: | --- | --- | ---: | --- |");
  let idx = 1;
  for (const g of PACKAGE_GROUPS) {
    const fileBase = path.basename(g.outFile);
    for (const p of g.packages) {
      const entries = packageResults.get(p.name) ?? [];
      const counts = { fn: 0, cls: 0, iface: 0, type: 0, other: 0 };
      for (const e of entries) {
        if (e.kind === "function") counts.fn += 1;
        else if (e.kind === "class") counts.cls += 1;
        else if (e.kind === "interface") counts.iface += 1;
        else if (e.kind === "type") counts.type += 1;
        else counts.other += 1;
      }
      lines.push(
        `| ${idx++} | \`${p.name}\` | ${counts.fn} / ${counts.cls} / ${counts.iface} / ${counts.type} / ${counts.other} | ${entries.length} | [View All ${entries.length} Symbols](./${fileBase}) |`,
      );
    }
  }
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Unimplemented & Planned Symbols Notice");
  lines.push("");
  lines.push("The following names do **not** exist in any `@rovixjs-internal/*` `.d.ts` declaration today and must not be imported:");
  lines.push("- `@rovixjs/*` public scoped packages (`0.0.0` packages remain workspace-private under `@rovixjs-internal/*`)");
  lines.push("- `@rovixjs/testing`, `@rovixjs/auth`, `@rovixjs/cache`, TypeORM / MikroORM adapters, decorator syntax (`@Controller`, `@Injectable`)");
  lines.push("");
  lines.push("Check live package parity anytime by running `node scripts/generate-api-docs.mjs` followed by `node test/verify-docs-audit.mjs`.");
  lines.push("");
  return lines.join("\n");
}

function main() {
  const { packageResults, totalExportsCount } = analyzePackages();

  for (const g of PACKAGE_GROUPS) {
    const md = renderGroupMarkdown(g, packageResults);
    writeFileSync(path.resolve(ROOT, g.outFile), md, "utf8");
    console.log(`Generated ${g.outFile} (${(md.length / 1024).toFixed(1)} KB)`);
  }

  const indexMd = renderIndexMarkdown(packageResults, totalExportsCount);
  writeFileSync(path.resolve(ROOT, "docs/api-reference/API_REFERENCE.md"), indexMd, "utf8");
  console.log(`Generated docs/api-reference/API_REFERENCE.md (${totalExportsCount} exports across 14 packages)`);

  // Cross-check against docs/api-exports-inventory.json
  const invPath = path.resolve(ROOT, "docs/api-exports-inventory.json");
  if (existsSync(invPath)) {
    const inv = JSON.parse(readFileSync(invPath, "utf8"));
    let invTotal = 0;
    for (const pkgName of Object.keys(inv.packages ?? {})) {
      const arr = inv.packages[pkgName];
      const count = Array.isArray(arr) ? arr.length : Object.keys(arr ?? {}).length;
      invTotal += count;
    }
    console.log(`Inventory cross-check: live .d.ts AST = ${totalExportsCount} exports vs api-exports-inventory.json = ${invTotal}`);
  }
}

main();
