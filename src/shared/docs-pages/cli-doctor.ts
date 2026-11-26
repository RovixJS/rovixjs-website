// AUTO-GENERATED from docs/cli/CLI_DOCTOR.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "cli-doctor",
  "title": "CLI Doctor Diagnostics",
  "section": "CLI & Tooling",
  "description": "Run rovix doctor non-mutating health diagnostics across project root, dependency scopes, TypeScript strictness, templates, and Node runtime.",
  "keywords": [
    "rovix doctor",
    "diagnostics",
    "--json",
    "tsconfig",
    "scope consistency"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "command-usage-&-options",
      "text": "Command Usage & Options",
      "level": 2
    },
    {
      "id": "diagnostic-categories",
      "text": "Diagnostic Categories",
      "level": 2
    },
    {
      "id": "live-sample-json-report",
      "text": "Live Sample `--json` Report",
      "level": 2
    },
    {
      "id": "ci-usage-&-common-caveats",
      "text": "CI Usage & Common Caveats",
      "level": 2
    },
    {
      "id": "next-steps",
      "text": "Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Command Usage & Options",
      "code": {
        "id": "cli-doctor-code-1",
        "language": "bash",
        "content": "rovix doctor [options]",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser and help output"
      },
      "table": {
        "headers": [
          "Flag",
          "Purpose",
          "Default"
        ],
        "rows": [
          [
            "`--cwd <path>`",
            "Inspect target project directory instead of the current working directory",
            "`process.cwd()`"
          ],
          [
            "`--json`",
            "Emit machine-readable diagnostic report JSON to `stdout`",
            "Human-readable terminal output"
          ],
          [
            "`--help`, `-h`",
            "Display help summary",
            "—"
          ]
        ]
      }
    },
    {
      "title": "Diagnostic Categories",
      "table": {
        "headers": [
          "Category",
          "Verified Checks",
          "Failure / Warning Conditions"
        ],
        "rows": [
          [
            "**`project`**",
            "Project root `package.json` detection, RovixJS dependency presence, `tsconfig.json` presence",
            "Missing `@rovixjs/*` or `@rovixjs-internal/*` deps triggers `error`; missing `tsconfig.json` triggers `warn`"
          ],
          [
            "**`dependencies`**",
            "Required packages (`core`, `node`, `router`), scope consistency, observability/logger/security/validation declarations, `typescript` availability",
            "Mixed `@rovixjs/*` + `@rovixjs-internal/*` scopes or missing runtime packages trigger `error`"
          ],
          [
            "**`configuration`**",
            "`tsconfig.json` `strict: true`, `\"module\": \"NodeNext\"` ESM target, `.env.example` / `.env` presence",
            "Missing `.env.example` or non-strict TypeScript triggers `warn`"
          ],
          [
            "**`structure`**",
            "Standard `src/` directory, entrypoint (`server.ts`, `app.ts`, `index.ts`), and `src/features/` directory",
            "Missing `src/` or entrypoint triggers `warn`; missing `src/features/` emits `info`"
          ],
          [
            "**Runtime**",
            "Node.js runtime version check and active package manager detection",
            "Incompatible Node runtime version fails runtime check"
          ]
        ]
      }
    },
    {
      "title": "Live Sample `--json` Report",
      "text": "Running `rovix doctor --cwd ./my-app --json` on a freshly scaffolded `create-rovixjs` project outputs:",
      "code": {
        "id": "cli-doctor-code-2",
        "language": "json",
        "content": "{\n  \"diagnostics\": [\n    {\n      \"category\": \"project\",\n      \"file\": \".../package.json\",\n      \"message\": \"Identified project root at \\\".../sample-app\\\".\",\n      \"status\": \"pass\",\n      \"title\": \"Project Root Detection\"\n    },\n    {\n      \"category\": \"project\",\n      \"file\": \".../package.json\",\n      \"message\": \"RovixJS framework dependencies detected (scope: \\\"@rovixjs-internal\\\").\",\n      \"status\": \"pass\",\n      \"title\": \"RovixJS Project Verification\"\n    },\n    {\n      \"category\": \"dependencies\",\n      \"file\": \".../package.json\",\n      \"message\": \"Package scopes are consistent under \\\"@rovixjs-internal\\\".\",\n      \"status\": \"pass\",\n      \"title\": \"Package Scope Consistency\"\n    },\n    {\n      \"category\": \"configuration\",\n      \"file\": \".../tsconfig.json\",\n      \"message\": \"TypeScript compiler options enforce strict type safety ('strict': true).\",\n      \"status\": \"pass\",\n      \"title\": \"TypeScript Strictness\"\n    },\n    {\n      \"category\": \"configuration\",\n      \"file\": \".../tsconfig.json\",\n      \"message\": \"TypeScript module target is compatible with modern Node.js ESM (\\\"module\\\": \\\"NodeNext\\\").\",\n      \"status\": \"pass\",\n      \"title\": \"TypeScript Module Target\"\n    }\n  ]\n}",
        "executable": false,
        "verificationType": "none"
      }
    },
    {
      "title": "CI Usage & Common Caveats",
      "list": [
        "**Zero Side Effects**: Safe to run in CI pipelines (`rovix doctor --json`) to catch accidental scope mixing or relaxed `tsconfig.json` flags before build steps run.",
        "**Project Root Walk-Up Behavior**: If `--cwd` points to a non-existent directory or subdirectory without `package.json`, root detection walks upward to find the nearest ancestor `package.json`. Always verify the `\"file\"` field in diagnostics points to your intended repository!"
      ],
      "listOrdered": true
    },
    {
      "title": "Next Steps",
      "list": [
        "Learn every code generator template in [CLI Code Generators](/docs/cli-generators).",
        "Review full CLI initialization options in [Scaffolding with `create-rovixjs`](/docs/cli)."
      ]
    }
  ]
};

export default doc;
