# Framework Comparison

**Section:** 01 — Introduction
**Authority:** Verified implementation in `rovixjs` (`dev`) and `benchmarks/results/optimized.json`

Choosing a Node.js backend framework involves real architectural trade-offs around boilerplate, runtime safety, dependency injection, validation, and lifecycle management. Below is an engineering comparison of RovixJS against **Express**, **Fastify**, and **NestJS** based solely on verified implementation characteristics.

---

## High-Level Feature Matrix

| Architectural Dimension | RovixJS (`@rovixjs-internal/*`) | Express (v4/v5) | Fastify (v5) | NestJS (v10/v11) |
| --- | --- | --- | --- | --- |
| **Programming Paradigms** | **Equal Functional & Class-Based** (`static readonly inject`, zero decorators) | Functional callbacks / manual classes | Functional plugins & route hooks | Class-first (`@Module`, `@Controller`, `@Injectable` decorators) |
| **TypeScript Ergonomics** | Strict ESM + `erasableSyntaxOnly` (no parameter properties, no `reflect-metadata`) | Minimal built-in TS types; manual typing | Generic schema inference via plugins | Requires `experimentalDecorators` & `emitDecoratorMetadata` |
| **Routing Engine** | Radix trie + static O(1) lookup compiled once (`@rovixjs-internal/router`) | Linear regex / path-to-regexp layer scan | `find-my-way` radix tree | Delegates to Express or Fastify adapter |
| **Validation Contract** | Native **Standard Schema v1** (`Zod`, `Valibot`, `ArkType`, custom) | Third-party middleware only | Built-in AJV JSON Schema | `class-validator` + `class-transformer` decorators |
| **Error Format** | Native **RFC 7807** `application/problem+json` + dev/prod redaction | Custom error middleware `(err, req, res, next)` | Custom `setErrorHandler` / plain JSON | Built-in JSON exceptions (`HttpException`) |
| **Lifecycle & Shutdown** | Reverse initialization rollback + server close -> provider disposal | Manual process hooks | `onReady` / `onClose` plugin hooks | Lifecycle interfaces (`OnModuleDestroy`, `enableShutdownHooks`) |
| **Ecosystem Maturity** | **Pre-release workspace (`0.0.0`, private)** | Massive legacy plugin ecosystem | Mature schema/plugin ecosystem | Largest enterprise TypeScript ecosystem |

---

## RovixJS vs Express

Express remains ubiquitous for small scripts and legacy maintenance, but it leaves nearly every production concern to third-party glue:

- **Routing & Middleware Safety**: Express scans middleware layers sequentially, lacks built-in body sanitization beyond `body-parser` defaults, and relies on callback ordering for errors. RovixJS compiles a static/radix route table upfront, freezes immutable requests, strips prototype-pollution keys (`__proto__`, `constructor`, `prototype`) during JSON/urlencoded parsing, and formats uncaught errors as RFC 7807 Problem Details.
- **Lifecycle**: Express does not track features, database pools, or startup failure rollback. RovixJS coordinates feature dependency graphs, startup rollback within `rollbackTimeoutMs`, and reverse disposal on `SIGINT`/`SIGTERM`.
- **When Express Still Wins**: Existing legacy Express codebases or simple prototypes needing obscure Express-only middleware.

---

## RovixJS vs Fastify

Fastify and RovixJS both value explicit modular boundaries and upfront compilation:

- **Encapsulation vs DI Graph**: Fastify uses asynchronous plugin encapsulation (`fastify-plugin` / Avvio) centered on `JSON Schema` + AJV compilation. RovixJS uses explicit feature DI tokens (`createToken`, `defineFeature`), `singleton` / `transient` / `request` scopes, and **Standard Schema v1** so Zod, Valibot, and ArkType work natively without duplicating schemas into JSON Schema.
- **Styles**: Fastify strongly favors functional plugin decoration (`fastify.decorate(...)`), which can feel loosely typed across large multi-team services. RovixJS gives equal native support to both pure functional modules and explicit class controllers/repositories.
- **When Fastify Still Wins**: Mature production deployments already standardized on Fastify's plugin catalog or ultra-high-throughput JSON schema serialization via `fast-json-stringify`.

---

## RovixJS vs NestJS

NestJS introduced structured enterprise architecture to Node.js, primarily via TypeScript decorators and reflection metadata:

- **Zero Decorators vs `reflect-metadata`**: NestJS relies heavily on experimental TypeScript decorators and runtime reflection (`emitDecoratorMetadata`), which breaks `erasableSyntaxOnly` (native Node.js type stripping) and obscures constructor dependencies until runtime. RovixJS injects dependencies cleanly using explicit `Token<T>` values and `static readonly inject = [...]` tuples.
- **Functional Track**: NestJS practically mandates OOP classes and `@Module` wrappers even for small endpoints. RovixJS treats functional features and route groups as equal first-class primitives.
- **When NestJS Still Wins**: Teams requiring off-the-shelf NestJS enterprise adapters (microservices, GraphQL code-first schemas, BullMQ, Passport adapters) and stable public npm packages today.

---

## Benchmark Transparency

RovixJS does **not** publish cherry-picked microbenchmarks claiming artificial speeds. All published repository numbers come directly from `benchmarks/results/optimized.json` under the local workspace harness (`autocannon` / local Node HTTP baseline):

| Benchmark Target (Verified Local Baseline) | Measured Mean Throughput | Mean Latency | Comparison Baseline |
| --- | --- | --- | --- |
| **RovixJS `/api/health` (`createNodeHttpApplication`)** | **4,141.24 req/s** | `4.8073 ms` | Native `node:http`: `3,263.14 req/s` |
| **Isolated Static Router Lookup (`@rovixjs-internal/router`)** | **~500,000 ops/sec scale** | **2.0 µs (`0.002 ms`)** | Isolated in-process route matching |

> [!NOTE]
> Always benchmark **your actual database queries, serialization payloads, and security middleware stack** on your target deployment hardware rather than relying on synthetic empty-handler numbers.
