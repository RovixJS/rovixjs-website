import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { CodeBlock } from "./CodeBlock.js";
import { ArrowRightIcon, BookOpenIcon, CheckIcon, LayersIcon, TerminalIcon } from "./Icons.js";

/* ==========================================================================
   1. Documentation Landing Hub (/docs/overview)
   ========================================================================== */

interface LearningPathCard {
  readonly title: string;
  readonly audience: string;
  readonly description: string;
  readonly href: string;
  readonly actionLabel: string;
}

const LEARNING_PATHS: readonly LearningPathCard[] = [
  {
    title: "Beginner Start",
    audience: "0 → First API in 15 min",
    description:
      "Install Node/TypeScript, scaffold your first starter with create-rovixjs, understand all 15 files, and write clean route tests.",
    href: "/docs/installation",
    actionLabel: "Start Installing",
  },
  {
    title: "Functional Track (A)",
    audience: "Factories, closures & guards",
    description:
      "Build pure, zero-class features, route groups, functional repositories, and full CRUD endpoints with minimal ceremony.",
    href: "/docs/functional-development",
    actionLabel: "Explore Functional",
  },
  {
    title: "Class-Based Track (B)",
    audience: "Controllers & static inject",
    description:
      "Use classes, services, repositories, defineController, and static readonly inject arrays—no experimental decorators required.",
    href: "/docs/class-based-development",
    actionLabel: "Explore Class-Based",
  },
  {
    title: "Production & API Reference",
    audience: "14 packages · 677 exports",
    description:
      "Dive into internals, PostgreSQL/Prisma/Mongoose adapters, security headers, Prometheus telemetry, and full AST type docs.",
    href: "/docs/api-reference",
    actionLabel: "Browse API Docs",
  },
];

export function DocsLandingHub() {
  const openSearchDialog = () => {
    const searchInput = document.querySelector<HTMLInputElement>(
      'input[placeholder*="Search documentation"]',
    );
    searchInput?.focus();
    searchInput?.select();
  };

  return (
    <section
      aria-label="RovixJS Documentation Hub"
      className="mb-10 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-mono text-sm uppercase tracking-wider text-[var(--accent-primary)]">
            Workspace Pre-Release · @rovixjs-internal/* 0.0.0
          </p>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Learn RovixJS Step by Step
          </h2>
          <p className="mt-1 text-base text-[var(--text-secondary)]">
            Choose a guided learning path, scaffold a project, or jump directly to verified API signatures.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openSearchDialog}
            className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-base font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] dark:bg-[#262A33]"
          >
            <TerminalIcon className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>Search Docs (Ctrl+K)</span>
          </button>
          <Link
            to="/docs/tutorial-hub"
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-base font-medium text-white hover:bg-[var(--accent-hover)]"
          >
            <BookOpenIcon className="h-4 w-4" />
            <span>Tutorial Hub</span>
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {LEARNING_PATHS.map((card) => (
          <Link
            key={card.href}
            to={card.href}
            className="group flex flex-col justify-between rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] p-5 transition-colors hover:border-[var(--accent-primary)] dark:bg-[#1A1D24]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)]">
                  {card.title}
                </span>
                <span className="font-mono text-sm text-[var(--text-muted)]">{card.audience}</span>
              </div>
              <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
                {card.description}
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-base font-medium text-[var(--accent-primary)]">
              <span>{card.actionLabel}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ==========================================================================
   2. Functional vs Class-Based Interactive Explorer
   ========================================================================== */

interface StyleTopic {
  readonly id: string;
  readonly label: string;
  readonly functionalSummary: string;
  readonly functionalCode: string;
  readonly classSummary: string;
  readonly classCode: string;
  readonly keyDifference: string;
}

const STYLE_TOPICS: readonly StyleTopic[] = [
  {
    id: "di",
    label: "Feature & DI",
    functionalSummary: "Factory function + token tuple passed to defineProvider({ factory, inject }).",
    functionalCode: `export const USERS_SERVICE = createToken<UsersService>("UsersService");

export const usersFeature = defineFeature({
  name: "users",
  providers: [
    defineProvider<unknown>({
      provide: USERS_SERVICE,
      inject: [USER_REPO],
      factory: (repo) => createUsersService(repo as UserRepository),
    }) as ProviderDefinition,
  ],
  exports: [USERS_SERVICE],
});`,
    classSummary: "Concrete or tokenized class declaring dependencies via static readonly inject.",
    classCode: `export class UsersService {
  static readonly inject = [USER_REPO] as const;
  readonly #repo: IUserRepository;
  constructor(repo: IUserRepository) {
    this.#repo = repo;
  }
}

export const usersFeature = defineFeature({
  name: "users",
  providers: [UsersService],
  exports: [UsersService],
});`,
    keyDifference: "Both register singletons resolved identically during app.initialize(). No decorators used.",
  },
  {
    id: "routing",
    label: "Routes & Controllers",
    functionalSummary: "Functional route groups via app.group(...) invoking closures on RouteContext.",
    functionalCode: `app.group("/api/users", (routes) => {
  routes.get("/", (ctx) => ctx.json({ data: store.list() }));
  routes.post("/", async (ctx) => {
    const body = await ctx.readJson<CreateUserDto>();
    return ctx.json({ data: store.create(body) }, 201);
  });
});`,
    classSummary: "Dedicated controller class bound declaratively via defineController + app.controller.",
    classCode: `export const usersCtrl = defineController({
  controller: UsersController as unknown as ClassConstructor,
  prefix: "/api/users",
  routes: {
    "GET /": "list",
    "POST /": "create",
  },
});

app.controller(usersCtrl);`,
    keyDifference: "Note: DI controllers mount at app.controller(...) or feature.routes, not inside app.group().",
  },
  {
    id: "validation",
    label: "Validation & Testing",
    functionalSummary: "Pure validator function passed to validateRequest() + zero-container unit call.",
    functionalCode: `export function parseUser(raw: unknown): CreateUserDto {
  // validates and returns DTO or throws ValidationError
  return { email: "ada@rovixjs.dev", name: "Ada" };
}

const svc = createUsersService(stubRepo);
const created = await svc.createUser(parseUser(input));`,
    classSummary: "Reusable ValidationSchema class + new UsersService(stubRepo) or DI overrides.",
    classCode: `export class CreateUserValidator implements ValidationSchema<unknown, CreateUserDto> {
  validate(raw: unknown) {
    return { success: true as const, data: { email: "ada@rovixjs.dev", name: "Ada" } };
  }
}

const svc = new UsersService(stubRepo);`,
    keyDifference: "Identical runtime ValidationError (400) → RFC 7807 Problem Details serialization.",
  },
];

export function StyleComparisonExplorer({ defaultTab = "functional" }: { readonly defaultTab?: "functional" | "class" }) {
  const [topicId, setTopicId] = useState<string>("di");
  const [viewMode, setViewMode] = useState<"side-by-side" | "functional" | "class">(
    defaultTab === "class" ? "class" : "side-by-side",
  );
  const topic = STYLE_TOPICS.find((t) => t.id === topicId) ?? STYLE_TOPICS[0]!;

  return (
    <section
      aria-label="Interactive Programming Styles Explorer"
      className="my-8 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <div className="flex flex-col gap-3 border-b border-[var(--border-default)] pb-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-[var(--text-primary)]">
            Interactive Functional vs. Class Comparison
          </h3>
          <p className="text-base text-[var(--text-secondary)]">{topic.keyDifference}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["side-by-side", "functional", "class"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={`rounded-md px-3 py-1.5 text-base font-medium transition-colors ${
                viewMode === mode
                  ? "bg-[var(--accent-primary)] text-white"
                  : "border border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-secondary)] dark:bg-[#262A33]"
              }`}
            >
              {mode === "side-by-side" ? "Compare Both" : mode === "functional" ? "Functional (A)" : "Class-Based (B)"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {STYLE_TOPICS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTopicId(item.id)}
            className={`rounded-md px-3 py-1.5 text-base font-medium transition-colors ${
              topic.id === item.id
                ? "border border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                : "border border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-secondary)] dark:bg-[#262A33]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className={`mt-5 grid gap-5 ${viewMode === "side-by-side" ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
        {(viewMode === "side-by-side" || viewMode === "functional") && (
          <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] p-4 dark:bg-[#1A1D24]">
            <p className="font-semibold text-[var(--text-primary)]">Track A · Functional Style</p>
            <p className="mt-1 mb-3 text-base text-[var(--text-secondary)]">{topic.functionalSummary}</p>
            <CodeBlock code={topic.functionalCode} language="ts" filename="functional.ts" />
          </div>
        )}
        {(viewMode === "side-by-side" || viewMode === "class") && (
          <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] p-4 dark:bg-[#1A1D24]">
            <p className="font-semibold text-[var(--text-primary)]">Track B · Class-Based Style</p>
            <p className="mt-1 mb-3 text-base text-[var(--text-secondary)]">{topic.classSummary}</p>
            <CodeBlock code={topic.classCode} language="ts" filename="class-based.ts" />
          </div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
   3. Request Lifecycle & Middleware Pipeline Stepper
   ========================================================================== */

interface LifecycleStep {
  readonly number: string;
  readonly name: string;
  readonly pkg: string;
  readonly summary: string;
  readonly detail: string;
}

const REQUEST_STEPS: readonly LifecycleStep[] = [
  {
    number: "01",
    name: "Socket & Frozen HttpRequest",
    pkg: "@rovixjs-internal/node",
    summary: "Converts IncomingMessage into an immutable NodeHttpRequest with AbortController signal.",
    detail:
      "Premature client disconnects abort request.signal immediately so downstream streams and database calls can cancel cleanly.",
  },
  {
    number: "02",
    name: "Observability & Body Limits",
    pkg: "@rovixjs-internal/observability · http",
    summary: "Extracts W3C traceparent headers, starts root SERVER span, and wires body limits.",
    detail:
      "Note: Passing custom options.handler skips automatic observability/bodyParser wiring unless attached manually on createRouter().",
  },
  {
    number: "03",
    name: "Global Security Middleware",
    pkg: "@rovixjs-internal/security",
    summary: "Applies securityHeaders, CORS origin validation, rateLimit buckets, and CSRF cookie checks.",
    detail:
      "Throws ForbiddenError / TooManyRequestsError before expensive business work runs, preserving CORS/security headers on error unwind.",
  },
  {
    number: "04",
    name: "Radix Trie Matching",
    pkg: "@rovixjs-internal/router",
    summary: "Matches exact static table O(1) → :param → /*wildcard, or dispatches 405 / 404.",
    detail:
      "Compiled once at app.initialize() time. Automatically handles HEAD via GET when autoHead is enabled.",
  },
  {
    number: "05",
    name: "Feature / Route Middleware & Context",
    pkg: "@rovixjs-internal/router · validation",
    summary: "Runs route middleware (createValidationMiddleware) and injects DefaultHandlerContext.",
    detail:
      "Caveat: Object-form feature.routes with feature.context wraps context using Object.create(base); read payloads with readJsonBody(ctx.request).",
  },
  {
    number: "06",
    name: "Handler Response or RFC 7807 Boundary",
    pkg: "@rovixjs-internal/http",
    summary: "Returns immutable HttpResponse or catches HttpError/unknown throw → problem+json.",
    detail:
      "Correlation ID attached cleanly; 5xx internal error messages and stack traces are redacted automatically when environment === 'production'.",
  },
];

export function RequestLifecycleStepper() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = REQUEST_STEPS[activeIdx] ?? REQUEST_STEPS[0]!;

  return (
    <section
      aria-label="Request Execution Lifecycle Visualizer"
      className="my-8 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <div className="flex items-center gap-2">
        <LayersIcon className="h-5 w-5 text-[var(--accent-primary)]" />
        <h3 className="text-xl font-bold text-[var(--text-primary)]">
          Interactive HTTP Request Execution Pipeline
        </h3>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {REQUEST_STEPS.map((step, idx) => (
          <button
            key={step.number}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`flex flex-col rounded-lg border p-3 text-left transition-colors ${
              idx === activeIdx
                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                : "border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] dark:bg-[#1A1D24]"
            }`}
          >
            <span className="font-mono text-sm font-semibold text-[var(--accent-primary)]">
              {step.number}
            </span>
            <span className="mt-1 text-base font-medium leading-snug">{step.name}</span>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] p-5 dark:bg-[#1A1D24]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-lg font-bold text-[var(--text-primary)]">
            Stage {current.number}: {current.name}
          </p>
          <span className="font-mono text-sm text-[var(--accent-primary)]">{current.pkg}</span>
        </div>
        <p className="mt-2 text-base font-medium text-[var(--text-primary)]">{current.summary}</p>
        <p className="mt-1 text-base text-[var(--text-secondary)]">{current.detail}</p>
      </div>
    </section>
  );
}

/* ==========================================================================
   4. DI & Feature Encapsulation Graph Explorer
   ========================================================================== */

interface DiNode {
  readonly id: string;
  readonly label: string;
  readonly visibility: string;
  readonly exportsText: string;
  readonly explanation: string;
}

const DI_NODES: readonly DiNode[] = [
  {
    id: "db",
    label: "databaseFeature",
    visibility: "global: true",
    exportsText: "DATABASE_TOKEN, DATABASE_CONNECTION_TOKEN",
    explanation:
      "Global infrastructure feature. Every peer feature can resolve its exported database client and health connection tokens without adding it to dependencies.",
  },
  {
    id: "catalog",
    label: "catalogFeature",
    visibility: "encapsulated (exports explicit)",
    exportsText: "CATALOG_PORT_TOKEN (exported); CatalogRepo (private)",
    explanation:
      "Exports only CATALOG_PORT_TOKEN. Internal repository helpers remain hidden; attempting to inject CatalogRepo directly from another feature throws FeatureVisibilityError.",
  },
  {
    id: "orders",
    label: "ordersFeature",
    visibility: "dependencies: [catalogFeature]",
    exportsText: "ORDERS_SERVICE_TOKEN (exported)",
    explanation:
      "Explicitly imports catalogFeature to inject CATALOG_PORT_TOKEN cleanly. Startup detects cycles (FeatureCycleError) and scope violations (ProviderScopeError) eagerly.",
  },
];

export function DependencyGraphVisualizer() {
  const [selectedId, setSelectedId] = useState("catalog");
  const node = DI_NODES.find((n) => n.id === selectedId) ?? DI_NODES[1]!;

  return (
    <section
      aria-label="Dependency Injection Visibility Explorer"
      className="my-8 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <h3 className="text-xl font-bold text-[var(--text-primary)]">
        Feature Encapsulation & DI Visibility Graph
      </h3>
      <p className="mt-1 text-base text-[var(--text-secondary)]">
        Select a feature node to inspect exported tokens, private encapsulation boundaries, and startup checks.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {DI_NODES.map((n) => (
          <button
            key={n.id}
            type="button"
            onClick={() => setSelectedId(n.id)}
            className={`rounded-lg border p-4 text-left transition-colors ${
              selectedId === n.id
                ? "border-[var(--accent-primary)] bg-[var(--accent-soft)]"
                : "border-[var(--border-default)] bg-[var(--bg-primary)] dark:bg-[#1A1D24]"
            }`}
          >
            <div className="font-mono text-base font-semibold text-[var(--text-primary)]">
              {n.label}
            </div>
            <div className="mt-1 text-base text-[var(--text-secondary)]">{n.visibility}</div>
          </button>
        ))}
      </div>
      <div className="mt-4 rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] p-4 dark:bg-[#1A1D24]">
        <p className="font-mono text-base text-[var(--accent-primary)]">Tokens: {node.exportsText}</p>
        <p className="mt-2 text-base text-[var(--text-secondary)]">{node.explanation}</p>
      </div>
    </section>
  );
}

/* ==========================================================================
   5. Interactive CLI Command Builder (create-rovixjs & rovix)
   ========================================================================== */

export function CliCommandExplorer() {
  const [tool, setTool] = useState<"create" | "generate" | "doctor">("create");
  const [starter, setStarter] = useState<"minimal" | "database">("minimal");
  const [db, setDb] = useState<"drizzle" | "prisma" | "mongoose">("drizzle");
  const [dialect, setDialect] = useState<"postgresql" | "mysql" | "sqlite">("postgresql");
  const [pm, setPm] = useState<"pnpm" | "npm" | "yarn">("pnpm");
  const [genType, setGenType] = useState<string>("service");
  const [genStyle, setGenStyle] = useState<"functional" | "class">("functional");
  const [dryRun, setDryRun] = useState<boolean>(true);

  let builtCmd = "";
  let outputNote = "";

  if (tool === "create") {
    const base =
      pm === "npm"
        ? "npm create rovixjs@latest my-api --"
        : `${pm} create rovixjs my-api`;
    const dbFlags =
      starter === "database"
        ? ` --database ${db}${db !== "mongoose" ? ` --dialect ${dialect}` : ""}`
        : "";
    builtCmd = `${base} --starter ${starter}${dbFlags} --package-manager ${pm} --yes${dryRun ? " --dry-run" : ""}`;
    outputNote =
      starter === "minimal"
        ? "Generates 15 starter files: src/config.ts, src/app.ts, src/server.ts, health & greeting features, Vitest setup."
        : `Generates database starter with ${db}${db !== "mongoose" ? ` (${dialect})` : ""}, schema/models, users feature & E2E tests.`;
  } else if (tool === "generate") {
    builtCmd = `npx rovix generate ${genType} orders --style ${genStyle}${dryRun ? " --dry-run" : ""}`;
    outputNote =
      genType === "middleware" || genType === "guard" || genType === "validator"
        ? `Emits src/${genType}s/orders.${genType}.ts (${genStyle} template, erasableSyntaxOnly safe).`
        : `Emits src/features/orders/orders.${genType}.ts (${genStyle} template).`;
  } else {
    builtCmd = "npx rovix doctor --json";
    outputNote =
      "Inspects project root, dependency scope alignment, TypeScript strict/NodeNext rules, .env.example, and Node.js version cleanly without side effects.";
  }

  return (
    <section
      aria-label="Interactive CLI Command Explorer"
      className="my-8 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <h3 className="text-xl font-bold text-[var(--text-primary)]">
        Interactive CLI Command & Flag Explorer
      </h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {(
          [
            ["create", "create-rovixjs"],
            ["generate", "rovix generate"],
            ["doctor", "rovix doctor"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTool(id)}
            className={`rounded-md px-3 py-1.5 text-base font-medium ${
              tool === id
                ? "bg-[var(--accent-primary)] text-white"
                : "border border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-secondary)] dark:bg-[#262A33]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tool === "create" && (
        <div className="mt-4 flex flex-wrap gap-3">
          <label className="flex items-center gap-2 text-base text-[var(--text-primary)]">
            <span>Starter:</span>
            <select
              value={starter}
              onChange={(e) => setStarter(e.target.value as "minimal" | "database")}
              className="rounded border border-[var(--border-default)] bg-[var(--bg-primary)] px-2 py-1 text-base dark:bg-[#1A1D24]"
            >
              <option value="minimal">minimal</option>
              <option value="database">database</option>
            </select>
          </label>
          {starter === "database" && (
            <>
              <label className="flex items-center gap-2 text-base text-[var(--text-primary)]">
                <span>ORM/ODM:</span>
                <select
                  value={db}
                  onChange={(e) => setDb(e.target.value as "drizzle" | "prisma" | "mongoose")}
                  className="rounded border border-[var(--border-default)] bg-[var(--bg-primary)] px-2 py-1 text-base dark:bg-[#1A1D24]"
                >
                  <option value="drizzle">drizzle</option>
                  <option value="prisma">prisma</option>
                  <option value="mongoose">mongoose</option>
                </select>
              </label>
              {db !== "mongoose" && (
                <label className="flex items-center gap-2 text-base text-[var(--text-primary)]">
                  <span>Dialect:</span>
                  <select
                    value={dialect}
                    onChange={(e) => setDialect(e.target.value as "postgresql" | "mysql" | "sqlite")}
                    className="rounded border border-[var(--border-default)] bg-[var(--bg-primary)] px-2 py-1 text-base dark:bg-[#1A1D24]"
                  >
                    <option value="postgresql">postgresql</option>
                    <option value="mysql">mysql</option>
                    <option value="sqlite">sqlite</option>
                  </select>
                </label>
              )}
            </>
          )}
          <label className="flex items-center gap-2 text-base text-[var(--text-primary)]">
            <span>PM:</span>
            <select
              value={pm}
              onChange={(e) => setPm(e.target.value as "pnpm" | "npm" | "yarn")}
              className="rounded border border-[var(--border-default)] bg-[var(--bg-primary)] px-2 py-1 text-base dark:bg-[#1A1D24]"
            >
              <option value="pnpm">pnpm</option>
              <option value="npm">npm</option>
              <option value="yarn">yarn</option>
            </select>
          </label>
        </div>
      )}

      {tool === "generate" && (
        <div className="mt-4 flex flex-wrap gap-3">
          <label className="flex items-center gap-2 text-base text-[var(--text-primary)]">
            <span>Type:</span>
            <select
              value={genType}
              onChange={(e) => setGenType(e.target.value)}
              className="rounded border border-[var(--border-default)] bg-[var(--bg-primary)] px-2 py-1 text-base dark:bg-[#1A1D24]"
            >
              {["feature", "controller", "route", "service", "repository", "middleware", "guard", "validator"].map(
                (t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ),
              )}
            </select>
          </label>
          <label className="flex items-center gap-2 text-base text-[var(--text-primary)]">
            <span>Style:</span>
            <select
              value={genStyle}
              onChange={(e) => setGenStyle(e.target.value as "functional" | "class")}
              className="rounded border border-[var(--border-default)] bg-[var(--bg-primary)] px-2 py-1 text-base dark:bg-[#1A1D24]"
            >
              <option value="functional">functional</option>
              <option value="class">class</option>
            </select>
          </label>
        </div>
      )}

      {tool !== "doctor" && (
        <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-base text-[var(--text-secondary)]">
          <input
            type="checkbox"
            checked={dryRun}
            onChange={(e) => setDryRun(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-primary)]"
          />
          <span>Include --dry-run (safe preview without writing files)</span>
        </label>
      )}

      <div className="mt-4">
        <CodeBlock code={builtCmd} language="bash" />
        <p className="mt-2 text-base text-[var(--text-secondary)]">{outputNote}</p>
      </div>
    </section>
  );
}

/* ==========================================================================
   6. Interactive Project Structure Explorer
   ========================================================================== */

interface FileEntry {
  readonly path: string;
  readonly role: string;
}

const MINIMAL_FILES: readonly FileEntry[] = [
  { path: "src/config.ts", role: "Reads process.env and builds validated immutable config snapshot." },
  { path: "src/app.ts", role: "Pure app builder calling createNodeHttpApplication without binding TCP sockets." },
  { path: "src/server.ts", role: "CLI/process entry point binding port via app.listen() and trapping SIGINT/SIGTERM." },
  { path: "src/features/health/health.feature.ts", role: "Exposes /health/live and /health/ready diagnostic routes." },
  { path: "src/features/greeting/greeting.feature.ts", role: "Sample /api/greeting endpoint illustrating DI wiring." },
  { path: "tests/app.test.ts", role: "End-to-end Vitest integration test hitting ephemeral port 0." },
];

export function ProjectStructureExplorer() {
  const [selected, setSelected] = useState<FileEntry>(MINIMAL_FILES[1]!);

  return (
    <section
      aria-label="Interactive Starter Project Structure Explorer"
      className="my-8 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <h3 className="text-xl font-bold text-[var(--text-primary)]">
        Inspect Starter Files (<code className="font-mono text-[var(--accent-primary)]">create-rovixjs --starter minimal</code>)
      </h3>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          {MINIMAL_FILES.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => setSelected(item)}
              className={`rounded-md border px-3 py-2 text-left font-mono text-base transition-colors ${
                selected.path === item.path
                  ? "border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]"
                  : "border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-primary)] dark:bg-[#1A1D24]"
              }`}
            >
              {item.path}
            </button>
          ))}
        </div>
        <div className="flex flex-col justify-center rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] p-5 dark:bg-[#1A1D24]">
          <p className="font-mono text-base font-bold text-[var(--accent-primary)]">{selected.path}</p>
          <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">{selected.role}</p>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   7. Live RFC 7807 Problem Details Explorer
   ========================================================================== */

export function Rfc7807ErrorExplorer() {
  const [env, setEnv] = useState<"development" | "production">("production");
  const [kind, setKind] = useState<"validation" | "not_found" | "internal">("validation");

  const payload =
    kind === "validation"
      ? {
          type: "https://rovixjs.dev/errors/400",
          title: "Bad Request",
          status: 400,
          code: "ROVIX_VALIDATION_ERROR",
          detail: "Validation failed at 'body.email': Valid email is required.",
          invalidParams: [{ path: ["body", "email"], message: "Valid email is required." }],
          correlationId: "cid-8f12c9a0",
          instance: "/api/users",
        }
      : kind === "not_found"
        ? {
            type: "https://rovixjs.dev/errors/404",
            title: "Not Found",
            status: 404,
            code: "ROVIX_HTTP_NOT_FOUND",
            detail: "User 'usr_99' not found.",
            correlationId: "cid-4a99d312",
            instance: "/api/users/usr_99",
          }
        : env === "production"
          ? {
              type: "https://rovixjs.dev/errors/500",
              title: "Internal Server Error",
              status: 500,
              code: "ROVIX_HTTP_INTERNAL_SERVER_ERROR",
              detail: "An unexpected error occurred.",
              correlationId: "cid-2b71e104",
              instance: "/api/checkout",
            }
          : {
              type: "https://rovixjs.dev/errors/500",
              title: "Internal Server Error",
              status: 500,
              code: "ROVIX_HTTP_INTERNAL_SERVER_ERROR",
              detail: "ECONNREFUSED 127.0.0.1:5432",
              diagnostics: { name: "Error", cause: "connect ECONNREFUSED" },
              stack: "Error: ECONNREFUSED ...\n  at ...",
              correlationId: "cid-2b71e104",
              instance: "/api/checkout",
            };

  return (
    <section
      aria-label="Interactive RFC 7807 Response Explorer"
      className="my-8 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-bold text-[var(--text-primary)]">
          RFC 7807 <code className="font-mono text-[var(--accent-primary)]">application/problem+json</code> Explorer
        </h3>
        <div className="flex flex-wrap gap-2">
          {(["validation", "not_found", "internal"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKind(k)}
              className={`rounded-md px-3 py-1.5 text-base font-medium ${
                kind === k
                  ? "bg-[var(--accent-primary)] text-white"
                  : "border border-[var(--border-default)] bg-[var(--bg-primary)] text-[var(--text-secondary)] dark:bg-[#262A33]"
              }`}
            >
              {k === "validation" ? "400 Validation" : k === "not_found" ? "404 Not Found" : "500 Internal"}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setEnv(env === "production" ? "development" : "production")}
            className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-3 py-1.5 text-base font-medium text-[var(--text-primary)] dark:bg-[#262A33]"
          >
            env: {env}
          </button>
        </div>
      </div>
      <div className="mt-4">
        <CodeBlock
          code={JSON.stringify(payload, null, 2)}
          language="json"
          filename="response.problem+json"
        />
      </div>
    </section>
  );
}

/* ==========================================================================
   8. LocalStorage-Backed Tutorial Progress Tracker (SSR/Hydration Safe)
   ========================================================================== */

const TUTORIAL_ITEMS = [
  { slug: "beginner-projects", title: "Level 1: Hello World & Tasks REST API" },
  { slug: "functional-development", title: "Level 1B: Functional Users API" },
  { slug: "class-based-development", title: "Level 1C: Class-Based Users API" },
  { slug: "crud-tutorial", title: "Level 2: Complete Users CRUD Architecture" },
  { slug: "ecommerce-api-tutorial", title: "Level 2B: Multi-Feature E-Commerce Orders API" },
  { slug: "production-api-tutorial", title: "Level 3: Production Security, Logs & Metrics API" },
];

const STORAGE_KEY = "rovixjs.tutorial.progress.v1";

export function TutorialProgressTracker() {
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCompleted(parsed.filter((v): v is string => typeof v === "string"));
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
  }, []);

  const toggleItem = (slug: string) => {
    setCompleted((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore quota errors
      }
      return next;
    });
  };

  return (
    <section
      aria-label="Curriculum Progress Tracker"
      className="my-8 rounded-xl border border-[var(--border-default)] bg-[var(--bg-secondary)] p-6 dark:bg-[#20232B]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-xl font-bold text-[var(--text-primary)]">
          Track Your Learning Progress
        </h3>
        <span className="font-mono text-base font-semibold text-[var(--accent-primary)]">
          {completed.length} / {TUTORIAL_ITEMS.length} Completed
        </span>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2">
        {TUTORIAL_ITEMS.map((item) => {
          const isDone = completed.includes(item.slug);
          return (
            <div
              key={item.slug}
              className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-primary)] px-4 py-3 dark:bg-[#1A1D24]"
            >
              <button
                type="button"
                onClick={() => toggleItem(item.slug)}
                aria-pressed={isDone}
                className="flex items-center gap-3 text-left text-base font-medium text-[var(--text-primary)]"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                    isDone
                      ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                      : "border-[var(--border-strong)]"
                  }`}
                >
                  {isDone && <CheckIcon className="h-3.5 w-3.5" />}
                </span>
                <span className={isDone ? "font-semibold text-[var(--text-primary)]" : ""}>
                  {item.title}
                </span>
              </button>
              <div className="flex shrink-0 items-center gap-2">
                {isDone && (
                  <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                    Done
                  </span>
                )}
                <Link
                  to={`/docs/${item.slug}`}
                  className="shrink-0 text-base text-[var(--accent-primary)] hover:underline"
                >
                  Open
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ==========================================================================
   Slug-Based Interactive Companion Switcher for DocsPage
   ========================================================================== */

export function DocInteractiveCompanion({ slug }: { readonly slug: string }) {
  switch (slug) {
    case "overview":
      return <DocsLandingHub />;
    case "architecture-internals":
    case "http-and-routing":
      return <RequestLifecycleStepper />;
    case "core-concepts":
    case "application-lifecycle":
      return <DependencyGraphVisualizer />;
    case "functional-development":
      return <StyleComparisonExplorer defaultTab="functional" />;
    case "class-based-development":
    case "choosing-styles":
      return <StyleComparisonExplorer defaultTab="class" />;
    case "installation":
    case "cli":
    case "cli-generators":
    case "cli-doctor":
      return <CliCommandExplorer />;
    case "project-structure":
      return <ProjectStructureExplorer />;
    case "http-and-error-handling":
    case "validation":
    case "troubleshooting":
      return <Rfc7807ErrorExplorer />;
    case "tutorial-hub":
    case "beginner-projects":
    case "crud-tutorial":
    case "ecommerce-api-tutorial":
    case "production-api-tutorial":
      return <TutorialProgressTracker />;
    default:
      return null;
  }
}
