# RovixJS Documentation Example Verification System

This document outlines the architecture, classification standards, execution model, and maintenance guidelines for the deterministic documentation code example verification subsystem in `rovixjs-website`.

---

## 1. Objective & Design Philosophy

Official documentation must be strictly trustworthy. Outdated snippets, broken imports, missing types, and invalid configurations degrade developer experience and erode trust.

The RovixJS Documentation Example Verification system enforces:
1. **Zero Silent Skips**: Every single code block published in the documentation is explicitly cataloged and tracked.
2. **Deterministic Offline Execution**: Tests rely entirely on pinned local dependencies and in-memory/mock fixtures without external network calls, real databases, or production credentials.
3. **Exact Source Attribution**: When compilation or execution fails, errors report the exact file, section, and line number in `src/shared/docs-data.ts`.
4. **Isolated Resource Management**: Temporary files and background servers use ephemeral ports (`port: 0`), isolated temporary directories (`os.tmpdir()`), and deterministic lifecycle cleanup (`server.close()`, `app.shutdown()`).

---

## 2. Example Discovery Mechanism

Documentation content is defined in `src/shared/docs-data.ts`. The discovery engine (`test/docs-verification/discovery.ts`) introspects the static document tree to identify all published code blocks:

- Scans all 13 documentation topics (`/docs/*`).
- Extracts code objects embedded within documentation sections.
- Reads `src/shared/docs-data.ts` line-by-line using regular expressions to map each code block's unique `id` to its exact declaration line (`docs-data.ts:line`).
- Sorts and indexes all examples into an immutable audit catalog.

---

## 3. Classification & Marking Standards

Every code example in `src/shared/docs-data.ts` implements the `DocSectionCode` interface:

```typescript
export type ExampleVerificationType =
  | "fixture"         // Part of an end-to-end integration fixture
  | "execute"         // Executable runtime snippet
  | "compile-only"    // Typechecked against RovixJS TypeScript definitions
  | "cli"             // Declarative project plan or CLI generator
  | "non-executable"; // Shell commands, Dockerfiles, YAML configs, Nginx presets

export interface DocSectionCode {
  readonly id: string;                              // Stable unique identifier (e.g., 'getting-started:app')
  readonly language: string;                        // 'typescript' | 'bash' | 'json' | 'yaml' | 'dockerfile'
  readonly filename?: string | undefined;           // Suggested virtual filename (e.g., 'src/app.ts')
  readonly executable: boolean;                     // true if intended for compilation or runtime execution
  readonly verificationType?: ExampleVerificationType;
  readonly verificationNotes?: string;              // Context and explanation of verification approach
  readonly content: string;                         // Raw code string
}
```

### Classification Categories:

| Verification Type | `executable` | Purpose & Execution Strategy |
| :--- | :---: | :--- |
| `fixture` | `true` | Full multi-file application projects executed end-to-end against live HTTP sockets with RFC 7807 problem details, graceful shutdown, and container DI validation. |
| `execute` | `true` | Isolated functional snippets that are compiled and run against `@rovixjs-internal/*` runtime APIs with assertions. |
| `compile-only` | `true` | Advanced type definitions, generic boundaries, or external database ORM adapters (e.g. Prisma client) that require vendor engines not bundled in website tests. Validated for strict type correctness. |
| `cli` | `true` | Declarative project creation plans (`npx create-rovixjs --plan`) executed inside isolated temporary scratch directories with atomic file cleanup. |
| `non-executable` | `false` | Declarative configuration files (`docker-compose.yml`, `nginx.conf`, `.env`) and terminal instructions (`curl`, `npm install`). Explicitly accounted for under the Zero-Silent-Skip policy. |

---

## 4. How Verification Works

The master verification runner (`test/test-docs-examples.mjs` -> `test/docs-verification/runner.ts`) executes in four sequential stages:

```text
[1. Symlink & Junction Setup]
       │ Ensures node_modules/@rovixjs points to node_modules/@rovixjs-internal
       ▼
[2. Discovery & Cataloging]
       │ Audits all 51 published code blocks and maps exact line numbers
       ▼
[3. Programmatic TypeScript Compilation]
       │ Compiles virtual multi-file projects using TypeScript 5.9.x compiler host
       ▼
[4. Runtime Execution Fixtures]
       │ Runs 8 isolated execution fixtures covering all required framework domains
       ▼
[5. Zero-Silent-Skip Policy Check]
       │ Verifies that every single cataloged example was either compiled, executed, or non-executable
```

### Compilation Architecture (`compiler.ts`):
- Implements an in-memory virtual `ts.CompilerHost`.
- Virtual multi-file projects (such as the 4-file Getting Started canonical app) resolve cross-file relative imports (`./features/greeting/greeting.feature.js`) without writing temporary files to disk.
- Reports diagnostic errors with precise virtual filename, line, column, and diagnostic code (`TSxxxx`).

### Runtime Fixture Architecture (`fixtures.ts`):
1. **Getting Started Canonical App**: Tests immutable configuration snapshot, domain feature registration, radix tree routing, HTTP lifecycle state machine, and graceful socket drain.
2. **Core Concepts & DI Container**: Tests branded tokens, constructor injection, class/factory/value/alias provider strategies, and singleton container isolation.
3. **HTTP & Radix Routing**: Tests parametric extraction (`:id`), multi-param routes, wildcard catch-alls (`*`), route groups, timing middleware, and automatic 404 handling.
4. **Validation & Request Body Parsing**: Tests Standard Schema v1 (`~standard`) validation, `getValidatedData()`, streaming JSON parsing, and prototype pollution defense.
5. **Security Suite**: Tests CIDR proxy trust matchers, security headers presets (HSTS, CSP nonces, X-Frame-Options), sliding window rate limiting (HTTP 429), and strict CORS origin negotiation.
6. **Error Handling & RFC 7807**: Tests typed `HttpError` hierarchy (`BadRequestError`, `NotFoundError`, `ConflictError`, `PayloadTooLargeError`), centralized problem details serialization, production stack trace masking, and logger callbacks.
7. **Database Integration**: Tests credential URL secret redaction (`:***@`), connection registry tracking, and diagnostic health check probes.
8. **CLI Project Plans**: Tests declarative JSON scaffolding generation, project structure validation, and atomic filesystem cleanup.

---

## 5. Running Verification Locally

### Run only documentation example verification:
```bash
npm run test:examples
# or
npm run verify:docs
```

### Run entire website test suite (all 7 suites including doc verification):
```bash
npm test
```

### Typecheck and build website:
```bash
npm run typecheck
npm run build
```

---

## 6. How to Add or Update Documentation Examples

When authoring or modifying code blocks in `src/shared/docs-data.ts`:

1. **Assign a Stable Identifier**:
   Ensure `id` follows the `<topic-slug>:<descriptor>` convention (e.g., `routing:wildcard-handlers`).
2. **Specify Verification Classification**:
   - For executable code, set `executable: true` and specify `verificationType: "fixture"` or `"execute"`.
   - For TypeScript-only code, set `executable: true` and `verificationType: "compile-only"`.
   - For shell/yaml/config, set `executable: false` and `verificationType: "non-executable"`.
3. **Write Idiomatic RovixJS Code**:
   - Use transport-neutral abstractions (`NodeHttpRequest`, `createRouter`, `defineFeature`).
   - Use branded typed tokens (`createToken<T>("TOKEN_NAME")`).
   - Use explicit ESM import specifiers with `.js` extensions (`import { App } from "./app.js";`).
   - Use Standard Schema v1 compliance for validation schemas.
4. **Update or Add Test Fixtures**:
   - If introducing a new executable API pattern, add an assertion in `test/docs-verification/fixtures.ts` or add the snippet to the virtual compiler project list in `test/docs-verification/runner.ts`.
5. **Run Verification**:
   Execute `npm run test:examples` to ensure all 51+ code blocks compile, execute, and pass assertions.

---

## 7. Known Limitations

1. **Vendor ORM Engines**: Full runtime connectivity for external vendor database drivers (e.g. real PostgreSQL or MongoDB instances) is mocked using `@rovixjs-internal/database`'s built-in `createMockDatabaseAdapter`. Real database network daemons are neither required nor permitted during website CI.
2. **Node.js Type Stripping Mode**: When running under Node.js native TypeScript stripping (`--experimental-strip-types`), TypeScript constructor parameter properties (`constructor(public readonly x: T)`) are not supported. Test fixtures and class declarations must explicitly declare class fields and assign them inside the constructor body.
3. **Single Monorepo Packaging**: Website packages are installed from `.packages/*.tgz` snapshots linked to `@rovixjs-internal/*`. Framework updates should be synchronized when new internal packages are packaged.
