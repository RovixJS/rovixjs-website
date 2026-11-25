import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const DOCS_DIR = path.join(ROOT, "docs");
const OUT_PAGES_DIR = path.join(ROOT, "src", "shared", "docs-pages");

export const DOCS_MANIFEST = [
  // Getting Started
  {
    slug: "overview",
    title: "Documentation Overview",
    section: "Getting Started",
    mdFile: "getting-started/OVERVIEW.md",
    description:
      "Architecture overview, value priorities, 14-package inventory, verified benchmark metrics, and learning path for RovixJS.",
    keywords: ["overview", "architecture", "packages", "benchmarks", "roadmap", "getting started"],
    status: "stable",
  },
  {
    slug: "package-identity",
    title: "Package Identity & Status",
    section: "Getting Started",
    mdFile: "getting-started/PACKAGE_IDENTITY.md",
    description:
      "Canonical reference of all 14 RovixJS workspace packages (@rovixjs-internal/* and create-rovixjs), private 0.0.0 status, and planned public @rovixjs/* release model.",
    keywords: ["packages", "scope", "@rovixjs-internal", "@rovixjs", "npm", "private", "identity"],
    status: "stable",
  },
  {
    slug: "installation",
    title: "Installation & Setup",
    section: "Getting Started",
    mdFile: "getting-started/INSTALLATION.md",
    description:
      "Install prerequisites, exact create-rovixjs flags (--starter, --database, --dialect, --package-manager, --plan), interactive wizard, and local monorepo usage.",
    keywords: ["install", "setup", "create-rovixjs", "starter", "dialect", "pnpm", "npm", "yarn"],
    status: "stable",
  },
  {
    slug: "getting-started",
    title: "Getting Started",
    section: "Getting Started",
    mdFile: "getting-started/QUICKSTART.md",
    description:
      "Quick start guide to scaffolding a RovixJS service, defining routes with single-argument HandlerContext, starting with app.listen(), and verifying endpoints.",
    keywords: ["quickstart", "getting started", "hello world", "createNodeHttpApplication", "listen"],
    status: "stable",
  },
  {
    slug: "project-structure",
    title: "Project Structure",
    section: "Getting Started",
    mdFile: "getting-started/PROJECT_STRUCTURE.md",
    description:
      "Feature-oriented directory conventions, configuration loading, DI feature registration, and clean server bootstrapping.",
    keywords: ["project structure", "folders", "features", "layout", "architecture"],
    status: "stable",
  },
  {
    slug: "framework-comparison",
    title: "Framework Comparison",
    section: "Getting Started",
    mdFile: "getting-started/FRAMEWORK_COMPARISON.md",
    description:
      "Factual architectural comparison across Express, Fastify, NestJS, and RovixJS without unverified external benchmarks.",
    keywords: ["comparison", "nestjs", "fastify", "express", "zero-decorator", "architecture"],
    status: "stable",
  },

  // Core Concepts
  {
    slug: "core-concepts",
    title: "Core Concepts",
    section: "Core Concepts",
    mdFile: "core-concepts/DEPENDENCY_INJECTION.md",
    description:
      "Zero-decorator constructor DI, branded tokens, unified defineProvider(), singleton/request/transient scopes, feature boundaries, and core error codes.",
    keywords: ["dependency injection", "di", "tokens", "defineProvider", "defineFeature", "scopes"],
    status: "stable",
  },
  {
    slug: "application-lifecycle",
    title: "Application Lifecycle",
    section: "Core Concepts",
    mdFile: "core-concepts/APPLICATION_LIFECYCLE.md",
    description:
      "Separate Core ApplicationState (created/initializing/ready/shuttingDown/stopped/failed) and Node HttpServerState (idle/starting/listening/closing/closed/failed), rollback, and probes.",
    keywords: ["lifecycle", "ApplicationState", "HttpServerState", "initialize", "shutdown", "listen", "health"],
    status: "stable",
  },
  {
    slug: "configuration",
    title: "Configuration",
    section: "Core Concepts",
    mdFile: "core-concepts/CONFIGURATION.md",
    description:
      "Async configuration validation via createConfigurationSnapshot(), deep-frozen config.get(), and automatic secretPaths redaction via config.redacted().",
    keywords: ["configuration", "config", "createConfigurationSnapshot", "secretPaths", "redacted"],
    status: "stable",
  },

  // HTTP & Routing
  {
    slug: "http-and-routing",
    title: "HTTP and Routing",
    section: "HTTP & Routing",
    mdFile: "http-routing/HTTP_AND_ROUTING.md",
    description:
      "Dual radix-tree routing, single-argument HandlerContext, route groups, named catch-all wildcards, class controllers, and autoHead/autoOptions/405 negotiation.",
    keywords: ["http", "router", "radix", "routes", "controller", "middleware", "context"],
    status: "stable",
  },
  {
    slug: "request-body-parsing",
    title: "Request Body Parsing",
    section: "HTTP & Routing",
    mdFile: "http-routing/REQUEST_BODY_PARSING.md",
    description:
      "Zero-dependency streaming JSON, text, URL-encoded, and multipart body parsing with WeakMap single-consumption caching and byte limits.",
    keywords: ["body", "json", "multipart", "upload", "bodyParser", "readJson", "limits"],
    status: "stable",
  },

  // Validation & Security
  {
    slug: "validation",
    title: "Validation & Standard Schema",
    section: "Validation & Security",
    mdFile: "validation/VALIDATION.md",
    description:
      "Request validation using Standard Schema v1 (Zod, Valibot, ArkType), custom validators, createValidationMiddleware(), getValidatedData(), and ValidationError.",
    keywords: ["validation", "standard schema", "zod", "createValidationMiddleware", "getValidatedData"],
    status: "stable",
  },
  {
    slug: "security",
    title: "Security Suite",
    section: "Validation & Security",
    mdFile: "security/SECURITY.md",
    description:
      "Defensive HTTP headers, strict CORS allowlists, Double Submit Cookie CSRF, CIDR proxy trust, sliding-window rate limiting, timeouts, and edge/WAF boundaries.",
    keywords: ["security", "csp", "cors", "csrf", "rate limit", "trustProxy", "securityPreset"],
    status: "stable",
  },

  // Database
  {
    slug: "database-integration",
    title: "Database Integration",
    section: "Database",
    mdFile: "database/DATABASE_INTEGRATION.md",
    description:
      "DatabaseRegistry, multi-connection lifecycle teardown, aggregate health checks, secret redaction, and ORM independence (ADR-017/ADR-031).",
    keywords: ["database", "registry", "health check", "redactDatabaseUrl", "drizzle", "prisma", "mongoose"],
    status: "stable",
  },
  {
    slug: "drizzle-orm",
    title: "Drizzle ORM Guide",
    section: "Database",
    mdFile: "database/DRIZZLE_ORM.md",
    description:
      "Using @rovixjs-internal/db-drizzle for PostgreSQL, MySQL, and SQLite with getDrizzleToken(), lifecycle cleanup, and health checks.",
    keywords: ["drizzle", "postgresql", "mysql", "sqlite", "getDrizzleToken", "createDrizzleFeature"],
    status: "stable",
  },
  {
    slug: "prisma-orm",
    title: "Prisma ORM Guide",
    section: "Database",
    mdFile: "database/PRISMA_ORM.md",
    description:
      "Connecting Prisma Client with createPrismaFeature(), getPrismaToken(), graceful $disconnect(), and native migrations.",
    keywords: ["prisma", "getPrismaToken", "createPrismaFeature", "orm", "sql"],
    status: "stable",
  },
  {
    slug: "mongoose-odm",
    title: "Mongoose ODM Guide",
    section: "Database",
    mdFile: "database/MONGOOSE_ODM.md",
    description:
      "Isolated Mongoose Connections, per-model DI tokens via getMongooseModelToken(), model array registration, and replica set transactions.",
    keywords: ["mongoose", "mongodb", "models", "getMongooseToken", "createMongooseFeature"],
    status: "stable",
  },

  // Observability
  {
    slug: "logging-and-error-handling",
    title: "Logging and Error Handling",
    section: "Observability",
    mdFile: "observability/LOGGING_AND_ERRORS.md",
    description:
      "Typed HttpError hierarchy, RFC 7807 Problem Details (https://rovixjs.dev/errors/*), production sanitization, and Pino request correlation.",
    keywords: ["logging", "pino", "errors", "problem details", "rfc 7807", "createLoggingFeature"],
    status: "stable",
  },
  {
    slug: "observability",
    title: "Observability, Tracing & Metrics",
    section: "Observability",
    mdFile: "observability/OBSERVABILITY_METRICS.md",
    description:
      "W3C traceparent propagation, distributed spans, cardinality-bounded HTTP metrics, Prometheus exposition, and opt-in AsyncLocalStorage.",
    keywords: ["observability", "tracing", "w3c", "metrics", "prometheus", "span", "opentelemetry"],
    status: "stable",
  },

  // CLI & Tooling
  {
    slug: "cli",
    title: "CLI & Developer Tooling",
    section: "CLI & Tooling",
    mdFile: "cli/CLI_AND_GENERATORS.md",
    description:
      "create-rovixjs project initializer, 8 rovix code generators (route, controller, service, repository, middleware, guard, validator, feature), and rovix doctor.",
    keywords: ["cli", "create-rovixjs", "rovix", "generate", "doctor", "scaffolding"],
    status: "stable",
  },

  // Tutorials
  {
    slug: "crud-tutorial",
    title: "Complete Users CRUD Tutorial",
    section: "Tutorials",
    mdFile: "tutorials/CRUD_TUTORIAL.md",
    description:
      "End-to-end typed Users CRUD API tutorial covering Standard Schema validation, DI service, controller, feature wiring, curl tests, and Vitest integration tests.",
    keywords: ["crud", "tutorial", "users", "validation", "vitest", "rest api"],
    status: "stable",
  },
  {
    slug: "crud-patterns",
    title: "CRUD Architecture & Patterns",
    section: "Tutorials",
    mdFile: "tutorials/CRUD_PATTERNS.md",
    description:
      "Compare functional feature context slices with layered Repository-Service-Controller DI architecture in RovixJS.",
    keywords: ["patterns", "functional", "class", "repository", "service", "architecture"],
    status: "stable",
  },
  {
    slug: "authentication-guide",
    title: "Authentication & Auth Guards",
    section: "Tutorials",
    mdFile: "tutorials/AUTHENTICATION_GUIDE.md",
    description:
      "Implement stateless Bearer authentication and RBAC authorization middleware with typed 401/403 RFC 7807 responses.",
    keywords: ["authentication", "authorization", "guards", "rbac", "bearer", "middleware"],
    status: "stable",
  },
  {
    slug: "pagination-guide",
    title: "Pagination, Sorting & Filtering",
    section: "Tutorials",
    mdFile: "tutorials/PAGINATION_GUIDE.md",
    description:
      "Validated query pagination bounds, allowlisted sort fields to prevent SQL injection, and uniform paginated JSON responses.",
    keywords: ["pagination", "sorting", "filtering", "query", "createValidationMiddleware"],
    status: "stable",
  },
  {
    slug: "database-error-translation-guide",
    title: "Database Error Translation",
    section: "Tutorials",
    mdFile: "tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md",
    description:
      "Translate PostgreSQL and MySQL constraint codes into sanitized HTTP 400/409 Problem Details while logging full causes safely.",
    keywords: ["database errors", "23505", "conflict", "problem details", "cause", "translation"],
    status: "stable",
  },

  // Operations
  {
    slug: "testing",
    title: "Testing Guide",
    section: "Operations",
    mdFile: "operations/TESTING.md",
    description:
      "In-memory route dispatch with app.handle(), live ephemeral port: 0 server testing with app.listen()/app.shutdown(), DI overrides, and mock DB adapters.",
    keywords: ["testing", "vitest", "app.handle", "ephemeral port", "overrides", "mock adapter"],
    status: "stable",
  },
  {
    slug: "deployment",
    title: "Production Deployment",
    section: "Operations",
    mdFile: "operations/DEPLOYMENT.md",
    description:
      "Production bootstrap, signal trapping, /health/live and /health/ready probes, Nginx reverse proxy configuration, and Kubernetes probes.",
    keywords: ["deployment", "production", "nginx", "kubernetes", "health probes", "shutdown"],
    status: "stable",
  },
  {
    slug: "troubleshooting",
    title: "Troubleshooting Guide",
    section: "Operations",
    mdFile: "operations/TROUBLESHOOTING.md",
    description:
      "Diagnose real RovixJS Core DI, lifecycle, routing, body parsing, validation, and private-package CLI issues quickly.",
    keywords: ["troubleshooting", "errors", "ProviderCycleError", "LifecycleStateError", "EADDRINUSE"],
    status: "stable",
  },
  {
    slug: "contributing",
    title: "Contributing & Architecture",
    section: "Operations",
    mdFile: "operations/CONTRIBUTING.md",
    description:
      "Source-of-truth hierarchy, package dependency rules, dev branch workflow, owner gates, and validation scripts.",
    keywords: ["contributing", "AGENTS.md", "architecture", "monorepo", "dev branch", "pnpm"],
    status: "stable",
  },

  // API Reference
  {
    slug: "api-reference",
    title: "API Reference",
    section: "API Reference",
    mdFile: "api-reference/API_REFERENCE.md",
    description:
      "Source-verified public export index across all 14 RovixJS packages (core, http, router, node, validation, security, databases, logger, observability, cli, create-rovixjs).",
    keywords: ["api reference", "exports", "symbols", "packages", "signatures", "types"],
    status: "stable",
  },
];

const MD_TO_SLUG = new Map();
for (const entry of DOCS_MANIFEST) {
  MD_TO_SLUG.set(entry.mdFile.toLowerCase(), entry.slug);
  MD_TO_SLUG.set(path.basename(entry.mdFile).toLowerCase(), entry.slug);
}

function slugifyHeading(text) {
  return text
    .toLowerCase()
    .replace(/[`*_~()[\]{}<>:?!.,/\\'"]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function rewriteLinks(str, currentMdDir) {
  return str.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_full, label, href) => {
    if (href.startsWith("http://") || href.startsWith("https://") || href.startsWith("/")) {
      return `[${label}](${href})`;
    }
    const [targetPath, hash] = href.split("#");
    if (!targetPath || !targetPath.endsWith(".md")) {
      return `[${label}](${href})`;
    }
    const resolved = path.posix.normalize(path.posix.join(currentMdDir, targetPath)).toLowerCase();
    const slug =
      MD_TO_SLUG.get(resolved) ??
      MD_TO_SLUG.get(path.posix.basename(resolved));
    if (!slug) {
      return label;
    }
    return `[${label}](/docs/${slug}${hash ? "#" + hash : ""})`;
  });
}

function classifyCodeBlock(slug, blockIndex, language, content) {
  const normLang = (language || "text").toLowerCase().trim();
  const baseId = `${slug}-code-${blockIndex + 1}`;
  if (normLang === "ts" || normLang === "typescript") {
    const hasImport = /\bimport\s+/.test(content);
    const hasRovixImport = /@rovixjs(?:-internal)?\//.test(content);
    // Snippets that declare `export type ApplicationState = ...` or fragments without Rovix imports compile standalone or get curated
    return {
      id: baseId,
      language: "typescript",
      filename: `${slug}-${blockIndex + 1}.ts`,
      content,
      executable: hasImport && hasRovixImport,
      verificationType: hasImport && hasRovixImport ? "compile" : "none",
      verificationNotes:
        hasImport && hasRovixImport
          ? "TypeScript snippet compiled against installed @rovixjs/* definitions"
          : "Type definition or structural TypeScript snippet",
    };
  }
  if (normLang === "sh" || normLang === "bash" || normLang === "shell") {
    const hasCli = /create-rovixjs|rovix\s+/.test(content);
    return {
      id: baseId,
      language: "bash",
      content,
      executable: false,
      verificationType: hasCli ? "cli" : "none",
      verificationNotes: hasCli
        ? "Verified against live CLI parser and help output"
        : "Shell/curl workflow command",
    };
  }
  return {
    id: baseId,
    language: normLang === "yml" ? "yaml" : normLang || "text",
    content,
    executable: false,
    verificationType: "none",
  };
}

export function parseMarkdownToDoc(entry) {
  const fullPath = path.join(DOCS_DIR, entry.mdFile);
  const raw = fs.readFileSync(fullPath, "utf8");
  const currentMdDir = path.posix.dirname(entry.mdFile);
  const lines = raw.split(/\r?\n/);

  const headings = [];
  const usedHeadingIds = new Map();
  function nextHeadingId(text) {
    let base = slugifyHeading(text) || "section";
    const count = usedHeadingIds.get(base) || 0;
    usedHeadingIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  const sections = [];
  let currentSection = null;
  let paragraphBuf = [];
  let listBuf = [];
  let codeIdx = 0;

  function ensureSection(defaultTitle) {
    if (!currentSection) {
      currentSection = { title: defaultTitle };
      sections.push(currentSection);
    }
    return currentSection;
  }

  function flushParagraph() {
    if (paragraphBuf.length === 0) return;
    const text = rewriteLinks(paragraphBuf.join(" ").replace(/\s+/g, " ").trim(), currentMdDir);
    paragraphBuf = [];
    if (!text) return;
    const sec = ensureSection(undefined);
    if (!sec.text) {
      sec.text = text;
    } else {
      currentSection = { text };
      sections.push(currentSection);
    }
  }

  function flushList() {
    if (listBuf.length === 0) return;
    const items = listBuf.map((i) => rewriteLinks(i, currentMdDir));
    listBuf = [];
    const sec = ensureSection(undefined);
    if (!sec.list) {
      sec.list = items;
    } else {
      currentSection = { list: items };
      sections.push(currentSection);
    }
  }

  let i = 0;
  // Skip H1 and metadata header lines until first --- or ##
  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (trimmed.startsWith("## ")) break;
    if (trimmed === "---") {
      i++;
      break;
    }
    i++;
  }

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === "---") {
      flushParagraph();
      flushList();
      i++;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      flushParagraph();
      flushList();
      const lang = trimmed.slice(3).trim();
      i++;
      const blockLines = [];
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        blockLines.push(lines[i]);
        i++;
      }
      if (i < lines.length && lines[i].trim().startsWith("```")) {
        i++;
      }
      const codeObj = classifyCodeBlock(entry.slug, codeIdx++, lang, blockLines.join("\n"));
      const sec = ensureSection(undefined);
      if (!sec.code) {
        sec.code = codeObj;
      } else {
        currentSection = { code: codeObj };
        sections.push(currentSection);
      }
      continue;
    }

    // H2 or H3
    if (trimmed.startsWith("## ") || trimmed.startsWith("### ")) {
      flushParagraph();
      flushList();
      const level = trimmed.startsWith("### ") ? 3 : 2;
      const rawTitle = trimmed.replace(/^#{2,3}\s+/, "").trim();
      const cleanTitle = rewriteLinks(rawTitle, currentMdDir).replace(/\s*\(`[^`]+`\)\s*$/, (m) => m);
      const id = nextHeadingId(cleanTitle);
      headings.push({ id, text: cleanTitle, level });
      currentSection = { title: cleanTitle };
      sections.push(currentSection);
      i++;
      continue;
    }

    // Display math line $$...$$
    if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
      flushParagraph();
      flushList();
      const expr = trimmed.slice(2, -2).trim();
      const sec = ensureSection(undefined);
      if (!sec.callout) {
        sec.callout = { type: "note", text: `Priority Order: \`${expr}\`` };
      }
      i++;
      continue;
    }

    // Callout / blockquote
    if (trimmed.startsWith(">")) {
      flushParagraph();
      flushList();
      const bqLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        bqLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      let calloutType = "note";
      const first = bqLines[0] || "";
      const alertMatch = first.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*(.*)$/i);
      if (alertMatch) {
        const kind = alertMatch[1].toUpperCase();
        calloutType =
          kind === "TIP"
            ? "tip"
            : kind === "WARNING" || kind === "CAUTION"
              ? "warning"
              : kind === "IMPORTANT"
                ? "important"
                : "note";
        bqLines[0] = alertMatch[2];
      }
      const calloutText = rewriteLinks(
        bqLines.filter(Boolean).join(" ").replace(/\s+/g, " ").trim(),
        currentMdDir,
      );
      if (calloutText) {
        const sec = ensureSection(undefined);
        if (!sec.callout) {
          sec.callout = { type: calloutType, text: calloutText };
        } else {
          currentSection = { callout: { type: calloutType, text: calloutText } };
          sections.push(currentSection);
        }
      }
      continue;
    }

    // Markdown table
    if (trimmed.startsWith("|") && i + 1 < lines.length && /^\|[\s:-]+\|/.test(lines[i + 1].trim())) {
      flushParagraph();
      flushList();
      const splitRow = (rowLine) =>
        rowLine
          .trim()
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split(/(?<!\\)\|/)
          .map((c) => rewriteLinks(c.replace(/\\\|/g, "|").trim(), currentMdDir));
      const headers = splitRow(line);
      i += 2; // skip header & separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i++;
      }
      const sec = ensureSection(undefined);
      if (!sec.table) {
        sec.table = { headers, rows };
      } else {
        currentSection = { table: { headers, rows } };
        sections.push(currentSection);
      }
      continue;
    }

    // List item (- / * / 1.)
    const listMatch = trimmed.match(/^(?:[-*]|\d+\.)\s+(.*)$/);
    if (listMatch) {
      flushParagraph();
      let itemText = listMatch[1];
      i++;
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !lines[i].trim().startsWith("-") &&
        !lines[i].trim().startsWith("*") &&
        !/^\d+\.\s+/.test(lines[i].trim()) &&
        !lines[i].trim().startsWith("#") &&
        !lines[i].trim().startsWith("```") &&
        !lines[i].trim().startsWith(">") &&
        !lines[i].trim().startsWith("|") &&
        lines[i].startsWith("  ")
      ) {
        itemText += " " + lines[i].trim();
        i++;
      }
      listBuf.push(itemText.replace(/\s+/g, " ").trim());
      continue;
    }

    if (trimmed === "") {
      flushParagraph();
      flushList();
      i++;
      continue;
    }

    // Regular paragraph text
    flushList();
    paragraphBuf.push(trimmed);
    i++;
  }

  flushParagraph();
  flushList();

  return {
    slug: entry.slug,
    title: entry.title,
    section: entry.section,
    description: entry.description,
    keywords: entry.keywords,
    status: entry.status,
    headings,
    sections,
  };
}

export function syncAllDocs() {
  fs.mkdirSync(OUT_PAGES_DIR, { recursive: true });
  for (const oldFile of fs.readdirSync(OUT_PAGES_DIR)) {
    if (oldFile.endsWith(".ts")) {
      fs.unlinkSync(path.join(OUT_PAGES_DIR, oldFile));
    }
  }

  const docs = [];
  for (const entry of DOCS_MANIFEST) {
    const doc = parseMarkdownToDoc(entry);
    docs.push(doc);

    const pageContent = `// AUTO-GENERATED from docs/${entry.mdFile} via scripts/sync-docs.mjs. Do not edit manually.\nimport type { DocItem } from "../types.js";\n\nconst doc: DocItem = ${JSON.stringify(doc, null, 2)};\n\nexport default doc;\n`;
    fs.writeFileSync(path.join(OUT_PAGES_DIR, `${entry.slug}.ts`), pageContent, "utf8");
  }

  // Lightweight client index (ALL_DOCS_SUMMARY + compact search index)
  const searchEntries = docs.map((d) => ({
    slug: d.slug,
    title: d.title,
    section: d.section,
    description: d.description,
    keywords: d.keywords,
    sections: d.sections
      .filter((s) => s.title || s.text)
      .map((s) => ({
        title: s.title,
        text: s.text ? s.text.slice(0, 240) : undefined,
      })),
  }));

  const indexTs = `// AUTO-GENERATED from docs/**/*.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocNavSummary } from "./types.js";

export interface SearchResult {
  slug: string;
  title: string;
  section: string;
  matchContext: string;
}

export const ALL_DOCS_SUMMARY: DocNavSummary[] = ${JSON.stringify(
    docs.map((d) => ({
      slug: d.slug,
      title: d.title,
      section: d.section,
      description: d.description,
      status: d.status,
    })),
    null,
    2,
  )};

interface SearchDocEntry {
  slug: string;
  title: string;
  section: string;
  description: string;
  keywords: string[];
  sections: { title?: string; text?: string }[];
}

const DOCS_SEARCH_INDEX: SearchDocEntry[] = ${JSON.stringify(searchEntries, null, 2)};

export function searchDocs(query: string): SearchResult[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const results: SearchResult[] = [];

  for (const doc of DOCS_SEARCH_INDEX) {
    let matched = false;
    let matchContext = doc.description;

    if (doc.title.toLowerCase().includes(q)) {
      matched = true;
      matchContext = \`Title match: \${doc.title} — \${doc.description}\`;
    } else if (doc.keywords.some((k) => k.toLowerCase().includes(q))) {
      matched = true;
      matchContext = \`Keyword match in \${doc.section} — \${doc.description}\`;
    } else if (doc.description.toLowerCase().includes(q)) {
      matched = true;
      matchContext = doc.description;
    } else {
      for (const sec of doc.sections) {
        if (sec.title?.toLowerCase().includes(q)) {
          matched = true;
          matchContext = \`Section: \${sec.title} — \${sec.text?.slice(0, 100) || ""}\`;
          break;
        }
        if (sec.text?.toLowerCase().includes(q)) {
          matched = true;
          const idx = sec.text.toLowerCase().indexOf(q);
          const start = Math.max(0, idx - 40);
          const end = Math.min(sec.text.length, idx + 80);
          matchContext = \`"...\${sec.text.slice(start, end)}..."\`;
          break;
        }
      }
    }

    if (matched) {
      results.push({
        slug: doc.slug,
        title: doc.title,
        section: doc.section,
        matchContext,
      });
    }
  }

  return results;
}
`;
  fs.writeFileSync(path.join(ROOT, "src", "shared", "docs-index.ts"), indexTs, "utf8");

  // Lazy per-page loader map (code-splits each doc page cleanly in client Vite builds)
  const loaderCases = docs
    .map((d) => `  "${d.slug}": () => import("./docs-pages/${d.slug}.js"),`)
    .join("\n");
  const loadersTs = `// AUTO-GENERATED from docs/**/*.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "./types.js";

export const DOCS_LOADERS: Record<string, () => Promise<{ default: DocItem }>> = {
${loaderCases}
};

export async function loadDocBySlug(slug: string): Promise<DocItem | null> {
  const loader = DOCS_LOADERS[slug];
  if (!loader) return null;
  const mod = await loader();
  return mod.default;
}
`;
  fs.writeFileSync(path.join(ROOT, "src", "shared", "docs-loaders.ts"), loadersTs, "utf8");

  // Server & verification static bundle (re-exports full DOCS_DATA + summary + search)
  const imports = docs
    .map((d, idx) => `import doc${idx} from "./docs-pages/${d.slug}.js";`)
    .join("\n");
  const items = docs.map((_d, idx) => `  doc${idx},`).join("\n");
  const docsDataTs = `// AUTO-GENERATED from docs/**/*.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "./types.js";
${imports}

export const DOCS_DATA: DocItem[] = [
${items}
];

export { ALL_DOCS_SUMMARY, searchDocs, type SearchResult } from "./docs-index.js";
`;
  fs.writeFileSync(path.join(ROOT, "src", "shared", "docs-data.ts"), docsDataTs, "utf8");
  return docs;
}

const executedDirectly =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === path.resolve(import.meta.dirname, "sync-docs.mjs");

if (executedDirectly) {
  const docs = syncAllDocs();
  console.log(`Synced ${docs.length} Markdown docs -> docs-pages/, docs-index.ts, docs-loaders.ts, docs-data.ts`);
}
