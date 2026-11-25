# Framework Comparison

**Applies To:** RovixJS Architecture & Positioning (`0.0.0`, `private: true`)  
**Audience:** Backend Architects, Engineering Leads  
**Level:** Beginner  
**Related Guides:** [Documentation Overview](./OVERVIEW.md), [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md), [Application Lifecycle](../core-concepts/APPLICATION_LIFECYCLE.md)

---

## 1. Architectural Philosophy vs Other Node.js Frameworks

RovixJS is an independent Node.js TypeScript backend framework designed to combine clear feature structure with low runtime overhead and zero decorator reflection. Rather than copying another framework wholesale, it makes distinct trade-offs:

| Dimension | Express-Style Minimalism | Fastify Plugin Ecosystem | NestJS Decorator Framework | **RovixJS** |
| :--- | :--- | :--- | :--- | :--- |
| **DI & Modularity** | None built-in | Plugin encapsulation (`fastify-plugin`) | Mandatory `@Injectable()`, `@Module()`, `reflect-metadata` | Explicit `defineFeature()` + `static readonly inject` / `defineProvider()` (zero decorators) |
| **Routing Engine** | Linear regex array scan | Radix tree (`find-my-way`) | Adapters wrapping Express/Fastify | Method-specific compiled radix trie (`packages/router`) with static-over-param-over-catch-all precedence |
| **Error Format** | Unstructured unless added via middleware | Custom/plugin JSON errors | Framework exception filters | Built-in RFC 7807 `application/problem+json` (`HttpError` + `createHttpErrorHandler`) |
| **Database Layer** | Manual setup | Community plugins | Deep decorator ORM integrations | Native ORM client DI adapters (`db-drizzle`, `db-prisma`, `db-mongoose`) with Core LIFO teardown (`ADR-017`) |
| **Lifecycle** | Implicit `http.Server` callbacks | Asynchronous plugin `avvio` boot | Module hooks (`OnModuleInit`, `OnModuleDestroy`) | Explicit 6-state Core `ApplicationState` + separate 6-state `HttpServerState` + bounded rollback/shutdown |
| **Module Format** | CommonJS legacy + ESM | CJS + ESM | CJS-first heritage + `emitDecoratorMetadata` | Pure ESM (`NodeNext`), zero reflection metadata |

---

## 2. Why RovixJS Avoids Decorators and `reflect-metadata`

Decorator metadata (`experimentalDecorators` + `emitDecoratorMetadata` + `reflect-metadata`) tightly couples runtime dependency resolution to compiler emission order, interfaces erased at runtime, and global reflection registries.

In RovixJS:

- **Dependencies are explicit values**: `static readonly inject = [TOKEN] as const` or `defineProvider({ provide, useClass, inject })`.
- **Graph validation happens pre-traffic**: Cycles (`ROVIX_CORE_PROVIDER_CYCLE`), scope violations (`ROVIX_DI_SCOPE_VIOLATION`), missing metadata (`ROVIX_DI_METADATA_MISSING`), and unexported cross-feature dependencies (`ROVIX_FEATURE_VISIBILITY_ERROR`) fail during `app.initialize()`.
- **Functional & class parity**: Functional routes can read `ctx.container` or feature `context(container)` slices directly with the same lifecycle guarantees as class controllers.

---

## 3. Benchmarks & Evidence Policy

RovixJS publishes reproducible in-repo benchmark results in `benchmarks/results/optimized.json` and `benchmarks/results/latest.json` (run via `pnpm benchmark`). Because cross-framework microbenchmarks depend heavily on payload, middleware configuration, and hardware, RovixJS documentation **does not publish unverified third-party comparison numbers** for Express, Fastify, Hono, or NestJS.

See [Documentation Overview](./OVERVIEW.md) for the exact recorded RovixJS HTTP and microbenchmark figures.

---

## 4. Next Steps

- [Core Concepts (DI & Features)](../core-concepts/DEPENDENCY_INJECTION.md) — Explore token-based constructor injection in depth.
- [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md) — Learn how RovixJS radix routing and controller binding work.
