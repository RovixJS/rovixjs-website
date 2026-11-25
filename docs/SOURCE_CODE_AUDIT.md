# RovixJS Source Code Audit & Remediation Findings

**Audit Target:** Framework monorepo `../rovixjs` (`dev` @ `21c1712`) & Website `rovixjs-website` (`dev` baseline `8ad492b` + synchronized `.packages/*.tgz`)  
**Methodology:** Direct TypeScript source inspection, live CLI `--help` / generator execution, AST declaration parsing, strict `tsc --noEmit` compilation of every TypeScript doc snippet, and live runtime fixture verification.

---

## 1. Critical Source-vs-Documentation Discrepancies Found & Fixed

1. **Outdated `.packages/*.tgz` Tarballs in `rovixjs-website` (`10` stale Nov-16 tarballs -> `14` synchronized tarballs)**
   - **Root Cause:** `rovixjs-website/.packages/` previously missed 4 workspace packages (`@rovixjs-internal/cli`, `db-mongoose`, `db-prisma`, `logger-pino`, `observability`, `create-rovixjs` mismatch) and shipped an outdated `@rovixjs-internal/node` tarball.
   - **Remediation:** Packed all 14 current `../rovixjs/packages/*` packages cleanly into `.packages/`, wired all 14 in `package.json`, and refreshed `package-lock.json`.

2. **Application Lifecycle State Confusion (6 Core States vs 6 HTTP Server States)**
   - **Verified Core (`packages/core/src/lifecycle.ts`):** `ApplicationState = "created" | "initializing" | "ready" | "shuttingDown" | "stopped" | "failed"`.
   - **Verified Node HTTP Server (`packages/http/src/server.ts` / `packages/node`):** `HttpServerState = "idle" | "starting" | "listening" | "closing" | "closed" | "failed"`.
   - **False Claims Eliminated:** Removed `"uninitialized"`, `"running"`, `"stopping"`, `"terminated"`, `app.start()`, and `app.state === "running"`.

3. **Private Package Scope (`@rovixjs-internal/*` @ `0.0.0` vs Planned `@rovixjs/*`)**
   - Every `package.json` across all 14 workspace packages sets `"private": true` and `"version": "0.0.0"`. Added canonical [`PACKAGE_IDENTITY.md`](./getting-started/PACKAGE_IDENTITY.md) and explicit notices on installation/API pages.

4. **CLI Flags, Help Output, and Path Validation (`create-rovixjs` & `@rovixjs-internal/cli`)**
   - Removed invented/unsupported flags (`--template`, `--db`, `--pm`).
   - Verified public help exposes `--starter`, `--database`, `--dialect`, `--package-manager`, `--install`, `--skip-install`, `--git`, `--skip-git`, `--plan`, `--yes`, `--dry-run`, `--help`, `--version` (with `--package-scope` supported in parser for internal usage).
   - Verified `create-rovixjs` enforces single-segment project directory names inside CWD (path separators in the positional argument are rejected intentionally).
   - Verified `@rovixjs-internal/cli` exposes 8 generators (noting `validator` writes to `src/validators/`, plural) plus `doctor`.

5. **Real API Signatures Corrected by Compiler & Fixture Gates**
   - **`FeatureRoutesMap` (`core/src/features.ts`)**: `controller` lives once at the top level of `FeatureRoutesMap` (`{ prefix?, controller?, routes: { "GET /": "action" } }`), **not** inside individual route items.
   - **`defineProvider` under `strictFunctionTypes`**: Because `ProviderLifecycle<T>` has contravariant `dispose?: (instance: T) => ...` parameters and `providers` arrays accept `ProviderDefinition<unknown>`, heterogeneous `providers` arrays under strict TS use `defineProvider<unknown>({ ... })` or feature-level class registration.
   - **`NodeHttpApplicationOptions.providers` vs `defineFeature.providers`**: `@rovixjs-internal/node` re-exports `@rovixjs-internal/router`'s `ClassConstructor` (`new (...args: readonly unknown[]) => unknown`), whereas `@rovixjs-internal/core` defines `new (...arguments_: never[]) => T` — recorded in audit (Rule 4: no framework runtime changes introduced).
   - **`app.configuration` Lifecycle Nullability**: `app.configuration` and `app.container` are `undefined` until `app.initialize()` / `app.listen()`. Updated `QUICKSTART.md` and `DEPLOYMENT.md` to avoid accessing `app.configuration.get()` before `app.listen()`.
   - **`MultipartFile.name`**: Actual field is `name` (not `fieldName`).
   - **`CreateHttpErrorHandlerOptions`**: Accepts `logger?: (event: ErrorLogEvent) => void` (where `ErrorLogEvent` has `{ correlationId, error, level, message, request }`), **not** `onError` or `statusCode`.
   - **`ApplicationOverride`**: Uses flat `{ action: "replace", token, useValue | useClass | factory }` or `{ action: "disable" | "replace", feature, with? }` without `kind` or `provider`.
   - **`ParentBasedSampler`**: Accepts options object `{ root: Sampler }`.
   - **`createValidationMiddleware`**: Passing already-compiled `compileValidator(schema)` double-wraps `ValidationResult`; pass `StandardSchemaV1` or raw validator function directly to `createValidationMiddleware`.
   - **`createLogger` Peer Dependency**: `@rovixjs-internal/logger-pino` requires user-installed `pino` at runtime when calling `createLogger()`; redaction helpers (`redactSecrets`, `resolveRedaction`) run without `pino`.

6. **Fabricated Metrics & Undecided Governance Replaced with Evidence**
   - Eliminated `"132,400 req/s"`, `"sub-microsecond HTTP"`, `"MIT License"` (`OPEN-006` license undecided), `"Node >= 20"` hard mandate (`OPEN-001` undecided), and `"~2.0 µs per HTTP request"`.
   - Replaced website and documentation telemetry exclusively with committed Phase 10 `../rovixjs/benchmarks/results/optimized.json` numbers (`4,141.24 req/s` static `/api/health` at `4.8073 ms` mean vs `3,263.14 req/s` native Node `http`, and `0.002 ms` = `2.0 µs` isolated router static lookup).

---

## 2. Known Open Upstream / Owner Items (Tracked Without Silent Mutation)

- **`../rovixjs` `pnpm validate` formatting gate**: Unmodified committed files `PROJECT_STATUS.md`, `docs/development/phase-11-website-progress.md`, and `docs/development/phase-12-content-dx-audit.md` fail `prettier --check .` in the framework repo, while `lint`, `typecheck`, `build`, `test` (`39` files / `561` tests), `validate:packages` (`14` packed ESM/TS packages), and `validate:workspace` all pass cleanly.
- **Unresolved Owner Gates (`DECISIONS.md`)**: `OPEN-001` (Node baseline), `OPEN-002` (v1 stability guarantee), `OPEN-004` / `ROUTE-010` (async router error boundary), `OPEN-006` (open-source license).
