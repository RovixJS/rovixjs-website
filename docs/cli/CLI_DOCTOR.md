# `rovix doctor` Project Health Diagnostics

**Section:** 11 — CLI & Tooling
**Command:** `npx rovix doctor [options]` (non-mutating, offline diagnostic inspector)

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
| **Runtime** | Node.js runtime version check and active package manager detection | Incompatible Node runtime version fails runtime check |

---

## Live Sample `--json` Report

Running `rovix doctor --cwd ./my-app --json` on a freshly scaffolded `create-rovixjs` project outputs:

```json
{
  "diagnostics": [
    {
      "category": "project",
      "file": ".../package.json",
      "message": "Identified project root at \".../sample-app\".",
      "status": "pass",
      "title": "Project Root Detection"
    },
    {
      "category": "project",
      "file": ".../package.json",
      "message": "RovixJS framework dependencies detected (scope: \"@rovixjs-internal\").",
      "status": "pass",
      "title": "RovixJS Project Verification"
    },
    {
      "category": "dependencies",
      "file": ".../package.json",
      "message": "Package scopes are consistent under \"@rovixjs-internal\".",
      "status": "pass",
      "title": "Package Scope Consistency"
    },
    {
      "category": "configuration",
      "file": ".../tsconfig.json",
      "message": "TypeScript compiler options enforce strict type safety ('strict': true).",
      "status": "pass",
      "title": "TypeScript Strictness"
    },
    {
      "category": "configuration",
      "file": ".../tsconfig.json",
      "message": "TypeScript module target is compatible with modern Node.js ESM (\"module\": \"NodeNext\").",
      "status": "pass",
      "title": "TypeScript Module Target"
    }
  ]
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
