# `rovix doctor` Project Health Diagnostics

**Section:** 11 — CLI & Tooling
**Command:** `pnpm exec rovix doctor [options]` (non-mutating, offline diagnostic inspector)

`rovix doctor` inspects a RovixJS project directory without mutating files or executing network requests, validating project layout, package dependency scopes, TypeScript configuration, environment templates, and Node.js runtime readiness.

---

## Command Usage & Options

```bash
rovix doctor [options]
```

| Flag | Purpose | Default |
| --- | --- | --- |
| `--cwd <path>` | Inspect target project directory instead of the current working directory | `process.cwd()` |
| `--json` | Emit machine-readable diagnostic report JSON to `stdout` | Human-readable terminal output |
| `--help`, `-h` | Display help summary | — |

---

## Diagnostic Categories

| Category | Verified Checks | Failure / Warning Conditions |
| --- | --- | --- |
| **`project`** | Project root `package.json` detection, RovixJS dependency presence, `tsconfig.json` presence | Missing `@rovixjs/*` or `@rovixjs-internal/*` deps triggers `error`; missing `tsconfig.json` triggers `warn` |
| **`dependencies`** | Required packages (`core`, `node`, `router`), scope consistency, observability/logger/security/validation declarations, `typescript` availability | Mixed `@rovixjs/*` + `@rovixjs-internal/*` scopes or missing runtime packages trigger `error` |
| **`configuration`** | `tsconfig.json` `strict: true`, `"module": "NodeNext"` ESM target, `.env.example` / `.env` presence | Missing `.env.example` or non-strict TypeScript triggers `warn` |
| **`structure`** | Standard `src/` directory, entrypoint (`server.ts`, `app.ts`, `index.ts`), and `src/features/` directory | Missing `src/` or entrypoint triggers `warn`; missing `src/features/` emits `info` |
| **`runtime`** | Node.js runtime version check (`>= 18.3.0`), active package manager detection, and TypeScript compiler availability | Incompatible Node runtime version fails runtime check |

---

## Live Sample `--json` Report

Running `rovix doctor --cwd ./my-app --json` on a freshly scaffolded `create-rovixjs` minimal project outputs the full `DoctorReport` object (`diagnostics` across all 5 categories plus summary counts and `isHealthy`):

```json
{
  "diagnostics": [
    {
      "category": "project",
      "file": ".../my-app/package.json",
      "message": "Identified project root at \".../my-app\".",
      "status": "pass",
      "title": "Project Root Detection"
    },
    {
      "category": "project",
      "file": ".../my-app/package.json",
      "message": "RovixJS framework dependencies detected (scope: \"@rovixjs-internal\").",
      "status": "pass",
      "title": "RovixJS Project Verification"
    },
    {
      "category": "project",
      "file": ".../my-app/tsconfig.json",
      "message": "Found tsconfig.json in project root.",
      "status": "pass",
      "title": "TypeScript Configuration File"
    },
    {
      "category": "dependencies",
      "file": ".../my-app/package.json",
      "message": "Required runtime package \"@rovixjs-internal/core\" is declared (^0.0.0).",
      "status": "pass",
      "title": "Dependency: @rovixjs-internal/core"
    },
    {
      "category": "dependencies",
      "file": ".../my-app/package.json",
      "message": "Required runtime package \"@rovixjs-internal/node\" is declared (^0.0.0).",
      "status": "pass",
      "title": "Dependency: @rovixjs-internal/node"
    },
    {
      "category": "dependencies",
      "file": ".../my-app/package.json",
      "message": "Required runtime package \"@rovixjs-internal/router\" is declared (^0.0.0).",
      "status": "pass",
      "title": "Dependency: @rovixjs-internal/router"
    },
    {
      "category": "dependencies",
      "file": ".../my-app/package.json",
      "message": "Package scopes are consistent under \"@rovixjs-internal\".",
      "status": "pass",
      "title": "Package Scope Consistency"
    },
    {
      "category": "dependencies",
      "file": ".../my-app/package.json",
      "message": "Observability package \"@rovixjs-internal/observability\" is declared (^0.0.0).",
      "status": "pass",
      "title": "Observability Foundation"
    },
    {
      "category": "dependencies",
      "file": ".../my-app/package.json",
      "message": "Official Pino logging package \"@rovixjs-internal/logger-pino\" is declared (^0.0.0).",
      "status": "pass",
      "title": "Pino Logger Integration"
    },
    {
      "category": "dependencies",
      "file": ".../my-app/package.json",
      "message": "Security and validation foundation packages are declared.",
      "status": "pass",
      "title": "Security and Validation"
    },
    {
      "category": "configuration",
      "file": ".../my-app/tsconfig.json",
      "message": "TypeScript compiler options enforce strict type safety ('strict': true).",
      "status": "pass",
      "title": "TypeScript Strictness"
    },
    {
      "category": "configuration",
      "file": ".../my-app/tsconfig.json",
      "message": "TypeScript module target is compatible with modern Node.js ESM (\"module\": \"NodeNext\").",
      "status": "pass",
      "title": "TypeScript Module Target"
    },
    {
      "category": "configuration",
      "file": ".../my-app/.env.example",
      "message": "Environment template '.env.example' is present.",
      "status": "pass",
      "title": "Environment Template"
    },
    {
      "category": "structure",
      "file": ".../my-app/src",
      "message": "Standard application source directory 'src/' exists.",
      "status": "pass",
      "title": "Source Directory"
    },
    {
      "category": "structure",
      "file": ".../my-app/src/server.ts",
      "message": "Recognized application entrypoint at \".../my-app/src/server.ts\".",
      "status": "pass",
      "title": "Application Entrypoint"
    },
    {
      "category": "structure",
      "file": ".../my-app/src/features",
      "message": "Feature-oriented modular directory 'src/features/' is present.",
      "status": "pass",
      "title": "Features Directory"
    },
    {
      "category": "runtime",
      "message": "Node.js runtime version v24.20.0 satisfies engine requirement (>= 18.3.0).",
      "status": "pass",
      "title": "Node.js Runtime Version"
    },
    {
      "category": "runtime",
      "message": "Active package manager detected: npm.",
      "status": "info",
      "title": "Package Manager"
    },
    {
      "category": "runtime",
      "message": "TypeScript compiler tooling is declared in project dependencies.",
      "status": "pass",
      "title": "TypeScript Compiler Availability"
    }
  ],
  "errorCount": 0,
  "infoCount": 1,
  "isHealthy": true,
  "passCount": 18,
  "projectRoot": ".../my-app",
  "warnCount": 0
}
```

---

## CI Usage & Common Caveats

1. **Zero Side Effects**: Safe to run in CI pipelines (`rovix doctor --json`) to catch accidental scope mixing or relaxed `tsconfig.json` flags before build steps run.
2. **Project Root Walk-Up Behavior**: If `--cwd` points to a non-existent directory or subdirectory without `package.json`, root detection walks upward to find the nearest ancestor `package.json`. Always verify the `"file"` field in diagnostics points to your intended repository!

---

## Next Steps

- Learn every code generator template in [CLI Code Generators](./CLI_GENERATORS.md).
- Review full CLI initialization options in [Scaffolding with `create-rovixjs`](./CLI_AND_GENERATORS.md).
