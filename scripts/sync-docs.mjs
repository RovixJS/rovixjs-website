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
    slug: "http-and-error-handling",
    title: "HTTP Contracts & Error Handling",
    section: "HTTP & Routing",
    mdFile: "http-routing/HTTP_AND_ERROR_HANDLING.md",
    description:
      "HTTP status constants, response builders, query parsing, typed HttpError hierarchy, RFC 7807 Problem Details, and createHttpErrorHandler.",
    keywords: [
      "http",
      "HttpError",
      "Problem Details",
      "HttpResponse",
      "createHttpErrorHandler",
      "parseQueryString",
      "error handling",
    ],
    status: "stable",
  },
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
  // Expanded Introduction, Programming Styles, CLI, Tutorials, and Per-Package API Reference
  {
    slug: "architecture-internals",
    title: "How RovixJS Works Internally",
    section: "Introduction",
    mdFile: "getting-started/ARCHITECTURE_INTERNALS.md",
    description:
      "Boot phases, DI graph compilation, radix trie construction, onion middleware composition, feature.context rules, and reverse disposal.",
    keywords: ["internals", "architecture", "lifecycle", "radix", "compileAppRouter", "feature.context"],
    status: "stable",
  },
  {
    slug: "functional-development",
    title: "Functional Development (Track A)",
    section: "Programming Styles",
    mdFile: "programming-styles/FUNCTIONAL_DEVELOPMENT.md",
    description:
      "Complete functional architecture track: factories, closures, functional features, middleware, guards, validators, repositories, testing, and Users CRUD API.",
    keywords: ["functional", "factories", "feature.context", "middleware", "guards", "users crud"],
    status: "stable",
  },
  {
    slug: "class-based-development",
    title: "Class-Based Development (Track B)",
    section: "Programming Styles",
    mdFile: "programming-styles/CLASS_BASED_DEVELOPMENT.md",
    description:
      "Complete class-based architecture track: controllers, services, repositories, static readonly inject, erasableSyntaxOnly rules, and Users CRUD API.",
    keywords: ["class", "controller", "defineController", "static readonly inject", "erasableSyntaxOnly"],
    status: "stable",
  },
  {
    slug: "choosing-styles",
    title: "Choosing Between Styles (Track C)",
    section: "Programming Styles",
    mdFile: "programming-styles/CHOOSING_STYLES.md",
    description:
      "Side-by-side comparison of Functional vs Class-Based RovixJS development, performance parity, testing, team scaling, and hybrid architecture.",
    keywords: ["comparison", "functional vs class", "hybrid", "architecture decision", "users api diff"],
    status: "stable",
  },
  {
    slug: "cli-generators",
    title: "CLI Code Generators",
    section: "CLI & Tooling",
    mdFile: "cli/CLI_GENERATORS.md",
    description:
      "Complete reference for rovix generate across all 8 artifact types in both functional and class styles, flags, caveats, and 6 hands-on CLI tutorials.",
    keywords: ["rovix generate", "generators", "controller", "service", "repository", "guard", "validator"],
    status: "stable",
  },
  {
    slug: "cli-doctor",
    title: "CLI Doctor Diagnostics",
    section: "CLI & Tooling",
    mdFile: "cli/CLI_DOCTOR.md",
    description:
      "Run rovix doctor non-mutating health diagnostics across project root, dependency scopes, TypeScript strictness, templates, and Node runtime.",
    keywords: ["rovix doctor", "diagnostics", "--json", "tsconfig", "scope consistency"],
    status: "stable",
  },
  {
    slug: "tutorial-hub",
    title: "Practical Tutorial Hub",
    section: "Tutorials",
    mdFile: "tutorials/TUTORIAL_HUB.md",
    description:
      "Progressive Beginner, Intermediate, and Advanced tutorial roadmap from Hello World to full multi-feature production REST services.",
    keywords: ["tutorials", "curriculum", "beginner", "intermediate", "advanced", "projects"],
    status: "stable",
  },
  {
    slug: "beginner-projects",
    title: "Beginner Progressive Projects",
    section: "Tutorials",
    mdFile: "tutorials/BEGINNER_PROJECTS.md",
    description:
      "Step-by-step beginner projects: Hello World parameters endpoint and validated Task Management API with middleware and assertions.",
    keywords: ["beginner", "hello world", "tasks api", "middleware", "validation", "tutorial"],
    status: "stable",
  },
  {
    slug: "ecommerce-api-tutorial",
    title: "E-Commerce Orders API Tutorial",
    section: "Tutorials",
    mdFile: "tutorials/ECOMMERCE_API_TUTORIAL.md",
    description:
      "Intermediate multi-feature Catalog + Orders API using feature visibility boundaries, stock reservation conflicts, and app.handle integration tests.",
    keywords: ["ecommerce", "orders", "catalog", "feature dependencies", "intermediate", "transactions"],
    status: "stable",
  },
  {
    slug: "production-api-tutorial",
    title: "Production-Ready REST API",
    section: "Tutorials",
    mdFile: "tutorials/PRODUCTION_API_TUTORIAL.md",
    description:
      "Advanced capstone combining redacted configuration, Pino logging, OpenTelemetry tracing, Prometheus /metrics, securityPreset, and database probes.",
    keywords: ["production api", "advanced", "observability", "metrics", "security", "health ready"],
    status: "stable",
  },
  {
    slug: "api-core",
    title: "API Reference — Core Kernel & DI",
    section: "API Reference",
    mdFile: "api-reference/API_CORE.md",
    description:
      "Complete AST-verified symbol reference for @rovixjs-internal/core: createApplication, tokens, providers, features, configuration, lifecycle errors.",
    keywords: ["api", "@rovixjs-internal/core", "createApplication", "createToken", "defineFeature"],
    status: "stable",
  },
  {
    slug: "api-http-router",
    title: "API Reference — HTTP, Router & Node",
    section: "API Reference",
    mdFile: "api-reference/API_HTTP_ROUTER.md",
    description:
      "Complete AST-verified symbol reference for @rovixjs-internal/http, @rovixjs-internal/router, and @rovixjs-internal/node (265 exports).",
    keywords: ["api", "http", "router", "node", "createRouter", "createHttpErrorHandler", "defineController"],
    status: "stable",
  },
  {
    slug: "api-validation-security",
    title: "API Reference — Validation & Security",
    section: "API Reference",
    mdFile: "api-reference/API_VALIDATION_SECURITY.md",
    description:
      "Complete AST-verified symbol reference for @rovixjs-internal/validation and @rovixjs-internal/security (48 exports).",
    keywords: ["api", "validation", "security", "createValidationMiddleware", "securityPreset", "rateLimit"],
    status: "stable",
  },
  {
    slug: "api-database",
    title: "API Reference — Database & ORM Adapters",
    section: "API Reference",
    mdFile: "api-reference/API_DATABASE.md",
    description:
      "Complete AST-verified symbol reference for database, db-drizzle, db-prisma, and db-mongoose (102 exports).",
    keywords: ["api", "database", "db-drizzle", "db-prisma", "db-mongoose", "DatabaseRegistry"],
    status: "stable",
  },
  {
    slug: "api-observability-logging",
    title: "API Reference — Logging & Observability",
    section: "API Reference",
    mdFile: "api-reference/API_OBSERVABILITY_LOGGING.md",
    description:
      "Complete AST-verified symbol reference for @rovixjs-internal/logger-pino and @rovixjs-internal/observability (119 exports).",
    keywords: ["api", "logger-pino", "observability", "Tracer", "MetricsRegistry", "formatPrometheus"],
    status: "stable",
  },
  {
    slug: "api-cli",
    title: "API Reference — CLI & Project Initializer",
    section: "API Reference",
    mdFile: "api-reference/API_CLI.md",
    description:
      "Complete AST-verified symbol reference for @rovixjs-internal/cli and create-rovixjs (69 exports).",
    keywords: ["api", "cli", "create-rovixjs", "compileProjectPlan", "parseCliArguments"],
    status: "stable",
  },
];

// Assign cohesive Introduction section for top-level overview/comparison/identity pages
for (const item of DOCS_MANIFEST) {
  if (
    item.slug === "overview" ||
    item.slug === "package-identity" ||
    item.slug === "framework-comparison"
  ) {
    item.section = "Introduction";
  }
}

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

const HAS_UNINSTALLED_PEER =
  /\bfrom\s+["'](?:zod|valibot|arktype|pg|drizzle-orm(?:\/[^"']*)?|drizzle-kit|@prisma\/client|mongoose|mysql2(?:\/[^"']*)?|better-sqlite3|pino)["']/;

const REQUIRES_EXTERNAL_RUNTIME_PEER =
  /@rovixjs(?:-internal)?\/logger-pino|\bfrom\s+["'](?:pg|drizzle-orm(?:\/[^"']*)?|drizzle-kit|@prisma\/client|mongoose|mysql2(?:\/[^"']*)?|better-sqlite3|pino)["']/;

const IS_EXECUTABLE_TS = (slug, explicitFilename, content) => {
  if (!/\bimport\s+/.test(content)) return false;
  if (HAS_UNINSTALLED_PEER.test(content)) return false;
  if (explicitFilename && /\.(?:verify|test)\.ts$/.test(explicitFilename) && !/from\s+["']vitest["']/.test(content)) {
    return true;
  }
  if (
    slug === "ecommerce-api-tutorial" && explicitFilename === "src/main.ts" ||
    slug === "production-api-tutorial" && (explicitFilename === "src/production-server.ts" || /Production REST API verified cleanly/.test(content)) ||
    slug === "deployment" && explicitFilename === "src/verify-prod.ts" ||
    slug === "beginner-projects" && /listen\(0/.test(content) && /assert\./.test(content)
  ) {
    return true;
  }
  return (
    /(?:await\s+(?:app|server)\.listen\(0|await\s+app\.initialize\(\))/.test(content) &&
    /(?:await\s+(?:app|server)\.(?:shutdown|close)\(|assert\.)/.test(content)
  );
};

function classifyCodeBlock(slug, blockIndex, language, content, explicitFilename) {
  const normLang = (language || "text").toLowerCase().trim();
  const baseId = `${slug}-code-${blockIndex + 1}`;
  if (normLang === "ts" || normLang === "typescript") {
    const filename = explicitFilename || `${slug}-${blockIndex + 1}.ts`;
    const hasImport = /\bimport\s+/.test(content);
    const hasRovixOrRelative = /@rovixjs(?:-internal)?\/|from\s+["']\.\.?\//.test(content);
    const usesPeer = HAS_UNINSTALLED_PEER.test(content);
    const usesRuntimePeer = REQUIRES_EXTERNAL_RUNTIME_PEER.test(content);

    if (hasImport && (hasRovixOrRelative || usesPeer || Boolean(explicitFilename))) {
      const exec = IS_EXECUTABLE_TS(slug, explicitFilename, content);
      return {
        id: baseId,
        language: "typescript",
        filename,
        content,
        executable: exec,
        verificationType: exec ? "execute" : "compile",
        ...(usesRuntimePeer ? { requiresExternal: true } : {}),
        verificationNotes: exec
          ? usesRuntimePeer
            ? "Executable Markdown tutorial (compiles strictly; runtime requires optional peer or external service)"
            : "Executable Markdown code example compiled and run against RovixJS runtime"
          : usesPeer
            ? "Compile-verified TypeScript snippet using installed/structural peer definitions"
            : "TypeScript snippet compiled against installed @rovixjs-internal/* definitions",
      };
    }

    let skipReason = "inline-fragment";
    let verificationNotes = "Partial inline TypeScript fragment without module imports";
    if (slug.startsWith("api-")) {
      skipReason = "api-declaration";
      verificationNotes = "AST-extracted .d.ts type/API declaration signature";
    } else if (/Anti-pattern|^\s*\/\/\s*BAD\b|❌/i.test(content)) {
      skipReason = "anti-pattern-illustration";
      verificationNotes = "Intentional anti-pattern illustration (non-compilable by design)";
    } else if (/\bexport\s+(?:declare|interface|type)\b|^(?:interface|type)\s+/m.test(content)) {
      skipReason = "guide-signature";
      verificationNotes = "API signature or structural contract overview";
    }

    return {
      id: baseId,
      language: "typescript",
      filename,
      content,
      executable: false,
      verificationType: "none",
      skipReason,
      verificationNotes,
    };
  }
  if (normLang === "sh" || normLang === "bash" || normLang === "shell") {
    const hasCli = /create-rovixjs|\brovix\s+/.test(content);
    return {
      id: baseId,
      language: "bash",
      ...(explicitFilename ? { filename: explicitFilename } : {}),
      content,
      executable: false,
      verificationType: hasCli ? "cli" : "none",
      ...(hasCli ? {} : { skipReason: "shell-workflow" }),
      verificationNotes: hasCli
        ? "Verified against live CLI parser, execution, and help output"
        : "Shell/curl/container workflow reference command",
    };
  }
  const normalizedLanguage =
    normLang === "yml" ? "yaml" : normLang === "dotenv" ? "env" : normLang || "text";
  return {
    id: baseId,
    language: normalizedLanguage,
    ...(explicitFilename ? { filename: explicitFilename } : {}),
    content,
    executable: false,
    verificationType: "none",
    skipReason: normalizedLanguage === "json" ? "json-config" : "non-code-artifact",
    verificationNotes:
      normalizedLanguage === "json"
        ? "JSON configuration validated via JSON.parse"
        : "Configuration, template, diagram, or terminal output illustration",
  };
}

function parseLinesToSections(
  lines,
  headings,
  nextHeadingId,
  currentMdDir,
  state,
  allowHeadingsInToc,
  slug,
) {
  const sections = [];
  let currentSection = null;
  let paragraphBuf = [];
  let listBuf = [];
  let listOrdered = false;
  let pendingFilename;

  function ensureSection(defaultTitle) {
    if (!currentSection) {
      currentSection = { title: defaultTitle };
      sections.push(currentSection);
    }
    return currentSection;
  }

  function flushParagraph() {
    if (paragraphBuf.length === 0) return;
    const rawJoined = paragraphBuf.join(" ").replace(/\s+/g, " ").trim();
    paragraphBuf = [];
    if (!rawJoined) return;
    const fileMatch = rawJoined.match(/^(?:\*\*)?File:(?:\*\*)?\s*`([^`\s]+)`\s*:?\s*$/i);
    pendingFilename = fileMatch ? fileMatch[1] : undefined;
    const text = rewriteLinks(rawJoined, currentMdDir);
    if (!text) return;
    const sec = ensureSection(undefined);
    if (!sec.text && !sec.list && !sec.code && !sec.table && !sec.callout && !sec.details) {
      sec.text = text;
    } else {
      currentSection = { text };
      sections.push(currentSection);
    }
  }

  function flushList() {
    if (listBuf.length === 0) return;
    const resolvedItems = listBuf.map((entry) => ({
      text: rewriteLinks(entry.text, currentMdDir),
      children: entry.children.map((child) => rewriteLinks(child, currentMdDir)),
      childrenOrdered: entry.childrenOrdered,
    }));
    const items = resolvedItems.flatMap((entry) => [entry.text, ...entry.children]);
    const hasNested = resolvedItems.some((entry) => entry.children.length > 0);
    const listItems = hasNested
      ? resolvedItems.map((entry) => ({
          text: entry.text,
          ...(entry.children.length > 0 ? { children: entry.children } : {}),
          ...(entry.children.length > 0 && entry.childrenOrdered ? { childrenOrdered: true } : {}),
        }))
      : undefined;
    const ordered = listOrdered;
    listBuf = [];
    listOrdered = false;
    pendingFilename = undefined;
    const sec = ensureSection(undefined);
    if (!sec.list && !sec.code && !sec.table && !sec.details) {
      sec.list = items;
      if (listItems) sec.listItems = listItems;
      if (ordered) sec.listOrdered = true;
    } else {
      currentSection = {
        list: items,
        ...(listItems ? { listItems } : {}),
        ...(ordered ? { listOrdered: true } : {}),
      };
      sections.push(currentSection);
    }
  }

  function consumeListContinuation(initialText) {
    let acc = initialText;
    i++;
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith(">") &&
      !lines[i].trim().startsWith("|") &&
      !/^<\/?details/i.test(lines[i].trim()) &&
      lines[i].startsWith("  ")
    ) {
      acc += " " + lines[i].trim();
      i++;
    }
    return acc.replace(/\s+/g, " ").trim();
  }

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed === "---") {
      flushParagraph();
      flushList();
      pendingFilename = undefined;
      i++;
      continue;
    }

    // HTML comments outside fenced code blocks
    if (trimmed.startsWith("<!--")) {
      flushParagraph();
      flushList();
      if (!trimmed.endsWith("-->")) {
        while (i < lines.length && !lines[i].includes("-->")) {
          i++;
        }
      }
      i++;
      continue;
    }

    // Collapsible <details> section
    if (/^<details(?:\s[^>]*)?>$/i.test(trimmed)) {
      flushParagraph();
      flushList();
      pendingFilename = undefined;
      i++;
      let summaryText = "Show Details";
      const innerLines = [];
      let foundSummary = false;
      while (i < lines.length) {
        const cur = lines[i];
        const curTrim = cur.trim();
        if (/^<\/details>$/i.test(curTrim)) {
          i++;
          break;
        }
        if (!foundSummary && /^<summary(?:\s[^>]*)?>/i.test(curTrim)) {
          const singleLine = curTrim.match(/^<summary(?:\s[^>]*)?>([\s\S]*?)<\/summary>$/i);
          if (singleLine) {
            summaryText = singleLine[1].replace(/<\/?[^>]+>/g, "").trim() || summaryText;
            foundSummary = true;
            i++;
            continue;
          }
          const buf = [curTrim.replace(/^<summary(?:\s[^>]*)?>/i, "")];
          i++;
          while (i < lines.length && !/<\/summary>/i.test(lines[i])) {
            buf.push(lines[i].trim());
            i++;
          }
          if (i < lines.length) {
            buf.push(lines[i].replace(/<\/summary>.*$/i, "").trim());
            i++;
          }
          summaryText = buf.join(" ").replace(/<\/?[^>]+>/g, "").trim() || summaryText;
          foundSummary = true;
          continue;
        }
        innerLines.push(cur);
        i++;
      }
      const detailsSections = parseLinesToSections(
        innerLines,
        headings,
        nextHeadingId,
        currentMdDir,
        state,
        false,
        slug,
      );
      const detailsPayload = {
        summary: rewriteLinks(summaryText, currentMdDir),
        sections: detailsSections,
      };
      const sec = ensureSection(undefined);
      if (!sec.details && !sec.text && !sec.list && !sec.code && !sec.table) {
        sec.details = detailsPayload;
      } else {
        currentSection = { details: detailsPayload };
        sections.push(currentSection);
      }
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
      const codeObj = classifyCodeBlock(
        slug,
        state.codeIdx++,
        lang,
        blockLines.join("\n"),
        pendingFilename,
      );
      pendingFilename = undefined;
      const sec = ensureSection(undefined);
      if (!sec.code && !sec.details) {
        sec.code = codeObj;
      } else {
        currentSection = { code: codeObj };
        sections.push(currentSection);
      }
      continue;
    }

    // Headings (##, ###, ####, #####)
    const headingMatch = trimmed.match(/^(#{2,5})\s+(.+)$/);
    if (headingMatch) {
      flushParagraph();
      flushList();
      const rawLevel = headingMatch[1].length;
      const level = rawLevel >= 4 ? 4 : rawLevel;
      const rawTitle = headingMatch[2].trim();
      const cleanTitle = rewriteLinks(rawTitle, currentMdDir).replace(/\s*\(`[^`]+`\)\s*$/, (m) => m);
      const headingFileMatch =
        rawTitle.match(/^(?:\*\*)?File:(?:\*\*)?\s*`([^`\s]+)`/i) ??
        rawTitle.match(/\(`([^`\s]+\.(?:ts|js|json))`\)/i);
      pendingFilename = headingFileMatch ? headingFileMatch[1] : undefined;
      if (allowHeadingsInToc && (level === 2 || level === 3)) {
        const id = nextHeadingId(cleanTitle);
        headings.push({ id, text: cleanTitle, level });
      }
      currentSection = level >= 3 ? { title: cleanTitle, headingLevel: level } : { title: cleanTitle };
      sections.push(currentSection);
      i++;
      continue;
    }

    // Display math line $$...$$
    if (trimmed.startsWith("$$") && trimmed.endsWith("$$")) {
      flushParagraph();
      flushList();
      pendingFilename = undefined;
      const expr = trimmed.slice(2, -2).trim();
      const sec = ensureSection(undefined);
      if (!sec.callout && !sec.details) {
        sec.callout = { type: "note", text: `Priority Order: \`${expr}\`` };
      } else {
        currentSection = { callout: { type: "note", text: `Priority Order: \`${expr}\`` } };
        sections.push(currentSection);
      }
      i++;
      continue;
    }

    // Callout / blockquote
    if (trimmed.startsWith(">")) {
      flushParagraph();
      flushList();
      pendingFilename = undefined;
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
        if (!sec.callout && !sec.text && !sec.list && !sec.code && !sec.table && !sec.details) {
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
      pendingFilename = undefined;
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
      if (!sec.table && !sec.details) {
        sec.table = { headers, rows };
      } else {
        currentSection = { table: { headers, rows } };
        sections.push(currentSection);
      }
      continue;
    }

    // List item (- / * / 1.) with nested indented sub-items preserved
    const ulMatch = trimmed.match(/^[-*]\s+(.*)$/);
    const olMatch = !ulMatch ? trimmed.match(/^\d+\.\s+(.*)$/) : null;
    if (ulMatch || olMatch) {
      flushParagraph();
      const itemIsOrdered = Boolean(olMatch);
      const indent = line.length - line.trimStart().length;
      const itemText = consumeListContinuation((ulMatch || olMatch)[1]);
      if (indent >= 2 && listBuf.length > 0) {
        const parentItem = listBuf[listBuf.length - 1];
        parentItem.children.push(itemText);
        if (itemIsOrdered) parentItem.childrenOrdered = true;
        continue;
      }
      if (listBuf.length > 0 && listOrdered !== itemIsOrdered) {
        flushList();
      }
      listOrdered = itemIsOrdered;
      listBuf.push({ text: itemText, children: [], childrenOrdered: false });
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
  return sections;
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

  const sections = parseLinesToSections(
    lines.slice(i),
    headings,
    nextHeadingId,
    currentMdDir,
    { codeIdx: 0 },
    true,
    entry.slug,
  );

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

export const SECTION_ORDER = [
  "Introduction",
  "Getting Started",
  "Core Concepts",
  "Programming Styles",
  "HTTP & Routing",
  "Validation & Security",
  "Database",
  "Observability",
  "CLI & Tooling",
  "Tutorials",
  "Operations",
  "API Reference",
];

export function syncAllDocs() {
  fs.mkdirSync(OUT_PAGES_DIR, { recursive: true });
  for (const oldFile of fs.readdirSync(OUT_PAGES_DIR)) {
    if (oldFile.endsWith(".ts")) {
      fs.unlinkSync(path.join(OUT_PAGES_DIR, oldFile));
    }
  }

  const orderedManifest = DOCS_MANIFEST
    .map((entry, idx) => ({ entry, idx }))
    .sort((a, b) => {
      const sa = SECTION_ORDER.indexOf(a.entry.section);
      const sb = SECTION_ORDER.indexOf(b.entry.section);
      const oa = sa === -1 ? 999 : sa;
      const ob = sb === -1 ? 999 : sb;
      return oa !== ob ? oa - ob : a.idx - b.idx;
    })
    .map((item) => item.entry);

  const docs = [];
  for (const entry of orderedManifest) {
    const doc = parseMarkdownToDoc(entry);
    docs.push(doc);

    const pageContent = `// AUTO-GENERATED from docs/${entry.mdFile} via scripts/sync-docs.mjs. Do not edit manually.\nimport type { DocItem } from "../types.js";\n\nconst doc: DocItem = ${JSON.stringify(doc, null, 2)};\n\nexport default doc;\n`;
    fs.writeFileSync(path.join(OUT_PAGES_DIR, `${entry.slug}.ts`), pageContent, "utf8");
  }

  // Lightweight client index (ALL_DOCS_SUMMARY + enhanced weighted search index)
  function collectSearchIndexData(doc) {
    const sectionSnippets = [];
    const symbolSet = new Set();
    const claimedHeadingIds = new Set();

    function extractBackticks(str) {
      if (!str) return;
      for (const m of str.matchAll(/`([^`\n]{2,64})`/g)) {
        symbolSet.add(m[1].toLowerCase());
      }
    }

    function walk(secs, allowHeadingMatch) {
      for (const s of secs) {
        let matchedHeadingId;
        if (allowHeadingMatch && s.title && s.headingLevel !== 4) {
          const match = doc.headings?.find(
            (h) => h.text === s.title && !claimedHeadingIds.has(h.id),
          );
          if (match) {
            claimedHeadingIds.add(match.id);
            matchedHeadingId = match.id;
          }
        }
        if (s.title) extractBackticks(s.title);
        if (s.text) extractBackticks(s.text);
        if (s.callout?.text) extractBackticks(s.callout.text);
        if (s.list) {
          for (const item of s.list) extractBackticks(item);
        }
        if (s.table?.rows) {
          for (const row of s.table.rows) {
            if (row[0]) {
              extractBackticks(row[0]);
              const cleanCell = row[0].replace(/[`*]/g, "").trim().toLowerCase();
              if (cleanCell.length >= 2 && cleanCell.length <= 48) {
                symbolSet.add(cleanCell);
              }
            }
          }
        }
        if (s.title || s.text || s.list?.length || s.callout?.text) {
          const rawPreview =
            s.text ||
            s.callout?.text ||
            (s.list ? s.list.slice(0, 2).join(" • ") : undefined);
          const cleanPreview = rawPreview
            ? rawPreview.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").slice(0, 220)
            : undefined;
          sectionSnippets.push({
            ...(matchedHeadingId ? { id: matchedHeadingId } : {}),
            title: s.title,
            text: cleanPreview,
          });
        }
        if (s.details?.sections) {
          walk(s.details.sections, false);
        }
      }
    }

    walk(doc.sections, true);
    const symbols = Array.from(symbolSet);
    return {
      slug: doc.slug,
      title: doc.title,
      section: doc.section,
      description: doc.description,
      keywords: doc.keywords,
      symbols,
      sections: sectionSnippets,
    };
  }

  const searchEntries = docs.map(collectSearchIndexData);

  const indexTs = `// AUTO-GENERATED from docs/**/*.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocNavSummary } from "./types.js";

export interface SearchResult {
  slug: string;
  anchorId?: string;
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
  symbols: string[];
  sections: { id?: string; title?: string; text?: string }[];
}

const DOCS_SEARCH_INDEX: SearchDocEntry[] = ${JSON.stringify(searchEntries, null, 2)};

export type SearchCategory = "all" | "guides" | "styles" | "tutorials" | "api" | "cli" | "troubleshooting";

function matchesSearchCategory(doc: SearchDocEntry, category: SearchCategory): boolean {
  if (category === "all") return true;
  if (category === "styles") return doc.section === "Programming Styles";
  if (category === "tutorials") return doc.section === "Tutorials";
  if (category === "api") return doc.section === "API Reference";
  if (category === "cli") return doc.section === "CLI & Tooling";
  if (category === "troubleshooting") return doc.slug === "troubleshooting";
  return (
    doc.section !== "Programming Styles" &&
    doc.section !== "Tutorials" &&
    doc.section !== "API Reference" &&
    doc.section !== "CLI & Tooling"
  );
}

export function searchDocs(query: string, category: SearchCategory = "all"): SearchResult[] {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const terms = q.split(/\\s+/).filter(Boolean);
  const scored: { result: SearchResult; score: number }[] = [];

  for (const doc of DOCS_SEARCH_INDEX) {
    if (!matchesSearchCategory(doc, category)) continue;
    const titleLow = doc.title.toLowerCase();
    const sectionLow = doc.section.toLowerCase();
    const descLow = doc.description.toLowerCase();
    const keywordsLow = doc.keywords.map((k) => k.toLowerCase());
    const symbolsLow = doc.symbols;

    const fullHaystack = [
      titleLow,
      sectionLow,
      descLow,
      ...keywordsLow,
      ...symbolsLow,
      ...doc.sections.map((s) => \`\${s.title || ""} \${s.text || ""}\`.toLowerCase()),
    ].join(" ");

    if (!terms.every((t) => fullHaystack.includes(t))) {
      continue;
    }

    let score = 0;
    let matchContext = doc.description;

    if (titleLow === q) {
      score += 120;
      matchContext = \`Title match: \${doc.title} — \${doc.description}\`;
    } else if (titleLow.includes(q)) {
      score += 90;
      matchContext = \`Title match: \${doc.title} — \${doc.description}\`;
    }

    const kwExact = keywordsLow.some((k) => k === q);
    const kwMatch = keywordsLow.some((k) => k.includes(q));
    if (kwExact || kwMatch) {
      score += kwExact ? 80 : 60;
      if (score < 90) {
        matchContext = \`Keyword match in \${doc.section} — \${doc.description}\`;
      }
    }

    const symMatch = symbolsLow.find((sym) => sym.includes(q));
    if (symMatch) {
      score += symMatch === q ? 70 : 45;
      if (score < 80) {
        matchContext = \`API / symbol match: \${symMatch} — \${doc.description}\`;
      }
    }

    if (descLow.includes(q)) {
      score += 40;
    }

    let matchedAnchorId: string | undefined;
    for (const sec of doc.sections) {
      const secTitleLow = sec.title?.toLowerCase() || "";
      const secTextLow = sec.text?.toLowerCase() || "";
      if (terms.every((t) => secTitleLow.includes(t))) {
        score += 50;
        if (!matchedAnchorId && sec.id) {
          matchedAnchorId = sec.id;
        }
        if (score < 85) {
          matchContext = \`Section: \${sec.title} — \${sec.text?.slice(0, 100) || ""}\`;
        }
        break;
      }
      if (secTextLow.includes(q)) {
        score += 25;
        if (!matchedAnchorId && sec.id) {
          matchedAnchorId = sec.id;
        }
        if (score < 70) {
          const idx = secTextLow.indexOf(q);
          const start = Math.max(0, idx - 40);
          const end = Math.min(sec.text!.length, idx + 80);
          matchContext = \`"...\${sec.text!.slice(start, end)}..."\`;
        }
        break;
      }
    }

    if (score === 0) {
      // Multi-term cross-field match
      score = 15;
    }

    scored.push({
      score,
      result: {
        slug: doc.slug,
        ...(matchedAnchorId ? { anchorId: matchedAnchorId } : {}),
        title: doc.title,
        section: doc.section,
        matchContext,
      },
    });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((item) => item.result);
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

const DOC_CACHE = new Map<string, Promise<DocItem>>();

export function preloadDocBySlug(slug: string): void {
  const loader = DOCS_LOADERS[slug];
  if (!loader || DOC_CACHE.has(slug)) return;
  DOC_CACHE.set(
    slug,
    loader().then((mod) => mod.default),
  );
}

export async function loadDocBySlug(slug: string): Promise<DocItem | null> {
  const loader = DOCS_LOADERS[slug];
  if (!loader) return null;
  let pending = DOC_CACHE.get(slug);
  if (!pending) {
    pending = loader().then((mod) => mod.default);
    DOC_CACHE.set(slug, pending);
  }
  return pending;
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

export { ALL_DOCS_SUMMARY, searchDocs, type SearchCategory, type SearchResult } from "./docs-index.js";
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
