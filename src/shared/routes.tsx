import React from "react";
import { redirect, type RouteObject } from "react-router";
import { RootLayout } from "./pages/RootLayout.js";
import { HomePage } from "./pages/HomePage.js";
import { DocsLayout } from "./pages/DocsLayout.js";
import { DocsPage } from "./pages/DocsPage.js";
import { NotFoundPage } from "./pages/NotFoundPage.js";
import { ErrorBoundary } from "./pages/ErrorBoundary.js";
import { DOCS_DATA, ALL_DOCS_SUMMARY } from "./docs-data.js";
import type { HomeLoaderData, DocsLoaderData } from "./types.js";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      {
        index: true,
        element: <HomePage />,
        loader: async (): Promise<HomeLoaderData> => {
          return {
            title: "RovixJS — High-Performance Node.js Web Framework",
            tagline: "Ultra-fast radix routing, zero-decorator constructor DI, pure ESM.",
            description:
              "A modern, uncompromised backend framework designed for speed, type safety, and production resilience.",
            installCommand: "npm create rovixjs@latest my-app",
            stats: [
              { label: "Radix Routing", value: "2.0 µs", detail: "Sub-microsecond route dispatch" },
              { label: "Median SSR", value: "6.5 ms", detail: "React 19 server rendering" },
              { label: "Decorators", value: "0", detail: "Pure constructor injection tokens" },
              { label: "ESM Standards", value: "100%", detail: "Native NodeNext web compliance" },
            ],
            features: [
              {
                id: "radix-router",
                title: "Dual Radix-Tree Router",
                tagline: "Sub-microsecond route resolution",
                description:
                  "Separate hash tables for static literal paths and radix trees for parametric & wildcard routes, eliminating router bottleneck.",
                metrics: "2.0 µs",
                icon: "zap",
              },
              {
                id: "constructor-di",
                title: "Zero-Decorator Constructor DI",
                tagline: "Compile-time type-safe tokens",
                description:
                  "Deterministic dependency graph resolution without experimental TypeScript decorators, reflect-metadata, or cold-start penalty.",
                metrics: "Zero Overhead",
                icon: "layers",
              },
              {
                id: "defense-security",
                title: "Defense-in-Depth Security",
                tagline: "Hardened by default",
                description:
                  "Cryptographic per-request CSP nonces, sliding-window rate limiters, proxy trust CIDR matching, and traversal-proof static delivery.",
                metrics: "OWASP Hardened",
                icon: "shield",
              },
              {
                id: "pure-esm",
                title: "100% ESM & NodeNext",
                tagline: "Standard Web Interoperability",
                description:
                  "Built natively for Node.js 20+ and 24+ with pure ECMAScript modules and seamless Web Fetch (Request/Response) conversions.",
                metrics: "Node 20+",
                icon: "terminal",
              },
              {
                id: "http-engine",
                title: "High-Throughput HTTP Engine",
                tagline: "Socket abort propagation",
                description:
                  "Custom lightweight request-response pipelines with connection abort signal handling to instantly free abandoned resources.",
                metrics: "RFC 9110",
                icon: "zap",
              },
              {
                id: "database-ecosystem",
                title: "Database & ORM Ecosystem",
                tagline: "Drizzle, Prisma & Mongoose",
                description:
                  "Official database registry with automated health checks, secret redaction, and first-party Drizzle ORM feature bindings.",
                metrics: "Drizzle Verified",
                icon: "database",
              },
            ],
            codeExamples: [
              {
                id: "minimal-server",
                title: "Minimal HTTP Server",
                description: "Clean, high-performance routing with @rovixjs/router and @rovixjs/node.",
                language: "typescript",
                filename: "src/server.ts",
                executable: true,
                verificationType: "execute",
                code: `import { createNodeHttpServer } from "@rovixjs/node";
import { createRouter } from "@rovixjs/router";

const router = createRouter((r) => {
  r.get("/api/health", async () => ({
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ status: "ok", framework: "RovixJS" }),
  }));

  r.get("/api/users/:id", async (ctx) => ({
    statusCode: 200,
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ userId: ctx.params.id }),
  }));
});

const server = createNodeHttpServer({
  host: "127.0.0.1",
  port: 3000,
  handler: router.handle,
});

await server.listen();
console.log("RovixJS running on http://127.0.0.1:3000");`,
              },
              {
                id: "constructor-di",
                title: "Constructor Dependency Injection",
                description: "Explicit type-safe token injection with zero decorators.",
                language: "typescript",
                filename: "src/services.ts",
                executable: true,
                verificationType: "execute",
                code: `import { createToken, defineProvider, createApplication } from "@rovixjs/core";

export interface CacheService {
  get(key: string): Promise<string | null>;
  set(key: string, val: string): Promise<void>;
}

export const TOKENS = {
  Cache: createToken<CacheService>("CACHE_SERVICE"),
};

export const CacheProvider = defineProvider({
  provide: TOKENS.Cache,
  factory: () => {
    const store = new Map<string, string>();
    return {
      async get(key) { return store.get(key) ?? null; },
      async set(key, val) { store.set(key, val); },
    };
  },
});

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  providers: [CacheProvider],
});

await app.initialize();`,
              },
              {
                id: "security-suite",
                title: "Hardened Security Suite",
                description: "Dynamic CSP noncing, rate limiting, and trusted proxy compilation.",
                language: "typescript",
                filename: "src/security.ts",
                executable: true,
                verificationType: "execute",
                code: `import { securityHeaders, rateLimit, compileProxyTrust } from "@rovixjs/security";
import { createRouter } from "@rovixjs/router";

const router = createRouter((r) => {
  // Global sliding-window rate limiter
  r.use(rateLimit({ windowMs: 60_000, maxRequests: 5_000 }));

  // Strict CSP with zero 'unsafe-inline'
  r.use(securityHeaders({
    contentSecurityPolicy: {
      directives: {
        "default-src": ["'self'"],
        "script-src": ["'self'", "'strict-dynamic'"],
        "frame-ancestors": ["'none'"],
      },
    },
    frameOptions: "DENY",
    xContentTypeOptions: "nosniff",
  }));
});`,
              },
              {
                id: "drizzle-db",
                title: "Drizzle ORM Database Feature",
                description: "First-party Drizzle bindings with health monitoring.",
                language: "typescript",
                filename: "src/database.ts",
                executable: true,
                verificationType: "fixture",
                code: `import { defineDrizzleFeature } from "@rovixjs/db-drizzle";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

export const DatabaseFeature = defineDrizzleFeature({
  db,
  name: "primary",
});`,
              },
              {
                id: "observability-tracing",
                title: "Distributed Tracing & Metrics",
                description: "Zero-dependency W3C trace context, OpenTelemetry conventions, and Prometheus /metrics.",
                language: "typescript",
                filename: "src/telemetry.ts",
                executable: true,
                verificationType: "compile",
                code: `import { observability } from "@rovixjs/observability";
import { createNodeHttpApplication } from "@rovixjs/node";

export const app = createNodeHttpApplication({
  // Enables W3C traceparent headers and Prometheus metrics
  observability: observability(),
  routes: (r) => {
    r.get("/api/users", () => ({
      statusCode: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify([{ id: 1, name: "Ada Lovelace" }]),
    }));
  },
});`,
              },
            ],
            architectureSteps: [
              {
                step: 1,
                phase: "Ingress",
                title: "Node.js Socket Handler",
                description: "Raw socket listener with signal propagation.",
                subtext: "Non-blocking event loop",
                icon: "zap",
              },
              {
                step: 2,
                phase: "Filter",
                title: "Proxy Trust & Security",
                description: "Validates socket IP against CIDR ranges, strips spoofed headers.",
                subtext: "Strict Host validation",
                icon: "shield",
              },
              {
                step: 3,
                phase: "Dispatch",
                title: "Dual Radix Router",
                description: "Direct hash lookup for static paths, radix walk for parameters.",
                subtext: "Average 2.0 µs latency",
                icon: "terminal",
              },
              {
                step: 4,
                phase: "Resolve",
                title: "DI Container",
                description: "Resolves requested service tokens with cycle protection.",
                subtext: "Zero decorator overhead",
                icon: "layers",
              },
            ],
            timestamp: new Date().toISOString(),
          };
        },
      },
      {
        path: "docs",
        element: <DocsLayout />,
        errorElement: <ErrorBoundary />,
        children: [
          {
            index: true,
            loader: async () => {
              return redirect("/docs/overview", 302);
            },
          },
          {
            path: ":topic",
            element: <DocsPage />,
            loader: async ({ params }): Promise<DocsLoaderData> => {
              const topic = params.topic || "overview";

              // Special test paths
              if (topic === "crash") {
                throw new TypeError("Simulated server loader crash");
              }

              const doc = DOCS_DATA.find((d) => d.slug === topic);
              if (!doc) {
                throw new Response(`Documentation topic "${topic}" was not found.`, {
                  status: 404,
                  statusText: "Not Found",
                });
              }

              // Compute prev and next doc
              const currentIndex = DOCS_DATA.findIndex((d) => d.slug === topic);
              const prevDoc = currentIndex > 0 ? DOCS_DATA[currentIndex - 1] : null;
              const nextDoc = currentIndex < DOCS_DATA.length - 1 ? DOCS_DATA[currentIndex + 1] : null;

              return {
                currentDoc: doc,
                allDocs: ALL_DOCS_SUMMARY,
                prevDoc: prevDoc ? { slug: prevDoc.slug, title: prevDoc.title } : null,
                nextDoc: nextDoc ? { slug: nextDoc.slug, title: nextDoc.title } : null,
              };
            },
          },
        ],
      },
      {
        path: "redirect-test",
        loader: async () => {
          return redirect("/redirect-target", 302);
        },
      },
      {
        path: "redirect-target",
        element: (
          <div className="py-24 text-center max-w-lg mx-auto space-y-4">
            <div className="text-3xl font-bold text-emerald-400">Redirect Succeeded!</div>
            <p className="text-slate-400">The 302 HTTP redirect was followed successfully.</p>
          </div>
        ),
      },
      {
        path: "*",
        element: <NotFoundPage />,
        loader: async () => {
          throw new Response("Page not found", { status: 404, statusText: "Not Found" });
        },
      },
    ],
  },
];
