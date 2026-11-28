// AUTO-GENERATED from docs/operations/TROUBLESHOOTING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "troubleshooting",
  "title": "Troubleshooting Guide",
  "section": "Operations",
  "description": "Diagnose real RovixJS Core DI, lifecycle, routing, body parsing, validation, and private-package CLI issues quickly.",
  "keywords": [
    "troubleshooting",
    "errors",
    "ProviderCycleError",
    "LifecycleStateError",
    "EADDRINUSE"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-installation-&-workspace-resolution",
      "text": "1. Installation & Workspace Resolution",
      "level": 2
    },
    {
      "id": "errmodulenotfound-or-cannot-find-package-@rovixjscore",
      "text": "`ERR_MODULE_NOT_FOUND` or `Cannot find package '@rovixjs/core'`",
      "level": 3
    },
    {
      "id": "npm-create-rovixjs@latest-ignores-flags-starter-yes",
      "text": "`npm create rovixjs@latest` ignores flags (`--starter`, `--yes`)",
      "level": 3
    },
    {
      "id": "2-nodejs-runtime-&-esm-module-resolution",
      "text": "2. Node.js Runtime & ESM Module Resolution",
      "level": 2
    },
    {
      "id": "errmodulenotfound-importing-app-in-typescript",
      "text": "`ERR_MODULE_NOT_FOUND` importing `./app` in TypeScript",
      "level": 3
    },
    {
      "id": "unsupported-nodejs-version-syntaxerror-or-utilparseargs-gaps",
      "text": "Unsupported Node.js Version (`SyntaxError` or `util.parseArgs` gaps)",
      "level": 3
    },
    {
      "id": "3-typescript-strictness-&-compiler-errors",
      "text": "3. TypeScript Strictness & Compiler Errors",
      "level": 2
    },
    {
      "id": "ts1294-this-syntax-is-not-allowed-when-erasablesyntaxonly-is-enabled",
      "text": "`TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled`",
      "level": 3
    },
    {
      "id": "ts2322-property-inject-providerdefinition-contravariance-on-dispose",
      "text": "`TS2322: Property 'inject' / ProviderDefinition contravariance on 'dispose'`",
      "level": 3
    },
    {
      "id": "definecontroller-constructor-parameter-mismatch-classconstructor",
      "text": "`defineController` constructor parameter mismatch (`ClassConstructor`)",
      "level": 3
    },
    {
      "id": "4-dependency-injection-&-feature-visibility",
      "text": "4. Dependency Injection & Feature Visibility",
      "level": 2
    },
    {
      "id": "providermetadataerror-rovixdimetadatamissing",
      "text": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
      "level": 3
    },
    {
      "id": "featurevisibilityerror-rovixfeaturevisibilityerror",
      "text": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
      "level": 3
    },
    {
      "id": "providercycleerror-rovixcoreprovidercycle-featurecycleerror",
      "text": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`) / `FeatureCycleError`",
      "level": 3
    },
    {
      "id": "providerscopeerror-rovixdiscopeviolation",
      "text": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
      "level": 3
    },
    {
      "id": "provideroverrideerror-rovixdioverrideforbidden",
      "text": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
      "level": 3
    },
    {
      "id": "5-application-lifecycle-&-state-transitions",
      "text": "5. Application Lifecycle & State Transitions",
      "level": 2
    },
    {
      "id": "lifecyclestateerror-cannot-initialize-stopped-or-confusion-with-running",
      "text": "`LifecycleStateError` (`Cannot initialize ... stopped`) or confusion with `\"running\"`",
      "level": 3
    },
    {
      "id": "6-routing-controllers-&-middleware-execution",
      "text": "6. Routing, Controllers & Middleware Execution",
      "level": 2
    },
    {
      "id": "typeerror-cannot-read-private-member-#body#query#state-in-featurecontext-route",
      "text": "`TypeError: Cannot read private member #body/#query/#state` in `feature.context` route",
      "level": 3
    },
    {
      "id": "controller-dependencies-undefined-when-mounted-inside-appgroup",
      "text": "Controller Dependencies Undefined When Mounted Inside `app.group(...)`",
      "level": 3
    },
    {
      "id": "appuse-appget-optionsobservability-ignored",
      "text": "`app.use(...)` / `app.get(...)` / `options.observability` Ignored!",
      "level": 3
    },
    {
      "id": "routeconflicterror-at-startup",
      "text": "`RouteConflictError` at Startup",
      "level": 3
    },
    {
      "id": "7-body-parsing-size-limits-&-validation",
      "text": "7. Body Parsing, Size Limits & Validation",
      "level": 2
    },
    {
      "id": "413-payloadtoolargeerror-rovixbodytoolarge",
      "text": "`413 PayloadTooLargeError` (`ROVIX_BODY_TOO_LARGE`)",
      "level": 3
    },
    {
      "id": "415-unsupportedmediatypeerror-rovixmissingcontenttype",
      "text": "`415 UnsupportedMediaTypeError` (`ROVIX_MISSING_CONTENT_TYPE`)",
      "level": 3
    },
    {
      "id": "400-validationerror-rovixvalidationerror-missing-ctxvalidated",
      "text": "`400 ValidationError` (`ROVIX_VALIDATION_ERROR`) / missing `ctx.validated`",
      "level": 3
    },
    {
      "id": "8-security-suite-cors-csrf-rate-limit-proxies",
      "text": "8. Security Suite (CORS, CSRF, Rate Limit, Proxies)",
      "level": 2
    },
    {
      "id": "typeerror-cors-misconfiguration-wildcard-origin-cannot-be-used-when-credentials-are-true",
      "text": "`TypeError: CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`",
      "level": 3
    },
    {
      "id": "403-rovixcsrfinvalid-rovixcsrfmissing-in-local-http-tests",
      "text": "`403 ROVIX_CSRF_INVALID` / `ROVIX_CSRF_MISSING` in Local HTTP Tests",
      "level": 3
    },
    {
      "id": "resolveclientip-rate-limiter-groups-all-users-behind-proxy",
      "text": "`resolveClientIp` / Rate Limiter Groups All Users Behind Proxy",
      "level": 3
    },
    {
      "id": "9-database-orms-drizzle-prisma-mongoose-&-transactions",
      "text": "9. Database, ORMs (Drizzle / Prisma / Mongoose) & Transactions",
      "level": 2
    },
    {
      "id": "databaseinitializationerror-redacted-message-vs-real-cause",
      "text": "`DatabaseInitializationError` Redacted Message vs Real Cause",
      "level": 3
    },
    {
      "id": "drizzle-sql-dialect-driver-errors",
      "text": "Drizzle SQL Dialect Driver Errors",
      "level": 3
    },
    {
      "id": "prisma-p2002-unique-constraint-or-p2025-not-found-bubbles-as-http-500",
      "text": "Prisma `P2002` Unique Constraint or `P2025` Not Found Bubbles as HTTP `500`",
      "level": 3
    },
    {
      "id": "mongoose-sessionwithtransaction-fails-on-local-mongodb",
      "text": "Mongoose `session.withTransaction` Fails on Local MongoDB",
      "level": 3
    },
    {
      "id": "10-logging-observability-cli-build-testing-&-deployment",
      "text": "10. Logging, Observability, CLI, Build, Testing & Deployment",
      "level": 2
    },
    {
      "id": "structured-secrets-leaked-in-custom-logs",
      "text": "Structured Secrets Leaked in Custom Logs",
      "level": 3
    },
    {
      "id": "observability-typescript-error-exactoptionalpropertytypes",
      "text": "`observability()` TypeScript Error (`exactOptionalPropertyTypes`)",
      "level": 3
    },
    {
      "id": "getactivespanctx-returns-undefined",
      "text": "`getActiveSpan(ctx)` Returns `undefined`",
      "level": 3
    },
    {
      "id": "high-memory-usage-from-prometheus-metrics",
      "text": "High Memory Usage from Prometheus `/metrics`",
      "level": 3
    },
    {
      "id": "custom-classes-fail-erasablesyntaxonly-check-ts1294",
      "text": "Custom Classes Fail `erasableSyntaxOnly` Check (`TS1294`)",
      "level": 3
    },
    {
      "id": "port-already-in-use-eaddrinuse-during-vitest-suites",
      "text": "Port Already In Use (`EADDRINUSE`) During Vitest Suites",
      "level": 3
    },
    {
      "id": "container-stops-prematurely-before-graceful-request-drain",
      "text": "Container Stops Prematurely Before Graceful Request Drain",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "1. Installation & Workspace Resolution"
    },
    {
      "title": "`ERR_MODULE_NOT_FOUND` or `Cannot find package '@rovixjs/core'`",
      "headingLevel": 3,
      "list": [
        "**Cause:** RovixJS workspace packages are currently `\"private\": true` at version `0.0.0` under `@rovixjs-internal/*` (not published to public npm under `@rovixjs/*`).",
        "**Diagnosis:** Inspect `package.json` dependencies and `node_modules/@rovixjs-internal`.",
        "**Solution:** Use `@rovixjs-internal/*` inside monorepo workspace builds or tarball installs generated by `create-rovixjs` (`--package-scope @rovixjs-internal`, the default when `ROVIXJS_PUBLIC_PACKAGES` is not `\"true\"`).",
        "**Verification:** Run `rovix doctor --json` and confirm dependency checks pass."
      ]
    },
    {
      "title": "`npm create rovixjs@latest` ignores flags (`--starter`, `--yes`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Without `--`, `npm create` interprets flags for `npm` instead of passing them to `create-rovixjs`.",
        "**Diagnosis:** Check whether prompts still appear interactively.",
        "**Solution:** Insert `--` before CLI options:"
      ],
      "code": {
        "id": "troubleshooting-code-1",
        "language": "bash",
        "content": "  npm create rovixjs@latest my-api -- --starter minimal --yes",
        "executable": false,
        "verificationType": "none",
        "skipReason": "shell-workflow",
        "verificationNotes": "Shell/curl/container workflow reference command"
      }
    },
    {
      "list": [
        "**Verification:** Add `--dry-run` first to print the planned files cleanly."
      ]
    },
    {
      "title": "2. Node.js Runtime & ESM Module Resolution"
    },
    {
      "title": "`ERR_MODULE_NOT_FOUND` importing `./app` in TypeScript",
      "headingLevel": 3,
      "list": [
        "**Cause:** Framework `tsconfig` uses `\"module\": \"NodeNext\"` and `\"moduleResolution\": \"NodeNext\"`, requiring explicit `.js` extensions on relative ESM imports.",
        "**Diagnosis:** Search for extensionless relative imports (`from \"./users.service\"`).",
        "**Solution:** Change imports to `.js` (`import { UsersService } from \"./users.service.js\"`), matching on-disk `.ts` sources.",
        "**Verification:** Run `npm run typecheck` and `npm run build` followed by `node dist/src/server.js` (or `node dist/server.js` if `tsconfig.json` uses `\"rootDir\": \"src\"`)."
      ]
    },
    {
      "title": "Unsupported Node.js Version (`SyntaxError` or `util.parseArgs` gaps)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Running on Node `< 20.19.0`.",
        "**Diagnosis:** Run `node -v`.",
        "**Solution:** Upgrade to Node `20.19+` or `22+` LTS (`rovix doctor` checks runtime baseline).",
        "**Verification:** `rovix doctor` exits `0` on runtime checks."
      ]
    },
    {
      "title": "3. TypeScript Strictness & Compiler Errors"
    },
    {
      "title": "`TS1294: This syntax is not allowed when 'erasableSyntaxOnly' is enabled`",
      "headingLevel": 3,
      "list": [
        "**Cause:** Used TypeScript constructor parameter properties (`constructor(private readonly service: UsersService)`), enums with values, or parameter decorators disallowed by `erasableSyntaxOnly: true`.",
        "**Diagnosis:** Inspect compiler error pointing to `constructor(private|public|protected ...)`.",
        "**Solution:** Declare fields explicitly on the class body and assign them inside `constructor`:"
      ],
      "code": {
        "id": "troubleshooting-code-2",
        "language": "typescript",
        "filename": "troubleshooting-2.ts",
        "content": "  readonly #service: UsersService;\n  constructor(service: UsersService) {\n    this.#service = service;\n  }",
        "executable": false,
        "verificationType": "none",
        "skipReason": "inline-fragment",
        "verificationNotes": "Partial inline TypeScript fragment without module imports"
      }
    },
    {
      "list": [
        "**Verification:** Re-run `tsc --noEmit`."
      ]
    },
    {
      "title": "`TS2322: Property 'inject' / ProviderDefinition contravariance on 'dispose'`",
      "headingLevel": 3,
      "list": [
        "**Cause:** Passing a concretely typed `defineProvider<MyType>({ ..., dispose(inst) { ... } })` into a heterologous `ProviderDefinition[]` array fails contravariant check against `ProviderDefinition<unknown>`.",
        "**Diagnosis:** TypeScript rejects assigning `ProviderDefinition<MyClient>` into `ProviderDefinition[]`.",
        "**Solution:** Use `defineProvider<unknown>({ ... })` (casting narrow dependency arguments inside `factory`) or assert `as ProviderDefinition`.",
        "**Verification:** Confirm `tsc --noEmit` exits `0`."
      ]
    },
    {
      "title": "`defineController` constructor parameter mismatch (`ClassConstructor`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** `UsersController` expects typed arguments (`constructor(service: UsersService)`), whereas `@rovixjs-internal/router`'s `ClassConstructor` expects `new (...args: readonly unknown[]) => unknown`.",
        "**Diagnosis:** TS reports `Type 'typeof UsersController' is not assignable to type 'ClassConstructor'`.",
        "**Solution:** Pass `UsersController as unknown as ClassConstructor` to `defineController(...)`.",
        "**Verification:** Run `tsc --noEmit` cleanly."
      ]
    },
    {
      "title": "4. Dependency Injection & Feature Visibility"
    },
    {
      "title": "`ProviderMetadataError` (`ROVIX_DI_METADATA_MISSING`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Registered a class taking constructor arguments without declaring `static readonly inject = [...] as const` (or `inject: [...]` on `defineProvider`).",
        "**Diagnosis:** Container initialization fails citing missing dependency metadata for `<ClassName>`.",
        "**Solution:** Add `static readonly inject = [DEP_TOKEN_A] as const` matching constructor parameter order.",
        "**Verification:** Boot via `await app.initialize()` in tests."
      ]
    },
    {
      "title": "`FeatureVisibilityError` (`ROVIX_FEATURE_VISIBILITY_ERROR`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Feature `A` injects a token provided by Feature `B` without `B` listing it in `exports` or `A` declaring `dependencies: [featureB]`.",
        "**Diagnosis:** Inspect error message showing requesting feature and unexported token.",
        "**Solution:** Add the token to provider feature's `exports` and add the owning feature to consumer's `dependencies` (or set `global: true` on shared infrastructure features like DB/logger).",
        "**Verification:** Run `await app.initialize()` cleanly."
      ]
    },
    {
      "title": "`ProviderCycleError` (`ROVIX_CORE_PROVIDER_CYCLE`) / `FeatureCycleError`",
      "headingLevel": 3,
      "list": [
        "**Cause:** Feature or provider dependency cycle (`A -> B -> A`).",
        "**Solution:** Extract shared logic into a third foundational feature/provider consumed by both."
      ]
    },
    {
      "title": "`ProviderScopeError` (`ROVIX_DI_SCOPE_VIOLATION`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** A `\"singleton\"` provider (or `feature.context(container)` at startup) tried to inject a `\"request\"`-scoped token.",
        "**Solution:** Move request-specific resolution inside handlers via `requestContainer.get(TOKEN)` or promote stateless helpers to `\"singleton\"`."
      ]
    },
    {
      "title": "`ProviderOverrideError` (`ROVIX_DI_OVERRIDE_FORBIDDEN`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Attempted to replace a provider marked `final: true` via `overrides`.",
        "**Solution:** Remove `final: true` on providers intended to be swappable in tests."
      ]
    },
    {
      "title": "5. Application Lifecycle & State Transitions"
    },
    {
      "title": "`LifecycleStateError` (`Cannot initialize ... stopped`) or confusion with `\"running\"`",
      "headingLevel": 3,
      "list": [
        "**Cause:** RovixJS `ApplicationState` uses `\"created\" | \"initializing\" | \"ready\" | \"shuttingDown\" | \"stopped\" | \"failed\"` (there is **no** `\"running\"` state and **no** `app.start()` method). Stopped applications cannot be re-initialized.",
        "**Diagnosis:** Calling `await app.initialize()` twice after `shutdown()` or calling unimplemented methods.",
        "**Solution:** Instantiate a fresh `createNodeHttpApplication(...)` per test suite (`beforeEach`) and call `await app.initialize()` or `await app.listen()`."
      ]
    },
    {
      "title": "6. Routing, Controllers & Middleware Execution"
    },
    {
      "title": "`TypeError: Cannot read private member #body/#query/#state` in `feature.context` route",
      "headingLevel": 3,
      "list": [
        "**Cause:** When a feature defines `context(container)` AND object-form `feature.routes`, the router wraps `DefaultHandlerContext` using `Object.create(baseContext)`, breaking private `#field` accessors (`ctx.readJson()`, `ctx.getQuery()`, `ctx.state`, `ctx.logger`).",
        "**Diagnosis:** Error thrown specifically inside a `POST`/`PUT` or query-reading `feature.routes` handler with `context(...)`.",
        "**Solution:** Call `readJsonBody(ctx.request)` from `@rovixjs-internal/http` and `new URL(ctx.request.url, \"http://localhost\").searchParams`, OR register routes with top-level `app.controller(...)` / `app.group(...)`."
      ]
    },
    {
      "title": "Controller Dependencies Undefined When Mounted Inside `app.group(...)`",
      "headingLevel": 3,
      "list": [
        "**Cause:** Nested sub-group registries inside `app.group(prefix, g => g.controller(...))` do not propagate `application.container`.",
        "**Solution:** Mount DI controllers via `app.controller(def, { prefix })` or inside `defineFeature({ routes: { controller, ... } })`."
      ]
    },
    {
      "title": "`app.use(...)` / `app.get(...)` / `options.observability` Ignored!",
      "headingLevel": 3,
      "list": [
        "**Cause:** Passed custom `options.handler` to `createNodeHttpApplication({ handler })`, which bypasses internal `compileAppRouter()`.",
        "**Solution:** Omit `options.handler` when using `app.*` routes, `bodyParser`, and `observability`, OR manually apply all middleware on your custom `createRouter(...)`."
      ]
    },
    {
      "title": "`RouteConflictError` at Startup",
      "headingLevel": 3,
      "list": [
        "**Cause:** Registering conflicting dynamic segment names at the same depth (e.g., `/users/:id` and `/users/:userId`).",
        "**Solution:** Standardize parameter names at each trie segment (`/users/:id`)."
      ]
    },
    {
      "title": "7. Body Parsing, Size Limits & Validation"
    },
    {
      "title": "`413 PayloadTooLargeError` (`ROVIX_BODY_TOO_LARGE`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Body exceeded default `1_048_576` bytes (`1 MB`) or `10_485_760` bytes (`10 MB` multipart) / custom `maxBytes`.",
        "**Solution:** Increase `maxBytes` / `maxTotalBytes` per upload route (`ctx.readMultipart({ maxFileSize: ..., maxTotalBytes: ... })`) or configure `bodyParser: { maxBytes }`."
      ]
    },
    {
      "title": "`415 UnsupportedMediaTypeError` (`ROVIX_MISSING_CONTENT_TYPE`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Request carries body without `Content-Type` header when `allowMissingContentType` is unset.",
        "**Solution:** Send `Content-Type: application/json` (or explicitly opt in where legacy webhooks require it)."
      ]
    },
    {
      "title": "`400 ValidationError` (`ROVIX_VALIDATION_ERROR`) / missing `ctx.validated`",
      "headingLevel": 3,
      "list": [
        "**Cause:** Payload failed Standard Schema (`Zod`/`Valibot`/`ArkType`) or custom validation, OR forgot to include `createValidationMiddleware` before reading `getValidatedData(ctx)`.",
        "**Solution:** Inspect RFC 7807 `invalidParams` in response JSON; wire `createValidationMiddleware` before handlers or call `await validateRequest(body, schema)`."
      ]
    },
    {
      "title": "8. Security Suite (CORS, CSRF, Rate Limit, Proxies)"
    },
    {
      "title": "`TypeError: CORS misconfiguration: Wildcard origin ('*') cannot be used when credentials are true`",
      "headingLevel": 3,
      "list": [
        "**Solution:** Provide explicit allowed origin string, array, `RegExp`, or async validator callback alongside `credentials: true`."
      ]
    },
    {
      "title": "`403 ROVIX_CSRF_INVALID` / `ROVIX_CSRF_MISSING` in Local HTTP Tests",
      "headingLevel": 3,
      "list": [
        "**Cause:** Default CSRF cookie sets `Secure` (`secure: true`), which plain `http://localhost` rejects, or client omitted cookie / `x-csrf-token` header.",
        "**Solution:** Configure `csrf({ cookie: { secure: process.env.NODE_ENV === \"production\" } })` in dev tests and forward cookie + matching header."
      ]
    },
    {
      "title": "`resolveClientIp` / Rate Limiter Groups All Users Behind Proxy",
      "headingLevel": 3,
      "list": [
        "**Cause:** Default `trustProxy` is `false` so Node ignores spoofable `X-Forwarded-For` headers.",
        "**Solution:** Configure trusted proxy IPs/CIDRs (`trustProxy: [\"10.0.0.0/8\", \"127.0.0.1\"]`) or exact hop count behind your load balancer. Never set `trustProxy: true` on directly internet-exposed Node servers."
      ]
    },
    {
      "title": "9. Database, ORMs (Drizzle / Prisma / Mongoose) & Transactions"
    },
    {
      "title": "`DatabaseInitializationError` Redacted Message vs Real Cause",
      "headingLevel": 3,
      "list": [
        "**Cause:** RovixJS redacts credentials/URIs via `redactDatabaseError` before throwing `DatabaseInitializationError`.",
        "**Diagnosis:** Inspect underlying `err.cause` safely in structured server logs (never return raw error causes to clients) and check `.env` `DATABASE_URL` + DB network readiness.",
        "**Solution:** Verify DB server status, network security groups, or set `optional: true` on non-critical connections so degraded probes return `\"unavailable\"` instead of blocking startup."
      ]
    },
    {
      "title": "Drizzle SQL Dialect Driver Errors",
      "headingLevel": 3,
      "list": [
        "**Cause:** Mixing Postgres (`pg`) connection string or driver options with `mysql2` or `better-sqlite3` config.",
        "**Solution:** Align `dialect` in `drizzle.config.ts` (`postgresql` | `mysql` | `sqlite`), installed driver package (`pg` | `mysql2` | `better-sqlite3`), and `createDrizzleAdapter` setup (see [Drizzle ORM Integration](/docs/drizzle-orm))."
      ]
    },
    {
      "title": "Prisma `P2002` Unique Constraint or `P2025` Not Found Bubbles as HTTP `500`",
      "headingLevel": 3,
      "list": [
        "**Solution:** Map database constraint codes explicitly using [Database Error Translation](/docs/database-error-translation-guide) into `ConflictError` (409) or `NotFoundError` (404)."
      ]
    },
    {
      "title": "Mongoose `session.withTransaction` Fails on Local MongoDB",
      "headingLevel": 3,
      "list": [
        "**Cause:** MongoDB ACID multi-document transactions require a **replica set** or sharded cluster (`rs.initiate()`), not standalone single-node `mongod`.",
        "**Solution:** Initialize a single-node replica set in local Docker/dev environments."
      ]
    },
    {
      "title": "10. Logging, Observability, CLI, Build, Testing & Deployment"
    },
    {
      "title": "Structured Secrets Leaked in Custom Logs",
      "headingLevel": 3,
      "list": [
        "**Cause:** Logged raw config snapshots (`app.configuration.get()`) or request headers instead of redacted forms.",
        "**Solution:** Always log `config.redacted()`, configure `secretPaths` in `createConfigurationSnapshot`, and use `@rovixjs-internal/logger-pino` redaction keys (`password`, `authorization`, `cookie`)."
      ]
    },
    {
      "title": "`observability()` TypeScript Error (`exactOptionalPropertyTypes`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Missing explicit request generic when combining `createNodeHttpApplication` and `observability(manager)`.",
        "**Solution:** Pass `observability<{ readonly request: HttpRequest }>(manager)`."
      ]
    },
    {
      "title": "`getActiveSpan(ctx)` Returns `undefined`",
      "headingLevel": 3,
      "list": [
        "**Solution:** Pass `observability(...)` in `createNodeHttpApplication` options (without overriding with bare `options.handler`) so telemetry middleware wraps requests before route dispatch."
      ]
    },
    {
      "title": "High Memory Usage from Prometheus `/metrics`",
      "headingLevel": 3,
      "list": [
        "**Cause:** Using unbounded high-cardinality attributes (`userId`, full URL path with IDs, UUIDs) on `Counter` / `Histogram`.",
        "**Solution:** Restrict attributes to bounded enums (`method`, `route` pattern, `status_code`); RovixJS collapses overflow buckets once `maxCardinality` is reached, but avoiding dynamic attributes preserves clean metrics."
      ]
    },
    {
      "title": "Custom Classes Fail `erasableSyntaxOnly` Check (`TS1294`)",
      "headingLevel": 3,
      "list": [
        "**Cause:** Writing TypeScript constructor parameter properties such as `constructor(private readonly options: MyOptions)` instead of explicit class field declarations.",
        "**Diagnosis:** Running `tsc --noEmit` (with `\"erasableSyntaxOnly\": true`) or `node --experimental-strip-types` flags TS1294 on parameter property syntax.",
        "**Solution:** Declare fields explicitly on the class body (`private readonly options: MyOptions;` or `readonly #options: MyOptions;`) and assign them inside the constructor body. *(Note: Built-in `@rovixjs-internal/cli` templates, including `rovix generate guard --style class`, already emit explicit fields compliant with `erasableSyntaxOnly`.)*"
      ]
    },
    {
      "title": "Port Already In Use (`EADDRINUSE`) During Vitest Suites",
      "headingLevel": 3,
      "list": [
        "**Cause:** Tests hardcoded `port: 3000` instead of ephemeral port binding or failed to close apps cleanly in `afterEach`.",
        "**Solution:** Always pass `port: 0` in tests (`app.listen(0, \"127.0.0.1\")`) or test routes purely in-memory via `await app.handle(req)` and always call `await app.shutdown()` in `afterAll` / `finally`."
      ]
    },
    {
      "title": "Container Stops Prematurely Before Graceful Request Drain",
      "headingLevel": 3,
      "list": [
        "**Cause:** Kubernetes / Docker `SIGTERM` grace period is shorter than `shutdownTimeoutMs`, or process handler exits immediately via `process.exit(0)` before `await app.close(signal)` finishes.",
        "**Solution:** Set `shutdownTimeoutMs` safely inside your container orchestrator's `terminationGracePeriodSeconds` window and await `await app.close(signal)` before exiting cleanly."
      ]
    }
  ]
};

export default doc;
