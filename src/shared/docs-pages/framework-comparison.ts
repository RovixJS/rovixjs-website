// AUTO-GENERATED from docs/getting-started/FRAMEWORK_COMPARISON.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "framework-comparison",
  "title": "Framework Comparison",
  "section": "Introduction",
  "description": "Factual architectural comparison across Express, Fastify, NestJS, and RovixJS without unverified external benchmarks.",
  "keywords": [
    "comparison",
    "nestjs",
    "fastify",
    "express",
    "zero-decorator",
    "architecture"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "high-level-feature-matrix",
      "text": "High-Level Feature Matrix",
      "level": 2
    },
    {
      "id": "rovixjs-vs-express",
      "text": "RovixJS vs Express",
      "level": 2
    },
    {
      "id": "rovixjs-vs-fastify",
      "text": "RovixJS vs Fastify",
      "level": 2
    },
    {
      "id": "rovixjs-vs-nestjs",
      "text": "RovixJS vs NestJS",
      "level": 2
    },
    {
      "id": "benchmark-transparency",
      "text": "Benchmark Transparency",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "High-Level Feature Matrix",
      "table": {
        "headers": [
          "Architectural Dimension",
          "RovixJS (`@rovixjs-internal/*`)",
          "Express (v4/v5)",
          "Fastify (v5)",
          "NestJS (v10/v11)"
        ],
        "rows": [
          [
            "**Programming Paradigms**",
            "**Equal Functional & Class-Based** (`static readonly inject`, zero decorators)",
            "Functional callbacks / manual classes",
            "Functional plugins & route hooks",
            "Class-first (`@Module`, `@Controller`, `@Injectable` decorators)"
          ],
          [
            "**TypeScript Ergonomics**",
            "Strict ESM + `erasableSyntaxOnly` (no parameter properties, no `reflect-metadata`)",
            "Minimal built-in TS types; manual typing",
            "Generic schema inference via plugins",
            "Requires `experimentalDecorators` & `emitDecoratorMetadata`"
          ],
          [
            "**Routing Engine**",
            "Radix trie + static O(1) lookup compiled once (`@rovixjs-internal/router`)",
            "Linear regex / path-to-regexp layer scan",
            "`find-my-way` radix tree",
            "Delegates to Express or Fastify adapter"
          ],
          [
            "**Validation Contract**",
            "Native **Standard Schema v1** (`Zod`, `Valibot`, `ArkType`, custom)",
            "Third-party middleware only",
            "Built-in AJV JSON Schema",
            "`class-validator` + `class-transformer` decorators"
          ],
          [
            "**Error Format**",
            "Native **RFC 7807** `application/problem+json` + dev/prod redaction",
            "Custom error middleware `(err, req, res, next)`",
            "Custom `setErrorHandler` / plain JSON",
            "Built-in JSON exceptions (`HttpException`)"
          ],
          [
            "**Lifecycle & Shutdown**",
            "Reverse initialization rollback + server close -> provider disposal",
            "Manual process hooks",
            "`onReady` / `onClose` plugin hooks",
            "Lifecycle interfaces (`OnModuleDestroy`, `enableShutdownHooks`)"
          ],
          [
            "**Ecosystem Maturity**",
            "**Pre-release workspace (`0.0.0`, private)**",
            "Massive legacy plugin ecosystem",
            "Mature schema/plugin ecosystem",
            "Largest enterprise TypeScript ecosystem"
          ]
        ]
      }
    },
    {
      "title": "RovixJS vs Express",
      "text": "Express remains ubiquitous for small scripts and legacy maintenance, but it leaves nearly every production concern to third-party glue:",
      "list": [
        "**Routing & Middleware Safety**: Express scans middleware layers sequentially, lacks built-in body sanitization beyond `body-parser` defaults, and relies on callback ordering for errors. RovixJS compiles a static/radix route table upfront, freezes immutable requests, strips prototype-pollution keys (`__proto__`, `constructor`, `prototype`) during JSON/urlencoded parsing, and formats uncaught errors as RFC 7807 Problem Details.",
        "**Lifecycle**: Express does not track features, database pools, or startup failure rollback. RovixJS coordinates feature dependency graphs, startup rollback within `rollbackTimeoutMs`, and reverse disposal on `SIGINT`/`SIGTERM`.",
        "**When Express Still Wins**: Existing legacy Express codebases or simple prototypes needing obscure Express-only middleware."
      ]
    },
    {
      "title": "RovixJS vs Fastify",
      "text": "Fastify and RovixJS both value explicit modular boundaries and upfront compilation:",
      "list": [
        "**Encapsulation vs DI Graph**: Fastify uses asynchronous plugin encapsulation (`fastify-plugin` / Avvio) centered on `JSON Schema` + AJV compilation. RovixJS uses explicit feature DI tokens (`createToken`, `defineFeature`), `singleton` / `transient` / `request` scopes, and **Standard Schema v1** so Zod, Valibot, and ArkType work natively without duplicating schemas into JSON Schema.",
        "**Styles**: Fastify strongly favors functional plugin decoration (`fastify.decorate(...)`), which can feel loosely typed across large multi-team services. RovixJS gives equal native support to both pure functional modules and explicit class controllers/repositories.",
        "**When Fastify Still Wins**: Mature production deployments already standardized on Fastify's plugin catalog or ultra-high-throughput JSON schema serialization via `fast-json-stringify`."
      ]
    },
    {
      "title": "RovixJS vs NestJS",
      "text": "NestJS introduced structured enterprise architecture to Node.js, primarily via TypeScript decorators and reflection metadata:",
      "list": [
        "**Zero Decorators vs `reflect-metadata`**: NestJS relies heavily on experimental TypeScript decorators and runtime reflection (`emitDecoratorMetadata`), which breaks `erasableSyntaxOnly` (native Node.js type stripping) and obscures constructor dependencies until runtime. RovixJS injects dependencies cleanly using explicit `Token<T>` values and `static readonly inject = [...]` tuples.",
        "**Functional Track**: NestJS practically mandates OOP classes and `@Module` wrappers even for small endpoints. RovixJS treats functional features and route groups as equal first-class primitives.",
        "**When NestJS Still Wins**: Teams requiring off-the-shelf NestJS enterprise adapters (microservices, GraphQL code-first schemas, BullMQ, Passport adapters) and stable public npm packages today."
      ]
    },
    {
      "title": "Benchmark Transparency",
      "text": "RovixJS does **not** publish cherry-picked microbenchmarks claiming artificial speeds. All published repository numbers come directly from `benchmarks/results/optimized.json` under the local workspace harness (`autocannon` / local Node HTTP baseline):",
      "table": {
        "headers": [
          "Benchmark Target (Verified Local Baseline)",
          "Measured Mean Throughput",
          "Mean Latency",
          "Comparison Baseline"
        ],
        "rows": [
          [
            "**RovixJS `/api/health` (`createNodeHttpApplication`)**",
            "**4,141.24 req/s**",
            "`4.8073 ms`",
            "Native `node:http`: `3,263.14 req/s`"
          ],
          [
            "**Isolated Static Router Lookup (`@rovixjs-internal/router`)**",
            "**~500,000 ops/sec scale**",
            "**2.0 µs (`0.002 ms`)**",
            "Isolated in-process route matching"
          ]
        ]
      }
    },
    {
      "callout": {
        "type": "note",
        "text": "Always benchmark **your actual database queries, serialization payloads, and security middleware stack** on your target deployment hardware rather than relying on synthetic empty-handler numbers."
      }
    }
  ]
};

export default doc;
