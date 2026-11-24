# RovixJS Documentation Overview

**Framework:** RovixJS  
**Version:** `0.0.0` Monorepo Baseline (Pre-release)  
**Audience:** All backend developers, software architects, and engineering leads  
**Prerequisites:** Familiarity with modern JavaScript/TypeScript and HTTP backend fundamentals.  

---

## 1. Overview — What is RovixJS?

**RovixJS** is an independent, performance-obsessed backend web framework built natively for modern Node.js (versions 20+ and 24+). It provides a deterministic, type-safe architecture for building scalable HTTP APIs and microservices without the runtime reflection penalties, cold-start latency, or experimental configuration hurdles common in legacy Node.js frameworks.

RovixJS combines the architectural discipline of enterprise frameworks with the execution speed of lightweight HTTP libraries:

```text
┌──────────────────────────────────────────────────────────────────────────────────┐
│                            ROVIXJS ARCHITECTURE                                  │
├─────────────────────┬────────────────────────────┬───────────────────────────────┤
│ Zero-Decorator DI   │ Dual Radix-Tree Router     │ Transport-Neutral Pipeline    │
│ • Branded tokens    │ • Sub-5 µs static lookup   │ • Pure ESM & NodeNext         │
│ • Constructor specs │ • Hash table for literals  │ • AbortSignal cancellation    │
│ • No reflect-meta   │ • Radix tree for params    │ • Stream single-consumption   │
└─────────────────────┴────────────────────────────┴───────────────────────────────┘
```

---

## 2. Why It Exists — What Problem Does It Solve?

For years, Node.js backend developers have had to choose between two extremes:

1. **Bare-bones HTTP libraries (Express, Fastify)**: Exceptional raw speed, but zero native architectural structure. Projects quickly devolve into unstructured codebases without standardized dependency injection, configuration lifecycle, or modular boundaries.
2. **Heavyweight enterprise frameworks (NestJS)**: Excellent architectural patterns, but fundamentally coupled to legacy TypeScript experimental decorators (`experimentalDecorators`, `emitDecoratorMetadata`) and runtime reflection (`reflect-metadata`). This architecture creates slow cold-start times, high memory overhead, difficult debugging when reflection breaks, and divergence from official TC39 ECMAScript standards.

RovixJS solves this dilemma through **Zero-Decorator Constructor Dependency Injection**:
- **Zero Reflection Overhead**: Services declare dependencies via static metadata (`static readonly inject = [...] as const`) and branded compile-time tokens (`createToken<T>()`).
- **Standard ECMAScript Compliance**: Strict NodeNext module resolution, pure ESM, and full compatibility with modern TC39 standards.
- **Empirical Routing Speed**: Routing dispatches with sub-5 µs static lookup (min: 2.9 µs, median: 4.8 µs) via a dual-engine architecture that separates literal string lookups from parameterized radix-tree traversals.

---

## 3. How It Works — The Core Architectural Pillars

```mermaid
flowchart TD
    ClientReq(["Incoming HTTP Request"]) --> Ingress["Node.js Socket Listener"]
    Ingress --> ProxyTrust["Proxy Trust & CIDR Matching"]
    ProxyTrust --> SecHeaders["Security Preset & CSP Nonces"]
    SecHeaders --> Router{"Dual Radix Dispatcher"}
    Router -->|"Literal Match O(1)"| StaticH["Static Route Handler"]
    Router -->|"Parametric Radix Walk"| DynamicH["Parametric Route Handler"]
    DynamicH --> Middleware["Scoped Middleware Pipeline"]
    Middleware --> Validation["Standard Schema v1 Validation"]
    Validation --> Controller["Controller Action"]
    Controller --> Container["DI Container Resolution"]
    Container --> Service["Constructor-Injected Service"]
    Service --> DB["Database Adapter Drizzle/Prisma/Mongoose"]
    DB --> Response["JSON / RFC 7807 Response"]
    Response --> Ingress
```

### 1. Dual Radix-Tree Router
Routes are partitioned at registration time:
- Literal static paths (e.g., `/health`, `/api/v1/metrics`) are indexed in a high-speed JavaScript `Map` for $O(1)$ sub-5 µs resolution.
- Dynamic paths with parameters (e.g., `/users/:id`, `/orders/:orderId/items/:itemId`) and wildcards (e.g., `/static/*`) are indexed in a compact radix prefix tree.
- Route conflicts (e.g., duplicate static paths or ambiguous wildcards) are caught at startup rather than failing unpredictably in production.

### 2. Branded Token Dependency Injection
Services never rely on class types as runtime tokens. Instead, branded tokens (`createToken<T>("USER_SERVICE")`) carry both compile-time type information and unique runtime symbols, guaranteeing type safety across interface boundaries:

```typescript
import { createToken } from "@rovixjs/core";

export interface IAuditLogger {
  logAction(action: string): Promise<void>;
}

export const AUDIT_LOGGER_TOKEN = createToken<IAuditLogger>("AUDIT_LOGGER");
```

### 3. Transport-Neutral HTTP Abstraction
HTTP handlers operate on pure `HttpRequest` and `HttpResponse` interfaces. Server adapters (such as `@rovixjs/node`) bridge underlying Node.js sockets while passing through standard `AbortSignal` instances. When a client closes a connection early, the request signal aborts, freeing downstream database queries and computations instantly.

---

## 4. Empirical Performance Characteristics

RovixJS includes an official benchmark harness (`benchmarks/runner.mjs`) tracking framework latency and throughput. The following empirical data is verified from `benchmarks/results/latest.json` (Node.js `v24.20.0`, Windows `x64`):

| Benchmark Target | Measured Result | Methodology & Details |
|---|---|---|
| **Static Route Radix Match** | **Min: 2.9 µs**, **Median: 4.8 µs**, **Mean: 5.9 µs** | Microbenchmark matching literal registered paths without network I/O (`p95: 10.9 µs`). |
| **Parametric Route Match (`:id`)** | **Min: 5.0 µs**, **Median: 9.3 µs**, **Mean: 9.7 µs** | Radix prefix tree node traversal with parameter extraction (`p95: 15.5 µs`). |
| **DI Container Resolution** | **Min: < 0.1 µs**, **Median: 0.1 µs** | Direct map resolution of singleton instances without reflection. |
| **Live HTTP Server (Static `/api/health`)** | **3,054.22 req/s** (Median: 6.41 ms) | End-to-end HTTP socket throughput under 20-worker concurrency. |
| **Live HTTP Server (Dynamic Route)** | **2,636.71 req/s** (Median: 7.66 ms) | Full HTTP socket parsing with parametric route extraction and JSON response. |
| **Validation Dispatch (Standard Schema v1)** | **Min: 0.3 µs**, **Median: 0.6 µs** | In-memory schema execution against valid submission payloads. |
| **Security Combined Preset** | **Min: 2.4 µs**, **Median: 3.8 µs** | Complete preset: 10 security headers, CORS origin check, sliding-window rate limit. |

---

## 5. Learning Pathways & Documentation Organization

The documentation is organized into clear progressive tiers:

| Tier | Guide | Focus |
|---|---|---|
| **Tier 1: Getting Started** | [Quickstart Guide](../getting-started/QUICKSTART.md)<br>[Installation](../getting-started/INSTALLATION.md)<br>[Project Structure](../getting-started/PROJECT_STRUCTURE.md) | Scaffold a project, understand directory layout, and boot an HTTP server. |
| **Tier 2: Core Engineering** | [Core Concepts & DI](../core-concepts/DEPENDENCY_INJECTION.md)<br>[Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)<br>[Configuration](../core-concepts/CONFIGURATION.md) | Master constructor DI, branded tokens, provider scopes (`singleton`, `transient`, `request`), and frozen configurations. |
| **Tier 3: HTTP & Data** | [HTTP & Radix Routing](../http-routing/HTTP_AND_ROUTING.md)<br>[Request Body Parsing](../http-routing/REQUEST_BODY_PARSING.md)<br>[Validation](../validation/VALIDATION.md) | Build REST endpoints, parse streaming JSON/multipart bodies, and validate payloads with Standard Schema v1 (Zod, Valibot). |
| **Tier 4: Enterprise Integrations** | [Database Integration](../database/DATABASE_INTEGRATION.md)<br>[Drizzle ORM](../database/DRIZZLE_ORM.md)<br>[Prisma ORM](../database/PRISMA_ORM.md)<br>[Mongoose ODM](../database/MONGOOSE_ODM.md) | Connect PostgreSQL, MySQL, SQLite, or MongoDB with connection pooling, health checks, and secret redaction. |
| **Tier 5: Production & Ops** | [Security Suite](../security/SECURITY.md)<br>[Observability & Logging](../observability/LOGGING_AND_ERRORS.md)<br>[Testing Guide](../operations/TESTING.md)<br>[Deployment](../operations/DEPLOYMENT.md) | Harden applications against OWASP vulnerabilities, emit W3C distributed traces, scrape Prometheus metrics, and deploy with Docker. |

---

## 6. Next Steps

Ready to build your first RovixJS application? Proceed to the [Quickstart Guide](../getting-started/QUICKSTART.md).
