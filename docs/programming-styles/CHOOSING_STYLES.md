# Choosing Between Functional & Class Styles (Track C)

**Section:** 05 — Programming Styles
**Scope:** Architectural Decision Guide, Side-by-Side Users API Diff, and Hybrid Patterns

In RovixJS, **functional** and **class-based** code execute through the **exact same compiled router, DI container, middleware pipeline, and RFC 7807 error boundary**. You never sacrifice features or runtime safety by choosing either track—nor are you locked out of combining both within a single service.

---

## 1. Side-by-Side Comparison

| Dimension | Track A: Functional Style | Track B: Class-Based Style |
| --- | --- | --- |
| **Route Binding** | `app.group("/api/users", r => ...)` or object-form `feature.routes` | `defineController({ controller, prefix, routes })` + `app.controller(...)` |
| **Service Definition** | `createUsersService(repo)` returning frozen object literal | `class UsersService` with `static readonly inject = [USER_REPOSITORY_TOKEN]` |
| **DI Wiring** | `defineProvider({ provide, inject, factory })` | `defineProvider({ provide, useClass, inject })` or bare `ServiceClass` |
| **Encapsulation** | JavaScript closures + `Object.freeze(...)` | Private ES fields (`#repo`) + explicit class methods |
| **Testing** | Call factory directly (`createUsersService(stubRepo)`) or use `overrides` | Instantiate `new UsersService(stubRepo)` or use `overrides` |
| **TypeScript Friction** | Zero `as unknown as ClassConstructor` casts; immune to `erasableSyntaxOnly` field boilerplate | Requires `static readonly inject`, explicit field assignment, and `as unknown as ClassConstructor` on `defineController` |
| **Method-Level Middleware** | Attach `{ middleware: [...] }` directly on route options or `routes.group` | Attach `{ middleware: [...] }` per route inside `defineController.routes` (`{ action: "create", middleware }`) |

---

## 2. Performance & Runtime Parity

Measurable throughput and routing performance are governed by the compiled radix trie (`@rovixjs-internal/router`) and Node transport (`@rovixjs-internal/node`), not by whether business logic lives inside a closure or a class method:

- **Singleton Allocation Happens Once at Startup**: Whether `factory: (...) => createUsersService(...)` or `useClass: UsersService` is used, `scope: "singleton"` allocates and wires dependencies **once** during `app.initialize()`.
- **Same Hot-Path Handler Dispatch**: During HTTP requests, both tracks run through the identical pre-composed middleware array (`composeMiddleware`) and frozen `DefaultHandlerContext` (unless you attach `feature.context`, which wraps `RouteContext` via `Object.create`).
- **Recommendation**: Choose based on **team clarity, modularity, and code ergonomics**—not micro-optimizations between closures and class instances.

---

## 3. Side-by-Side Diff: Identical Users API

Look closely at what **changed** and what **stayed identical** between the Functional Users API ([Track A](./FUNCTIONAL_DEVELOPMENT.md)) and Class-Based Users API ([Track B](./CLASS_BASED_DEVELOPMENT.md)):

### What Remained Identical
1. **Feature Boundary & DI Tokens**: Both declare `USER_REPOSITORY_TOKEN` internally and export `USERS_SERVICE_TOKEN` via `defineFeature({ name, providers, exports: [USERS_SERVICE_TOKEN] })`.
2. **Error Handling**: Both throw `NotFoundError` (404), `ConflictError` (409), and `ValidationError` (400), serialized by `createHttpErrorHandler` into identical RFC 7807 `application/problem+json`.
3. **Validation Engine**: Both call `validateRequest(payload, validator)` from `@rovixjs-internal/validation`.
4. **Testing Surface**: Both execute in-memory via `app.handle(req)` and live TCP via `app.listen()`.

### What Changed

| Layer | Functional Track A | Class-Based Track B |
| --- | --- | --- |
| **Repository** | `createUserRepository()` closure capturing `Map` | `InMemoryUserRepository implements IUserRepository` with `#rows` |
| **Service** | `createUsersService(repo)` | `class UsersService` + `static readonly inject = [USER_REPOSITORY_TOKEN]` |
| **Validator** | Pure parser function `validateCreateUser(raw)` | `class CreateUserValidator implements ValidationSchema` |
| **HTTP Wiring** | `app.group("/api/users", r => { r.post("/", ...); })` | `UsersController` + `defineController({ controller, prefix, routes })` + `app.controller(...)` |

---

## 4. When to Choose Each Style

### Prefer Functional Style When:
- Building **small-to-medium microservices**, webhooks, or edge-adjacent HTTP APIs where brevity shines.
- Your team prefers **immutable factories**, closure state, and minimal syntactic ceremony.
- You heavily customize `feature.context` (remembering to use `readJsonBody(ctx.request)`) or functional route middleware pipelines.

### Prefer Class-Based Style When:
- Migrating teams familiar with NestJS / Spring / Clean Architecture controller-service-repository layering.
- Managing **large multi-feature domains** where grouping 6–12 related endpoints on a single `OrdersController` keeps files clean and scannable.
- Standardizing structural templates across teams using `rovix generate controller` and `rovix generate service --style class`.

---

## 5. Hybrid Architecture (Mixing Both Cleanly)

Because DI visibility operates purely through typed `Token<T>` values, you **can mix styles without friction**:

- **Example 1**: Infrastructure features (functional database factories like `createDrizzleFeature`, functional logger `createLoggingFeature`) exported as `global: true` tokens -> injected into **class-based controllers and services**.
- **Example 2**: A **class-based `OrdersService`** exported under `ORDERS_SERVICE_TOKEN` -> consumed inside a **functional webhook route group** via `app.container!.get(ORDERS_SERVICE_TOKEN)`.

### Rules for Clean Hybrid Codebases
1. **Pick a default convention per feature** (`orders/` uses controllers OR functional route groups—avoid mixing both routing styles inside the same feature folder).
2. **Always bind dependencies via Tokens** (`createToken<OrdersService>(...)`) at feature boundaries so consumers never care whether an implementation uses closures or classes underneath.
3. **Keep pure domain/utility helpers as standalone functions** even inside class-based features (`calculateInvoiceTotal(...)` does not need a stateless helper class).

---

## Next Steps

- Inspect how `rovix generate <type> --style <functional|class>` scaffolds both tracks in [CLI Code Generators](../cli/CLI_GENERATORS.md).
- Deepen HTTP lifecycle mastery in [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md).
