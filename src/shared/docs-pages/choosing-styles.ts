// AUTO-GENERATED from docs/programming-styles/CHOOSING_STYLES.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "choosing-styles",
  "title": "Choosing Between Styles (Track C)",
  "section": "Programming Styles",
  "description": "Side-by-side comparison of Functional vs Class-Based RovixJS development, performance parity, testing, team scaling, and hybrid architecture.",
  "keywords": [
    "comparison",
    "functional vs class",
    "hybrid",
    "architecture decision",
    "users api diff"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-side-by-side-comparison",
      "text": "1. Side-by-Side Comparison",
      "level": 2
    },
    {
      "id": "2-performance-&-runtime-parity",
      "text": "2. Performance & Runtime Parity",
      "level": 2
    },
    {
      "id": "3-side-by-side-diff-identical-users-api",
      "text": "3. Side-by-Side Diff: Identical Users API",
      "level": 2
    },
    {
      "id": "what-remained-identical",
      "text": "What Remained Identical",
      "level": 3
    },
    {
      "id": "what-changed",
      "text": "What Changed",
      "level": 3
    },
    {
      "id": "4-when-to-choose-each-style",
      "text": "4. When to Choose Each Style",
      "level": 2
    },
    {
      "id": "prefer-functional-style-when",
      "text": "Prefer Functional Style When:",
      "level": 3
    },
    {
      "id": "prefer-class-based-style-when",
      "text": "Prefer Class-Based Style When:",
      "level": 3
    },
    {
      "id": "5-hybrid-architecture-mixing-both-cleanly",
      "text": "5. Hybrid Architecture (Mixing Both Cleanly)",
      "level": 2
    },
    {
      "id": "rules-for-clean-hybrid-codebases",
      "text": "Rules for Clean Hybrid Codebases",
      "level": 3
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Side-by-Side Comparison",
      "table": {
        "headers": [
          "Dimension",
          "Track A: Functional Style",
          "Track B: Class-Based Style"
        ],
        "rows": [
          [
            "**Route Binding**",
            "`app.group(\"/api/users\", r => ...)` or object-form `feature.routes`",
            "`defineController({ controller, prefix, routes })` + `app.controller(...)`"
          ],
          [
            "**Service Definition**",
            "`createUsersService(repo)` returning frozen object literal",
            "`class UsersService` with `static readonly inject = [USER_REPOSITORY_TOKEN]`"
          ],
          [
            "**DI Wiring**",
            "`defineProvider({ provide, inject, factory })`",
            "`defineProvider({ provide, useClass, inject })` or bare `ServiceClass`"
          ],
          [
            "**Encapsulation**",
            "JavaScript closures + `Object.freeze(...)`",
            "Private ES fields (`#repo`) + explicit class methods"
          ],
          [
            "**Testing**",
            "Call factory directly (`createUsersService(stubRepo)`) or use `overrides`",
            "Instantiate `new UsersService(stubRepo)` or use `overrides`"
          ],
          [
            "**TypeScript Friction**",
            "Zero `as unknown as ClassConstructor` casts; immune to `erasableSyntaxOnly` field boilerplate",
            "Requires `static readonly inject`, explicit field assignment, and `as unknown as ClassConstructor` on `defineController`"
          ],
          [
            "**Method-Level Middleware**",
            "Attach `{ middleware: [...] }` directly on route options or `routes.group`",
            "Attach `{ middleware: [...] }` per route inside `defineController.routes` (`{ action: \"create\", middleware }`)"
          ]
        ]
      }
    },
    {
      "title": "2. Performance & Runtime Parity",
      "text": "Measurable throughput and routing performance are governed by the compiled radix trie (`@rovixjs-internal/router`) and Node transport (`@rovixjs-internal/node`), not by whether business logic lives inside a closure or a class method:",
      "list": [
        "**Singleton Allocation Happens Once at Startup**: Whether `factory: (...) => createUsersService(...)` or `useClass: UsersService` is used, `scope: \"singleton\"` allocates and wires dependencies **once** during `app.initialize()`.",
        "**Same Hot-Path Handler Dispatch**: During HTTP requests, both tracks run through the identical pre-composed middleware array (`composeMiddleware`) and frozen `DefaultHandlerContext` (unless you attach `feature.context`, which wraps `RouteContext` via `Object.create`).",
        "**Recommendation**: Choose based on **team clarity, modularity, and code ergonomics**—not micro-optimizations between closures and class instances."
      ]
    },
    {
      "title": "3. Side-by-Side Diff: Identical Users API",
      "text": "Look closely at what **changed** and what **stayed identical** between the Functional Users API ([Track A](/docs/functional-development)) and Class-Based Users API ([Track B](/docs/class-based-development)):"
    },
    {
      "title": "What Remained Identical",
      "headingLevel": 3,
      "list": [
        "**Feature Boundary & DI Tokens**: Both declare `USER_REPOSITORY_TOKEN` internally and export `USERS_SERVICE_TOKEN` via `defineFeature({ name, providers, exports: [USERS_SERVICE_TOKEN] })`.",
        "**Error Handling**: Both throw `NotFoundError` (404), `ConflictError` (409), and `ValidationError` (400), serialized by `createHttpErrorHandler` into identical RFC 7807 `application/problem+json`.",
        "**Validation Engine**: Both call `validateRequest(payload, validator)` from `@rovixjs-internal/validation`.",
        "**Testing Surface**: Both execute in-memory via `app.handle(req)` and live TCP via `app.listen()`."
      ],
      "listOrdered": true
    },
    {
      "title": "What Changed",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Layer",
          "Functional Track A",
          "Class-Based Track B"
        ],
        "rows": [
          [
            "**Repository**",
            "`createUserRepository()` closure capturing `Map`",
            "`InMemoryUserRepository implements IUserRepository` with `#rows`"
          ],
          [
            "**Service**",
            "`createUsersService(repo)`",
            "`class UsersService` + `static readonly inject = [USER_REPOSITORY_TOKEN]`"
          ],
          [
            "**Validator**",
            "Pure parser function `validateCreateUser(raw)`",
            "`class CreateUserValidator implements ValidationSchema`"
          ],
          [
            "**HTTP Wiring**",
            "`app.group(\"/api/users\", r => { r.post(\"/\", ...); })`",
            "`UsersController` + `defineController({ controller, prefix, routes })` + `app.controller(...)`"
          ]
        ]
      }
    },
    {
      "title": "4. When to Choose Each Style"
    },
    {
      "title": "Prefer Functional Style When:",
      "headingLevel": 3,
      "list": [
        "Building **small-to-medium microservices**, webhooks, or edge-adjacent HTTP APIs where brevity shines.",
        "Your team prefers **immutable factories**, closure state, and minimal syntactic ceremony.",
        "You heavily customize `feature.context` (remembering to use `readJsonBody(ctx.request)`) or functional route middleware pipelines."
      ]
    },
    {
      "title": "Prefer Class-Based Style When:",
      "headingLevel": 3,
      "list": [
        "Migrating teams familiar with NestJS / Spring / Clean Architecture controller-service-repository layering.",
        "Managing **large multi-feature domains** where grouping 6–12 related endpoints on a single `OrdersController` keeps files clean and scannable.",
        "Standardizing structural templates across teams using `rovix generate controller` and `rovix generate service --style class`."
      ]
    },
    {
      "title": "5. Hybrid Architecture (Mixing Both Cleanly)",
      "text": "Because DI visibility operates purely through typed `Token<T>` values, you **can mix styles without friction**:",
      "list": [
        "**Example 1**: Infrastructure features (functional database factories like `createDrizzleFeature`, functional logger `createLoggingFeature`) exported as `global: true` tokens -> injected into **class-based controllers and services**.",
        "**Example 2**: A **class-based `OrdersService`** exported under `ORDERS_SERVICE_TOKEN` -> consumed inside a **functional webhook route group** via `app.container!.get(ORDERS_SERVICE_TOKEN)`."
      ]
    },
    {
      "title": "Rules for Clean Hybrid Codebases",
      "headingLevel": 3,
      "list": [
        "**Pick a default convention per feature** (`orders/` uses controllers OR functional route groups—avoid mixing both routing styles inside the same feature folder).",
        "**Always bind dependencies via Tokens** (`createToken<OrdersService>(...)`) at feature boundaries so consumers never care whether an implementation uses closures or classes underneath.",
        "**Keep pure domain/utility helpers as standalone functions** even inside class-based features (`calculateInvoiceTotal(...)` does not need a stateless helper class)."
      ],
      "listOrdered": true
    },
    {
      "title": "Next Steps",
      "list": [
        "Inspect how `rovix generate <type> --style <functional|class>` scaffolds both tracks in [CLI Code Generators](/docs/cli-generators).",
        "Deepen HTTP lifecycle mastery in [HTTP & Routing](/docs/http-and-routing)."
      ]
    }
  ]
};

export default doc;
