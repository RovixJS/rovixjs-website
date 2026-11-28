import { existsSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const METADATA_PATH = path.resolve(__dirname, "api-docs-metadata.json");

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

function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .replace(/[`*_~()[\]{}<>:?!.,/\\'"]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function cleanTypeText(text) {
  return String(text).replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}

function mdEscapeCell(text) {
  return String(text).replace(/\|/g, "\\|").replace(/\r?\n/g, " ").replace(/\s+/g, " ").trim();
}

function mdEscapeInlineCode(text) {
  const flat = mdEscapeCell(text);
  return flat.replace(/`/g, "'");
}

function loadMetadata() {
  if (!existsSync(METADATA_PATH)) {
    return {};
  }
  return JSON.parse(readFileSync(METADATA_PATH, "utf8"));
}

function getRealPath(targetPath) {
  try {
    return realpathSync(targetPath);
  } catch {
    return path.resolve(targetPath);
  }
}

function resolveAlias(sym, checker) {
  return sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
}

function getKind(decl, checker, sym) {
  const resolved = resolveAlias(sym, checker);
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

function isTypeOnlyExport(sym, checker) {
  const resolved = resolveAlias(sym, checker);
  const hasValueFlag = Boolean(
    resolved.flags &
      (ts.SymbolFlags.Function |
        ts.SymbolFlags.Class |
        ts.SymbolFlags.Variable |
        ts.SymbolFlags.Enum |
        ts.SymbolFlags.ConstEnum),
  );
  return !hasValueFlag;
}

function extractDeclarationSnippet(sym, checker) {
  const resolved = resolveAlias(sym, checker);
  const decls = resolved.declarations ?? sym.declarations ?? [];
  if (decls.length === 0) return `export declare const ${sym.getName()}: unknown;`;

  const pieces = [];
  const seen = new Set();
  for (const d of decls) {
    const sf = d.getSourceFile();
    let snippet;
    if (ts.isVariableDeclaration(d)) {
      const varStmt = d.parent?.parent;
      if (varStmt && ts.isVariableStatement(varStmt)) {
        snippet = cleanTypeText(varStmt.getText(sf));
      } else {
        const type = checker.getTypeOfSymbolAtLocation(resolved, d);
        snippet = `export declare const ${sym.getName()}: ${checker.typeToString(type)};`;
      }
    } else if (ts.isExportSpecifier(d)) {
      const type = checker.getTypeOfSymbolAtLocation(resolved, d);
      snippet = `export declare const ${sym.getName()}: ${checker.typeToString(type)};`;
    } else {
      snippet = cleanTypeText(d.getText(sf));
    }

    if (snippet && !seen.has(snippet)) {
      seen.add(snippet);
      pieces.push(snippet);
    }
  }
  return pieces.join("\n");
}

function getTagText(tag) {
  if (!tag.text) return "";
  return ts.displayPartsToString(tag.text).replace(/\s+/g, " ").trim();
}

function parseParamTagText(raw) {
  const clean = String(raw).trim();
  const m = /^(\S+)\s*(?:-\s*)?([\s\S]*)$/.exec(clean);
  if (!m) return { name: "", description: clean };
  return { name: m[1].replace(/^\[|\]$/g, "").split("=")[0], description: (m[2] ?? "").trim() };
}

function extractAstJsDoc(sym, checker) {
  const resolved = resolveAlias(sym, checker);
  const summaryParts = resolved.getDocumentationComment(checker);
  let summary = ts.displayPartsToString(summaryParts).replace(/\s+/g, " ").trim();

  const tags = resolved.getJsDocTags(checker);
  const params = {};
  let returns = "";
  const throwsList = [];
  const examples = [];
  const related = [];
  let visibility = null;

  for (const tag of tags) {
    const tName = tag.name.toLowerCase();
    const rawText = tag.text ? ts.displayPartsToString(tag.text).trim() : "";
    if (tName === "param") {
      const parsed = parseParamTagText(rawText);
      if (parsed.name && parsed.description) {
        params[parsed.name] = parsed.description;
      }
    } else if (tName === "returns" || tName === "return") {
      if (rawText) returns = rawText.replace(/\s+/g, " ").trim();
    } else if (tName === "throws") {
      if (rawText) throwsList.push(rawText.replace(/\s+/g, " ").trim());
    } else if (tName === "example") {
      if (rawText) examples.push(rawText);
    } else if (tName === "see") {
      if (rawText) related.push(rawText.replace(/^\{\s*@link\s+([^}]+)\s*\}$/, "$1").trim());
    } else if (tName === "internal") {
      visibility = "internal";
    } else if (tName === "experimental") {
      visibility = "experimental";
    } else if (tName === "deprecated") {
      visibility = "compatibility";
    }
  }

  // Fallback: inspect VariableStatement doc comments if VariableDeclaration returned empty
  const decl = resolved.valueDeclaration ?? resolved.declarations?.[0];
  if (!summary && decl && ts.isVariableDeclaration(decl)) {
    const varStmt = decl.parent?.parent;
    if (varStmt && ts.isVariableStatement(varStmt)) {
      const varSym = checker.getSymbolAtLocation(decl.name);
      if (varSym) {
        summary = ts.displayPartsToString(varSym.getDocumentationComment(checker)).replace(/\s+/g, " ").trim();
      }
    }
  }

  return { summary, params, returns, throwsList, examples, related, visibility };
}

function getMemberSummary(member, checker) {
  const sf = member.getSourceFile();
  const sym = member.name ? checker.getSymbolAtLocation(member.name) : undefined;
  if (sym) {
    const doc = ts.displayPartsToString(sym.getDocumentationComment(checker)).replace(/\s+/g, " ").trim();
    if (doc) return doc;
  }
  const ranges = ts.getLeadingCommentRanges(sf.text, member.pos);
  if (!ranges || ranges.length === 0) return "";
  const last = ranges[ranges.length - 1];
  const raw = sf.text.slice(last.pos, last.end);
  if (!raw.startsWith("/**")) return "";
  return raw
    .replace(/^\/\*\*/, "")
    .replace(/\*\/$/, "")
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*\*\s?/, "").trim())
    .filter((l) => l && !l.startsWith("@"))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatTypeParams(typeParams, sf) {
  if (!typeParams || typeParams.length === 0) return "";
  return `<${typeParams.map((tp) => cleanTypeText(tp.getText(sf))).join(", ")}>`;
}

function formatParameterSignature(param, sf) {
  const rest = param.dotDotDotToken ? "..." : "";
  const name = cleanTypeText(param.name.getText(sf));
  const opt = param.questionToken ? "?" : "";
  const typeText = param.type ? `: ${cleanTypeText(param.type.getText(sf))}` : "";
  return `${rest}${name}${opt}${typeText}`;
}

function formatModifierPrefix(node) {
  const mods = ts.canHaveModifiers(node) ? ts.getModifiers(node) : undefined;
  if (!mods || mods.length === 0) return "";
  return mods
    .map((m) => m.getText())
    .filter((m) => m !== "export" && m !== "declare")
    .join(" ");
}

function hasPrivateModifier(node) {
  const mods = ts.canHaveModifiers(node) ? ts.getModifiers(node) : undefined;
  return Boolean(mods?.some((m) => m.kind === ts.SyntaxKind.PrivateKeyword));
}

function extractDetailsSections(sym, checker, paramDocs = {}) {
  const resolved = resolveAlias(sym, checker);
  const decls = resolved.declarations ?? sym.declarations ?? [];
  const primaryDecl = resolved.valueDeclaration ?? decls[0];
  if (!primaryDecl) return [];

  const blocks = [];

  // 1. Function declarations (handle all overloads cleanly)
  const fnDecls = decls.filter((d) => ts.isFunctionDeclaration(d));
  if (fnDecls.length > 0) {
    const paramRows = [];
    const seenParams = new Set();
    for (const fnDecl of fnDecls) {
      const sf = fnDecl.getSourceFile();
      for (const p of fnDecl.parameters) {
        const pname = cleanTypeText(p.name.getText(sf));
        const opt = Boolean(p.questionToken || p.initializer);
        const rest = Boolean(p.dotDotDotToken);
        const ptype = p.type ? cleanTypeText(p.type.getText(sf)) : "unknown";
        const key = `${pname}::${ptype}::${opt}`;
        if (seenParams.has(key)) continue;
        seenParams.add(key);
        const reqLabel = rest ? "Rest" : opt ? "Optional" : "Required";
        const desc = paramDocs[pname] ? mdEscapeCell(paramDocs[pname]) : "—";
        paramRows.push([`\`${mdEscapeInlineCode(pname)}\``, reqLabel, `\`${mdEscapeInlineCode(ptype)}\``, desc]);
      }
    }
    if (paramRows.length > 0) {
      blocks.push({
        heading: "Parameters",
        cols: ["Parameter", "Required", "Type", "Description"],
        rows: paramRows,
      });
    }
    return blocks;
  }

  // 2. Class declarations: Constructors + Members
  if (ts.isClassDeclaration(primaryDecl)) {
    const sf = primaryDecl.getSourceFile();
    const ctorDecls = primaryDecl.members.filter((m) => ts.isConstructorDeclaration(m));
    const ctorRows = [];
    const seenCtorParams = new Set();
    for (const ctor of ctorDecls) {
      for (const p of ctor.parameters) {
        const pname = cleanTypeText(p.name.getText(sf));
        const opt = Boolean(p.questionToken || p.initializer);
        const rest = Boolean(p.dotDotDotToken);
        const ptype = p.type ? cleanTypeText(p.type.getText(sf)) : "unknown";
        const key = `${pname}::${ptype}::${opt}`;
        if (seenCtorParams.has(key)) continue;
        seenCtorParams.add(key);
        const reqLabel = rest ? "Rest" : opt ? "Optional" : "Required";
        const desc = paramDocs[pname] ? mdEscapeCell(paramDocs[pname]) : "—";
        ctorRows.push([`\`${mdEscapeInlineCode(pname)}\``, reqLabel, `\`${mdEscapeInlineCode(ptype)}\``, desc]);
      }
    }
    if (ctorRows.length > 0) {
      blocks.push({
        heading: "Constructor Parameters",
        cols: ["Parameter", "Required", "Type", "Description"],
        rows: ctorRows,
      });
    }

    const memberRows = [];
    for (const m of primaryDecl.members) {
      if (ts.isConstructorDeclaration(m)) continue;
      if (hasPrivateModifier(m)) continue;
      if (m.name && ts.isPrivateIdentifier(m.name)) continue;

      const modPrefix = formatModifierPrefix(m);
      const memberName = m.name ? cleanTypeText(m.name.getText(sf)) : "";
      const docText = getMemberSummary(m, checker) || (memberName && paramDocs[memberName]) || "—";

      if (ts.isMethodDeclaration(m)) {
        const name = cleanTypeText(m.name.getText(sf));
        const opt = m.questionToken ? "?" : "";
        const tp = formatTypeParams(m.typeParameters, sf);
        const params = m.parameters.map((p) => formatParameterSignature(p, sf)).join(", ");
        const ret = m.type ? cleanTypeText(m.type.getText(sf)) : "unknown";
        const sig = `${modPrefix ? `${modPrefix} ` : ""}${name}${opt}${tp}(${params}): ${ret}`;
        memberRows.push([
          `\`${mdEscapeInlineCode(name)}\``,
          modPrefix.includes("static") ? "static method" : "method",
          `\`${mdEscapeInlineCode(sig)}\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isGetAccessorDeclaration(m)) {
        const name = cleanTypeText(m.name.getText(sf));
        const ret = m.type ? cleanTypeText(m.type.getText(sf)) : "unknown";
        memberRows.push([
          `\`${mdEscapeInlineCode(name)}\``,
          modPrefix.includes("static") ? "static getter" : "getter",
          `\`${mdEscapeInlineCode(ret)}\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isSetAccessorDeclaration(m)) {
        const name = cleanTypeText(m.name.getText(sf));
        const params = m.parameters.map((p) => formatParameterSignature(p, sf)).join(", ");
        memberRows.push([
          `\`${mdEscapeInlineCode(name)}\``,
          "setter",
          `\`(${mdEscapeInlineCode(params)})\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isPropertyDeclaration(m)) {
        const name = cleanTypeText(m.name.getText(sf));
        const opt = m.questionToken ? "optional" : "required";
        const kindLabel = `${modPrefix ? `${modPrefix} ` : ""}property (${opt})`;
        const typeStr = m.type ? cleanTypeText(m.type.getText(sf)) : "unknown";
        memberRows.push([
          `\`${mdEscapeInlineCode(name)}\``,
          kindLabel,
          `\`${mdEscapeInlineCode(typeStr)}\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isIndexSignatureDeclaration(m)) {
        const params = m.parameters.map((p) => formatParameterSignature(p, sf)).join(", ");
        const ret = m.type ? cleanTypeText(m.type.getText(sf)) : "unknown";
        const idxDoc = getMemberSummary(m, checker) || paramDocs["[index]"] || "—";
        memberRows.push([
          "`[index]`",
          "index",
          `\`[${mdEscapeInlineCode(params)}]: ${mdEscapeInlineCode(ret)}\``,
          mdEscapeCell(idxDoc),
        ]);
      }
    }
    if (memberRows.length > 0) {
      blocks.push({
        heading: "Members",
        cols: ["Member", "Kind", "Type / Signature", "Description"],
        rows: memberRows,
      });
    }
    return blocks;
  }

  // 3. Interface declarations & TypeLiteral type aliases (no member count cap; check MethodSignature BEFORE m.type!)
  let typeMembers = null;
  let memberSf = primaryDecl.getSourceFile();
  if (ts.isInterfaceDeclaration(primaryDecl) && primaryDecl.members.length > 0) {
    typeMembers = primaryDecl.members;
  } else if (ts.isTypeAliasDeclaration(primaryDecl) && ts.isTypeLiteralNode(primaryDecl.type)) {
    typeMembers = primaryDecl.type.members;
  }

  if (typeMembers && typeMembers.length > 0) {
    const memberRows = [];
    for (const m of typeMembers) {
      const mnameRaw = m.name ? cleanTypeText(m.name.getText(memberSf)) : "";
      const lookupKey = ts.isCallSignatureDeclaration(m)
        ? "(call)"
        : ts.isConstructSignatureDeclaration(m)
          ? "new (...)"
          : ts.isIndexSignatureDeclaration(m)
            ? "[index]"
            : mnameRaw;
      const docText = getMemberSummary(m, checker) || (lookupKey && paramDocs[lookupKey]) || "—";
      if (ts.isMethodSignature(m)) {
        const mname = cleanTypeText(m.name.getText(memberSf));
        const opt = m.questionToken ? "Optional" : "Required";
        const tp = formatTypeParams(m.typeParameters, memberSf);
        const params = m.parameters.map((p) => formatParameterSignature(p, memberSf)).join(", ");
        const ret = m.type ? cleanTypeText(m.type.getText(memberSf)) : "unknown";
        const fullSig = `${tp}(${params}) => ${ret}`;
        memberRows.push([
          `\`${mdEscapeInlineCode(mname)}\``,
          opt,
          `\`${mdEscapeInlineCode(fullSig)}\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isCallSignatureDeclaration(m)) {
        const tp = formatTypeParams(m.typeParameters, memberSf);
        const params = m.parameters.map((p) => formatParameterSignature(p, memberSf)).join(", ");
        const ret = m.type ? cleanTypeText(m.type.getText(memberSf)) : "unknown";
        memberRows.push([
          "`(call)`",
          "Required",
          `\`${mdEscapeInlineCode(`${tp}(${params}) => ${ret}`)}\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isConstructSignatureDeclaration(m)) {
        const tp = formatTypeParams(m.typeParameters, memberSf);
        const params = m.parameters.map((p) => formatParameterSignature(p, memberSf)).join(", ");
        const ret = m.type ? cleanTypeText(m.type.getText(memberSf)) : "unknown";
        memberRows.push([
          "`new (...)`",
          "Required",
          `\`${mdEscapeInlineCode(`new ${tp}(${params}) => ${ret}`)}\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isIndexSignatureDeclaration(m)) {
        const params = m.parameters.map((p) => formatParameterSignature(p, memberSf)).join(", ");
        const ret = m.type ? cleanTypeText(m.type.getText(memberSf)) : "unknown";
        memberRows.push([
          "`[index]`",
          "Index",
          `\`${mdEscapeInlineCode(`[${params}]: ${ret}`)}\``,
          mdEscapeCell(docText),
        ]);
      } else if (ts.isPropertySignature(m)) {
        const mname = cleanTypeText(m.name.getText(memberSf));
        const opt = m.questionToken ? "Optional" : "Required";
        const mtype = m.type ? cleanTypeText(m.type.getText(memberSf)) : "unknown";
        memberRows.push([
          `\`${mdEscapeInlineCode(mname)}\``,
          opt,
          `\`${mdEscapeInlineCode(mtype)}\``,
          mdEscapeCell(docText),
        ]);
      }
    }
    if (memberRows.length > 0) {
      blocks.push({
        heading: "Members",
        cols: ["Member", "Required", "Type", "Description"],
        rows: memberRows,
      });
    }
  }

  return blocks;
}

function classifyDefaultVisibility(name, astVisibility, metaVisibility) {
  if (metaVisibility) return metaVisibility;
  if (astVisibility) return astVisibility;
  if (/internal|legacy|unavailable/i.test(name)) return "internal";
  return "public";
}

function formatVisibilityLabel(vis) {
  if (vis === "internal") return "Internal / Plumbing";
  if (vis === "experimental") return "Experimental";
  if (vis === "compatibility") return "Compatibility / Legacy";
  return "Public";
}

function analyzePackages(metadata) {
  const entryPaths = PACKAGE_GROUPS.flatMap((g) =>
    g.packages.map((p) => path.resolve(ROOT, p.entryDts)),
  ).filter((p) => existsSync(p));

  const pkgDirToName = new Map();
  for (const g of PACKAGE_GROUPS) {
    for (const p of g.packages) {
      const distDir = getRealPath(path.resolve(ROOT, path.dirname(p.entryDts)));
      pkgDirToName.set(distDir, p.name);
    }
  }

  const program = ts.createProgram(entryPaths, {
    target: ts.ScriptTarget.ESNext,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    strict: true,
    skipLibCheck: true,
  });
  const checker = program.getTypeChecker();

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
      const pkgDistDir = getRealPath(path.dirname(abs));
      const entries = [];

      for (const sym of exportedSymbols) {
        const name = sym.getName();
        const resolved = resolveAlias(sym, checker);
        const decl = resolved.valueDeclaration ?? resolved.declarations?.[0] ?? sym.declarations?.[0];
        const declFile = decl ? getRealPath(decl.getSourceFile().fileName) : "";

        let canonicalPkg = pkg.name;
        if (declFile && !declFile.startsWith(pkgDistDir)) {
          for (const [candidateDir, candidatePkg] of pkgDirToName.entries()) {
            if (declFile.startsWith(candidateDir)) {
              canonicalPkg = candidatePkg;
              break;
            }
          }
        }

        const isReexport = canonicalPkg !== pkg.name;
        const kind = getKind(sym.declarations?.[0], checker, sym);
        const typeOnly = isTypeOnlyExport(sym, checker);
        const signature = extractDeclarationSnippet(sym, checker);
        const astDocs = extractAstJsDoc(sym, checker);
        const metaKey = `${canonicalPkg}:${name}`;
        const meta = metadata[metaKey] ?? metadata[`${pkg.name}:${name}`] ?? {};

        const mergedParams = { ...astDocs.params, ...(meta.params ?? {}) };
        const details = isReexport ? [] : extractDetailsSections(sym, checker, mergedParams);

        const summary = meta.purpose || astDocs.summary || "";
        const visibility = classifyDefaultVisibility(name, astDocs.visibility, meta.visibility);
        const returns = meta.returns || astDocs.returns || "";
        const behavior = meta.behavior || "";
        const errors = meta.errors || (astDocs.throwsList.length > 0 ? astDocs.throwsList.join("; ") : "");
        const example = meta.example || (astDocs.examples.length > 0 ? astDocs.examples[0] : "");
        const related = Array.isArray(meta.related) && meta.related.length > 0 ? meta.related : astDocs.related;

        entries.push({
          name,
          pkgName: pkg.name,
          canonicalPkg,
          isReexport,
          kind,
          typeOnly,
          visibility,
          signature,
          summary,
          returns,
          behavior,
          errors,
          example,
          related,
          details,
        });
      }

      entries.sort((a, b) => a.name.localeCompare(b.name));
      packageResults.set(pkg.name, entries);
      totalExportsCount += entries.length;
    }
  }

  // Build collision-free heading map across every canonical symbol
  const anchorMap = new Map(); // "pkg:SymbolName" -> { outBase, headingTitle, slug }
  const bareSymbolMap = new Map(); // "SymbolName" -> [{ outBase, slug, pkgName }]

  for (const group of PACKAGE_GROUPS) {
    const outBase = path.basename(group.outFile);
    const canonicalNameCounts = new Map();
    for (const pkg of group.packages) {
      for (const e of packageResults.get(pkg.name) ?? []) {
        if (e.isReexport) continue;
        canonicalNameCounts.set(e.name, (canonicalNameCounts.get(e.name) ?? 0) + 1);
      }
    }

    for (const pkg of group.packages) {
      for (const e of packageResults.get(pkg.name) ?? []) {
        if (e.isReexport) continue;
        const collidesOnPage = (canonicalNameCounts.get(e.name) ?? 0) > 1;
        const headingTitle = collidesOnPage ? `\`${e.name}\` (\`${pkg.name}\`)` : `\`${e.name}\``;
        const slug = slugifyHeading(headingTitle);
        e.headingTitle = headingTitle;
        e.slug = slug;
        anchorMap.set(`${pkg.name}:${e.name}`, { outBase, headingTitle, slug });
        const existing = bareSymbolMap.get(e.name) ?? [];
        existing.push({ outBase, slug, pkgName: pkg.name });
        bareSymbolMap.set(e.name, existing);
      }
    }
  }

  return { packageResults, totalExportsCount, anchorMap, bareSymbolMap };
}

function resolveAnchorLink(targetName, currentOutBase, currentPkg, anchorMap, bareSymbolMap) {
  const samePkg = anchorMap.get(`${currentPkg}:${targetName}`);
  if (samePkg) {
    return samePkg.outBase === currentOutBase
      ? `#${samePkg.slug}`
      : `./${samePkg.outBase}#${samePkg.slug}`;
  }
  const candidates = bareSymbolMap.get(targetName);
  if (!candidates || candidates.length === 0) return null;
  const preferred = candidates.find((c) => c.outBase === currentOutBase) ?? candidates[0];
  return preferred.outBase === currentOutBase
    ? `#${preferred.slug}`
    : `./${preferred.outBase}#${preferred.slug}`;
}

function renderGroupMarkdown(group, packageResults, anchorMap, bareSymbolMap) {
  const outBase = path.basename(group.outFile);
  const pkgCount = group.packages.reduce((acc, p) => acc + (packageResults.get(p.name)?.length ?? 0), 0);
  const canonicalCount = group.packages.reduce(
    (acc, p) => acc + (packageResults.get(p.name)?.filter((e) => !e.isReexport).length ?? 0),
    0,
  );
  const documentedCount = group.packages.reduce(
    (acc, p) =>
      acc + (packageResults.get(p.name)?.filter((e) => !e.isReexport && Boolean(e.summary)).length ?? 0),
    0,
  );

  const lines = [];
  lines.push(`# ${group.title}`);
  lines.push("");
  lines.push("- **Section:** 15 — API Reference");
  lines.push(
    `- **Verified Scope:** \`@rovixjs-internal/*\` \`0.0.0\` (Private pre-release) · **AST Exports:** ${pkgCount} (${canonicalCount} canonical, ${pkgCount - canonicalCount} re-exports) · **Documented:** ${documentedCount}/${canonicalCount}`,
  );
  lines.push(`- **Companion Guide:** [${group.guideLabel}](${group.guideLink}) · [All Packages Portal](./API_REFERENCE.md)`);
  lines.push("");
  lines.push(group.description);
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Packages Covered");
  lines.push("");
  lines.push("| Package | Canonical | Re-exports | Total AST | Status | Role |");
  lines.push("| --- | ---: | ---: | ---: | --- | --- |");
  for (const pkg of group.packages) {
    const entries = packageResults.get(pkg.name) ?? [];
    const canon = entries.filter((e) => !e.isReexport).length;
    const reexp = entries.length - canon;
    lines.push(`| \`${pkg.name}\` | ${canon} | ${reexp} | ${entries.length} | Implemented | ${mdEscapeCell(pkg.purpose)} |`);
  }
  lines.push("");

  for (const pkg of group.packages) {
    const entries = packageResults.get(pkg.name) ?? [];
    const canonicalEntries = entries.filter((e) => !e.isReexport);
    const reexportEntries = entries.filter((e) => e.isReexport);

    lines.push("---");
    lines.push("");
    lines.push(`## \`${pkg.name}\``);
    lines.push("");
    lines.push(
      `${pkg.purpose} Total AST-verified exports: **${entries.length}** (**${canonicalEntries.length}** canonical, **${reexportEntries.length}** re-exports).`,
    );
    lines.push("");
    lines.push("| Symbol | Kind | Stability | Summary |");
    lines.push("| --- | --- | --- | --- |");
    for (const e of entries) {
      if (e.isReexport) {
        const target = anchorMap.get(`${e.canonicalPkg}:${e.name}`);
        const href = target
          ? target.outBase === outBase
            ? `#${target.slug}`
            : `./${target.outBase}#${target.slug}`
          : null;
        const linkPart = href ? `[\`${e.name}\`](${href})` : `\`${e.name}\``;
        lines.push(
          `| ${linkPart} | \`${e.kind}\` | Re-export | Re-exported from \`${e.canonicalPkg}\`. |`,
        );
      } else {
        const href = e.slug ? `#${e.slug}` : null;
        const nameCell = href ? `[\`${e.name}\`](${href})` : `\`${e.name}\``;
        const summaryCell = e.summary
          ? mdEscapeCell(e.summary)
          : `Pending investigation — inspect declaration for \`${e.name}\` below.`;
        lines.push(
          `| ${nameCell} | \`${e.kind}\` | ${formatVisibilityLabel(e.visibility)} | ${summaryCell} |`,
        );
      }
    }
    lines.push("");

    if (reexportEntries.length > 0) {
      lines.push(
        `> [!NOTE] **Re-exports from Upstream Packages (${reexportEntries.length}):** \`${pkg.name}\` convenience-exports these symbols directly from their canonical packages above so callers can import from a single entry point without duplicating API definitions here.`,
      );
      lines.push("");
    }

    for (const e of canonicalEntries) {
      lines.push(`### ${e.headingTitle}`);
      lines.push("");
      const importKeyword = e.typeOnly ? "import type" : "import";
      lines.push(`- **Import:** \`${importKeyword} { ${e.name} } from "${pkg.name}";\``);
      lines.push(`- **Kind:** \`${e.kind}\` · **Stability:** ${formatVisibilityLabel(e.visibility)} · **Status:** Implemented`);
      if (e.summary) {
        lines.push(`- **Purpose:** ${e.summary}`);
      } else {
        lines.push(`- **Purpose:** Needs investigation — source JSDoc/metadata not yet recorded for \`${e.name}\`.`);
      }
      if (e.behavior) {
        lines.push(`- **Behavior & Lifecycle:** ${e.behavior}`);
      }
      if (e.returns) {
        lines.push(`- **Returns:** ${e.returns}`);
      }
      if (e.errors) {
        lines.push(`- **Errors & Edge Cases:** ${e.errors}`);
      }
      lines.push("");
      lines.push("```ts");
      lines.push(e.signature);
      lines.push("```");
      lines.push("");

      for (const detail of e.details) {
        if (detail.rows.length > 0) {
          lines.push(`**${detail.heading}:**`);
          lines.push("");
          lines.push(`| ${detail.cols.join(" | ")} |`);
          lines.push(`| ${detail.cols.map(() => "---").join(" | ")} |`);
          for (const r of detail.rows) {
            lines.push(`| ${r.join(" | ")} |`);
          }
          lines.push("");
        }
      }

      if (e.example) {
        lines.push("**Example:**");
        lines.push("");
        lines.push("```ts");
        lines.push(e.example.trim());
        lines.push("```");
        lines.push("");
      }

      if (e.related && e.related.length > 0) {
        const linked = [];
        for (const relName of e.related) {
          const href = resolveAnchorLink(relName, outBase, pkg.name, anchorMap, bareSymbolMap);
          linked.push(href ? `[\`${relName}\`](${href})` : `\`${relName}\``);
        }
        lines.push(`**Related APIs:** ${linked.join(" · ")}`);
        lines.push("");
      }
    }
  }

  return lines.join("\n");
}

function renderIndexMarkdown(packageResults, totalExportsCount) {
  let totalCanonical = 0;
  let totalDocumented = 0;
  let totalWithExamples = 0;

  for (const entries of packageResults.values()) {
    for (const e of entries) {
      if (e.isReexport) continue;
      totalCanonical += 1;
      if (e.summary) totalDocumented += 1;
      if (e.example) totalWithExamples += 1;
    }
  }

  const lines = [];
  lines.push("# API Reference");
  lines.push("");
  lines.push("- **Section:** 15 — Complete Package & Symbol Reference");
  lines.push(
    `- **Source of Truth:** Extracted directly via TypeScript Compiler AST from installed \`.d.ts\` declarations across all **14 workspace packages** (**${totalExportsCount} exported symbols**; **${totalCanonical} canonical definitions** + **${totalExportsCount - totalCanonical} convenience re-exports**).`,
  );
  lines.push(
    `- **Documentation Coverage:** **${totalDocumented}/${totalCanonical}** canonical symbols documented (${((totalDocumented / Math.max(1, totalCanonical)) * 100).toFixed(1)}%), **${totalWithExamples}** with code examples.`,
  );
  lines.push("");
  lines.push("> [!NOTE]");
  lines.push("> All runtime packages are currently scoped under `@rovixjs-internal/*` (`0.0.0`, `'private': true`). Every signature, class member table, interface method parameter list, and return type is generated reproducibly from compiled `.d.ts` declarations (`scripts/generate-api-docs.mjs`).");
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Subsystem Reference Portals");
  lines.push("");
  lines.push("| Portal Page | Packages Covered | Canonical | Total AST | Reference |");
  lines.push("| --- | --- | ---: | ---: | --- |");
  for (const g of PACKAGE_GROUPS) {
    const entries = g.packages.flatMap((p) => packageResults.get(p.name) ?? []);
    const canon = entries.filter((e) => !e.isReexport).length;
    const pkgList = g.packages.map((p) => `\`${p.name}\``).join(", ");
    const fileBase = path.basename(g.outFile);
    lines.push(
      `| [${g.title.replace("API Reference — ", "")}](./${fileBase}) | ${pkgList} | ${canon} | ${entries.length} | [Open Reference](./${fileBase}) |`,
    );
  }
  lines.push("");
  lines.push("---");
  lines.push("");
  lines.push("## Complete 14-Package Symbol Inventory");
  lines.push("");
  lines.push("| # | Package | Kind Breakdown (fn / class / iface / type / const) | Canonical / Total | Documented | Reference Portal |");
  lines.push("| ---: | --- | --- | ---: | ---: | --- |");
  let idx = 1;
  for (const g of PACKAGE_GROUPS) {
    const fileBase = path.basename(g.outFile);
    for (const p of g.packages) {
      const entries = packageResults.get(p.name) ?? [];
      const canonEntries = entries.filter((e) => !e.isReexport);
      const docCount = canonEntries.filter((e) => Boolean(e.summary)).length;
      const counts = { fn: 0, cls: 0, iface: 0, type: 0, other: 0 };
      for (const e of entries) {
        if (e.kind === "function") counts.fn += 1;
        else if (e.kind === "class") counts.cls += 1;
        else if (e.kind === "interface") counts.iface += 1;
        else if (e.kind === "type") counts.type += 1;
        else counts.other += 1;
      }
      lines.push(
        `| ${idx++} | \`${p.name}\` | ${counts.fn} / ${counts.cls} / ${counts.iface} / ${counts.type} / ${counts.other} | ${canonEntries.length} / ${entries.length} | ${docCount}/${canonEntries.length} | [View ${entries.length} Symbols](./${fileBase}) |`,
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
  lines.push("Regenerate reproducibly anytime with `node scripts/generate-api-docs.mjs` and validate with `npm run verify:docs`.");
  lines.push("");
  return lines.join("\n");
}

function main() {
  const metadata = loadMetadata();
  const { packageResults, totalExportsCount, anchorMap, bareSymbolMap } = analyzePackages(metadata);

  for (const g of PACKAGE_GROUPS) {
    const md = renderGroupMarkdown(g, packageResults, anchorMap, bareSymbolMap);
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
    for (const pkgObj of inv.packages ?? []) {
      invTotal += pkgObj.exportCount ?? pkgObj.exports?.length ?? 0;
    }
    console.log(`Inventory cross-check: live .d.ts AST = ${totalExportsCount} exports vs api-exports-inventory.json = ${invTotal}`);
  }
}

main();
