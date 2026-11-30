// AUTO-GENERATED from docs/cli/CLI_AND_GENERATORS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "cli",
  "title": "CLI & Developer Tooling",
  "section": "CLI & Tooling",
  "description": "create-rovixjs project initializer, 8 rovix code generators (route, controller, service, repository, middleware, guard, validator, feature), and rovix doctor.",
  "keywords": [
    "cli",
    "create-rovixjs",
    "rovix",
    "generate",
    "doctor",
    "scaffolding"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-two-tier-cli-architecture-adr-032-adr-036",
      "text": "1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)",
      "level": 2
    },
    {
      "id": "2-project-initializer-create-rovixjs",
      "text": "2. Project Initializer: `create-rovixjs`",
      "level": 2
    },
    {
      "id": "supported-options-packagescreate-rovixjssrcargsts",
      "text": "Supported Options (`packages/create-rovixjs/src/args.ts`)",
      "level": 3
    },
    {
      "id": "declarative-json-plan-plan",
      "text": "Declarative JSON Plan (`--plan`)",
      "level": 3
    },
    {
      "id": "generated-starter-structures",
      "text": "Generated Starter Structures",
      "level": 3
    },
    {
      "id": "3-developer-cli-rovix-@rovixjs-internalcli",
      "text": "3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)",
      "level": 2
    },
    {
      "id": "top-level-commands",
      "text": "Top-Level Commands",
      "level": 3
    },
    {
      "id": "application-startup-&-build-rovix-start-rovix-build",
      "text": "Application Startup & Build (`rovix start`, `rovix build`)",
      "level": 3
    },
    {
      "id": "exact-supported-generator-types-8-types",
      "text": "Exact Supported Generator Types (`8` Types)",
      "level": 3
    },
    {
      "id": "generator-flags-packagesclisrccommandsgeneratets",
      "text": "Generator Flags (`packages/cli/src/commands/generate.ts`)",
      "level": 3
    },
    {
      "id": "4-rovix-doctor-diagnostics-packagesclisrccommandsdoctorts",
      "text": "4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)",
      "level": 2
    },
    {
      "id": "5-practical-cli-workflows-&-end-to-end-tutorial",
      "text": "5. Practical CLI Workflows & End-to-End Tutorial",
      "level": 2
    },
    {
      "id": "workflow-1-scaffold-a-minimal-starter-&-verify-health-probes",
      "text": "Workflow 1: Scaffold a Minimal Starter & Verify Health Probes",
      "level": 3
    },
    {
      "id": "workflow-2-scaffold-a-database-ready-starter-database-drizzle",
      "text": "Workflow 2: Scaffold a Database-Ready Starter (`--database drizzle`)",
      "level": 3
    },
    {
      "id": "workflow-3-generate-a-full-users-feature-with-rovix-generate",
      "text": "Workflow 3: Generate a Full `users` Feature with `rovix generate`",
      "level": 3
    },
    {
      "id": "6-security-input-guards-troubleshooting-&-faq",
      "text": "6. Security Input Guards, Troubleshooting & FAQ",
      "level": 2
    },
    {
      "id": "7-next-steps",
      "text": "7. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)",
      "text": "RovixJS cleanly separates project scaffolding from in-project code generation and diagnostics across two packages built exclusively on `node:*` standard library modules (`Node.js >= 18.3.0`):",
      "list": [
        "**`create-rovixjs` (`packages/create-rovixjs`)**: Scaffolds brand-new projects safely using transactional parent-volume staging, flag/JSON-plan parsing, and package-manager execution.",
        "**`@rovixjs-internal/cli` / `rovix` binary (`packages/cli`)**: Installed as a project `devDependency` providing application startup and builds (`rovix start`, `rovix build`), 8 code generators (`rovix generate`), static workspace inspection (`rovix inspect`), protocol handshake (`rovix protocol`), and offline read-only diagnostics (`rovix doctor`)."
      ],
      "listOrdered": true
    },
    {
      "text": "The CLI uses only Node.js built-in modules (`Node.js >= 18.3.0`) and never wraps ORM migration binaries (`ADR-031`, `ADR-032`, `ADR-038`)."
    },
    {
      "title": "2. Project Initializer: `create-rovixjs`"
    },
    {
      "title": "Supported Options (`packages/create-rovixjs/src/args.ts`)",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Option",
          "Short",
          "Allowed Values",
          "Notes"
        ],
        "rows": [
          [
            "`--starter <type>`",
            "`-s`",
            "`minimal`, `database`",
            "Base project architecture (default: `minimal`)"
          ],
          [
            "`--database <orm>`",
            "`-d`",
            "`prisma`, `drizzle`, `mongoose`",
            "ORM/ODM when `--starter database` (`prisma` default with `-y`)"
          ],
          [
            "`--dialect <dialect>`",
            "—",
            "`postgresql`, `mysql`, `sqlite`",
            "SQL dialect for `drizzle` and `prisma` (default: `postgresql`)"
          ],
          [
            "`--package-manager <pm>`",
            "`-p`",
            "`pnpm`, `npm`, `yarn`",
            "Dependency installer & scripts"
          ],
          [
            "`--install` / `--skip-install`",
            "`--no-install`",
            "boolean",
            "Run or skip dependency installation"
          ],
          [
            "`--git` / `--skip-git`",
            "`--no-git`",
            "boolean",
            "Initialize Git or skip"
          ],
          [
            "`--plan <file.json>`",
            "—",
            "file path",
            "Non-interactive declarative JSON scaffold plan"
          ],
          [
            "`--yes`",
            "`-y`",
            "boolean",
            "Skip interactive prompts using defaults"
          ],
          [
            "`--dry-run`",
            "—",
            "boolean",
            "Validate and print planned files without writing to disk"
          ],
          [
            "`--package-scope <scope>`",
            "—",
            "`@rovixjs`, `@rovixjs-internal`",
            "Generated import scope (defaults to `@rovixjs-internal` unless `ROVIXJS_PUBLIC_PACKAGES=true`)"
          ],
          [
            "`--help` / `--version`",
            "`-h`, `-v`",
            "boolean",
            "Print help text or version (`0.0.0`)"
          ]
        ]
      }
    },
    {
      "text": "*(Legacy flags such as `--template`, `--db`, or `--pm` do not exist and are rejected immediately.)*"
    },
    {
      "title": "Declarative JSON Plan (`--plan`)",
      "headingLevel": 3,
      "code": {
        "id": "cli-code-1",
        "language": "json",
        "content": "{\n  \"projectName\": \"orders-api\",\n  \"starter\": \"database\",\n  \"database\": \"drizzle\",\n  \"dialect\": \"postgresql\",\n  \"packageManager\": \"pnpm\",\n  \"installDependencies\": false,\n  \"initializeGit\": true,\n  \"packageScope\": \"@rovixjs-internal\"\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "json-config",
        "verificationNotes": "JSON configuration validated via JSON.parse"
      }
    },
    {
      "text": "*(Note: `--plan` also accepts legacy `\"initGit\"` as an alias for `\"initializeGit\"`.)*"
    },
    {
      "title": "Generated Starter Structures",
      "headingLevel": 3
    },
    {
      "title": "Minimal Starter (`--starter minimal` — 15 Files)",
      "headingLevel": 4,
      "code": {
        "id": "cli-code-2",
        "language": "text",
        "content": "my-api/\n├── .env.example\n├── .gitignore\n├── .prettierrc\n├── package.json\n├── README.md\n├── tsconfig.json\n├── vitest.config.ts\n├── src/\n│   ├── app.ts\n│   ├── config.ts\n│   ├── server.ts\n│   └── features/\n│       ├── greeting/\n│       │   ├── greeting.feature.ts\n│       │   └── greeting.test.ts\n│       └── health/\n│           ├── health.feature.ts\n│           └── health.test.ts\n└── tests/\n    └── app.test.ts",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Database Starters (`--starter database`)",
      "headingLevel": 4,
      "text": "All database starters share `src/server.ts`, `src/config.ts`, `src/app.ts`, `src/features/health/health.feature.ts`, `tests/app.test.ts`, and add ORM-specific integration:",
      "table": {
        "headers": [
          "ORM (`--database`)",
          "Generated Integration Files & Package Scripts",
          "Token Helper"
        ],
        "rows": [
          [
            "**`drizzle`**",
            "`drizzle.config.ts`, `src/database/schema.ts`, `src/database/connection.ts`, `src/features/users/`, `db:generate`, `db:migrate`, `db:studio`",
            "`getDrizzleToken()` from `@rovixjs-internal/db-drizzle`"
          ],
          [
            "**`prisma`**",
            "`prisma/schema.prisma`, `src/database/prisma.ts`, `src/features/users/`, `db:generate`, `db:migrate`, `db:studio`",
            "`getPrismaToken()` from `@rovixjs-internal/db-prisma`"
          ],
          [
            "**`mongoose`**",
            "`src/database/connection.ts`, `src/database/models/user.model.ts`, `src/features/users/` *(no `db:*` CLI scripts generated)*",
            "`getMongooseToken()` / `getMongooseModelToken()` from `@rovixjs-internal/db-mongoose`"
          ]
        ]
      }
    },
    {
      "title": "3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)",
      "text": "Run via package manager exec (`pnpm exec rovix`, `npm exec -- rovix`, `yarn rovix`) or `npm run generate -- ...`:"
    },
    {
      "title": "Top-Level Commands",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Command",
          "Alias",
          "Purpose"
        ],
        "rows": [
          [
            "`rovix start [options]`",
            "—",
            "Start the application in development, watch (`--watch`), debug (`--debug`), or production (`--prod`) mode"
          ],
          [
            "`rovix build [options]`",
            "—",
            "Compile TypeScript source to `dist/` (or execute configured `rovix.buildScripts`)"
          ],
          [
            "`rovix generate <type> <name>`",
            "`rovix g <type> <name>`",
            "Scaffold typed feature, route, controller, service, repository, middleware, guard, or validator files"
          ],
          [
            "`rovix doctor`",
            "—",
            "Inspect dependencies, `tsconfig.json`, folder layout, `.env`, and Node version (read-only, offline)"
          ],
          [
            "`rovix inspect`",
            "—",
            "Statically scan workspace routes, features, DI tokens, and diagnostics without executing code"
          ],
          [
            "`rovix protocol`",
            "—",
            "Print CLI protocol handshake (`v1.0.0`) and supported commands/generators"
          ],
          [
            "`rovix help`",
            "`--help`, `-h`",
            "Display CLI help"
          ],
          [
            "`rovix version`",
            "`--version`, `-v`",
            "Print CLI version (`0.0.0`)"
          ]
        ]
      }
    },
    {
      "text": "*(Commands like `rovix generate module`, `rovix inspect:di`, `rovix dev`, or `rovix migrate` do **not** exist.)*"
    },
    {
      "title": "Application Startup & Build (`rovix start`, `rovix build`)",
      "headingLevel": 3,
      "text": "Generated projects expose standard `package.json` scripts powered directly by `rovix`:",
      "code": {
        "id": "cli-code-3",
        "language": "json",
        "content": "{\n  \"scripts\": {\n    \"build\": \"rovix build\",\n    \"dev\": \"rovix start --watch\",\n    \"generate\": \"rovix\",\n    \"start\": \"rovix start\",\n    \"start:debug\": \"rovix start --debug --watch\",\n    \"start:dev\": \"rovix start --watch\",\n    \"start:prod\": \"rovix start --prod\",\n    \"test\": \"vitest run\",\n    \"typecheck\": \"tsc --noEmit\"\n  }\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "json-config",
        "verificationNotes": "JSON configuration validated via JSON.parse"
      }
    },
    {
      "code": {
        "id": "cli-code-4",
        "language": "bash",
        "content": "# Development server with auto-restart on file changes\npnpm exec rovix start --watch\n\n# Development server with Node.js debugger (loopback 127.0.0.1:9229 by default)\npnpm exec rovix start --debug --watch\n\n# Override port and host\npnpm exec rovix start --port 4000 --host 0.0.0.0\n\n# Production compilation and startup (sets NODE_ENV=production)\npnpm exec rovix build --clean\npnpm exec rovix start --prod",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      },
      "table": {
        "headers": [
          "Flag (`rovix start`)",
          "Short",
          "Description"
        ],
        "rows": [
          [
            "`--watch`",
            "`-w`",
            "Watch source files and restart cleanly on changes"
          ],
          [
            "`--debug [port|host:port]`",
            "—",
            "Enable Node.js inspector bound to `127.0.0.1:9229` by default"
          ],
          [
            "`--inspect [port|host:port]`",
            "—",
            "Alias for `--debug`"
          ],
          [
            "`--inspect-brk [port|host:port]`",
            "—",
            "Break on first line of application code"
          ],
          [
            "`--prod`",
            "—",
            "Execute compiled production bundle (`dist/...`) with `NODE_ENV=production`"
          ],
          [
            "`--port <number>`",
            "`-p`",
            "Set `PORT` environment variable (`0..65535`)"
          ],
          [
            "`--host <address>`",
            "`-H`",
            "Set `HOST` environment variable"
          ],
          [
            "`--entry <path>`",
            "`-e`",
            "Explicit entry file relative to project root"
          ],
          [
            "`--tsconfig <path>`",
            "—",
            "Custom TypeScript configuration file"
          ],
          [
            "`--cwd <path>`",
            "—",
            "Target project directory"
          ]
        ]
      }
    },
    {
      "table": {
        "headers": [
          "Flag (`rovix build`)",
          "Short",
          "Description"
        ],
        "rows": [
          [
            "`--clean`",
            "—",
            "Remove configured `outDir` before compiling"
          ],
          [
            "`--tsconfig <path>`",
            "`-p`",
            "Custom TypeScript configuration file"
          ],
          [
            "`--cwd <path>`",
            "—",
            "Target project directory"
          ],
          [
            "`--verbose`",
            "—",
            "Print build command details"
          ]
        ]
      }
    },
    {
      "title": "Exact Supported Generator Types (`8` Types)",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Type",
          "Aliases",
          "Default Style",
          "Output Path Pattern"
        ],
        "rows": [
          [
            "`controller`",
            "`c`",
            "`class`",
            "`src/features/<kebab-name>/<kebab-name>.controller.ts`"
          ],
          [
            "`route`",
            "`rt`",
            "`functional`",
            "`src/features/<kebab-name>/<kebab-name>.route.ts`"
          ],
          [
            "`service`",
            "`s`",
            "`class`",
            "`src/features/<kebab-name>/<kebab-name>.service.ts`"
          ],
          [
            "`repository`",
            "`r`, `repo`",
            "`class`",
            "`src/features/<kebab-name>/<kebab-name>.repository.ts`"
          ],
          [
            "`middleware`",
            "`m`",
            "`functional`",
            "`src/middleware/<kebab-name>.middleware.ts`"
          ],
          [
            "`guard`",
            "*(no alias)*",
            "`functional`",
            "`src/guards/<kebab-name>.guard.ts`"
          ],
          [
            "`validator`",
            "`v`",
            "`functional`",
            "`src/validators/<kebab-name>.validator.ts`"
          ],
          [
            "`feature`",
            "`f`",
            "`functional`",
            "`src/features/<kebab-name>/<kebab-name>.feature.ts`"
          ]
        ]
      }
    },
    {
      "title": "Generator Flags (`packages/cli/src/commands/generate.ts`)",
      "headingLevel": 3,
      "list": [
        "`--style, -s <functional|class>`: Choose functional factory vs plain class style.",
        "`--directory, -d <path>`: Override default destination directory.",
        "`--cwd <path>`: Target another project root directory.",
        "`--overwrite`: Allow overwriting existing files (conflicts abort safely otherwise).",
        "`--dry-run`: Preview generated files without modifying disk.",
        "`--package-scope <scope>`: Choose `@rovixjs` or `@rovixjs-internal` imports.",
        "`--help, -h`: Print generator usage."
      ],
      "code": {
        "id": "cli-code-5",
        "language": "bash",
        "content": "rovix generate route orders\nrovix g service billing --style functional\nrovix g repository orders --style class --dry-run\nrovix doctor --json",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "title": "4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)",
      "text": "`rovix doctor` never modifies files or connects to remote registries. Supported flags are `--cwd <path>` and `--json` (there is no `--strict` flag). It verifies:",
      "list": [
        "Core dependencies (`core`, `node`, `router`) and single-scope consistency (`@rovixjs/*` vs `@rovixjs-internal/*`).",
        "Paired ORM adapters (`db-prisma`, `db-drizzle`, `db-mongoose`).",
        "Observability (`observability`), logging (`logger-pino`), `security`, and `validation` declarations.",
        "ESM `\"type\": \"module\"`, `tsconfig.json` `strict: true` and `\"module\": \"NodeNext\"`, `.env.example`, and Node.js `>= 18.3.0`.",
        "Exit code `0` when `errorCount === 0`, and `1` when any `[ERROR]` diagnostic occurs. Never reads or prints `.env` secrets."
      ]
    },
    {
      "title": "5. Practical CLI Workflows & End-to-End Tutorial"
    },
    {
      "title": "Workflow 1: Scaffold a Minimal Starter & Verify Health Probes",
      "headingLevel": 3,
      "code": {
        "id": "cli-code-6",
        "language": "bash",
        "content": "node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js my-api --starter minimal --skip-install --yes\ncd my-api\n# Install local tarballs or workspace links, then verify:\npnpm test\npnpm run dev",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "text": "Verify `GET http://127.0.0.1:3000/health/live`, `GET http://127.0.0.1:3000/health/ready`, `GET http://127.0.0.1:3000/api/greeting`, and `POST http://127.0.0.1:3000/api/greeting`."
    },
    {
      "title": "Workflow 2: Scaffold a Database-Ready Starter (`--database drizzle`)",
      "headingLevel": 3,
      "code": {
        "id": "cli-code-7",
        "language": "bash",
        "content": "node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js my-drizzle-api \\\n  --starter database \\\n  --database drizzle \\\n  --dialect postgresql \\\n  --skip-install \\\n  --yes\ncd my-drizzle-api\ncp .env.example .env\n# Generate & apply SQL migrations using native drizzle-kit scripts:\npnpm run db:generate\npnpm run db:migrate",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "title": "Workflow 3: Generate a Full `users` Feature with `rovix generate`",
      "headingLevel": 3,
      "text": "Run the generator commands inside your project to create validator, repository, service, guard, controller, and feature manifests with `--dry-run` safety first:",
      "code": {
        "id": "cli-code-8",
        "language": "bash",
        "content": "pnpm exec rovix generate validator create-user --style class\npnpm exec rovix generate repository users\npnpm exec rovix generate service users\npnpm exec rovix generate guard auth --style class\npnpm exec rovix generate controller users\npnpm exec rovix generate feature users",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "text": "Wire the generated files cleanly with `static readonly inject` and explicit private fields (`erasableSyntaxOnly` safe):"
    },
    {
      "text": "**File:** `src/validators/create-user.validator.ts`",
      "code": {
        "id": "cli-code-9",
        "language": "typescript",
        "filename": "src/validators/create-user.validator.ts",
        "content": "import type { ValidationResult, ValidationSchema } from \"@rovixjs-internal/validation\";\n\nexport interface CreateUserInput {\n  readonly email: string;\n  readonly name?: string | undefined;\n}\n\nexport class CreateUserValidator implements ValidationSchema<unknown, CreateUserInput> {\n  validate(value: unknown): ValidationResult<CreateUserInput> {\n    if (typeof value !== \"object\" || value === null) {\n      return {\n        issues: [{ message: \"Payload must be a non-null object.\", path: [] }],\n        success: false,\n      };\n    }\n\n    const record = value as Record<string, unknown>;\n    if (typeof record[\"email\"] !== \"string\" || !record[\"email\"].includes(\"@\")) {\n      return {\n        issues: [{ message: \"Field 'email' must be a valid email address.\", path: [\"email\"] }],\n        success: false,\n      };\n    }\n\n    if (record[\"name\"] !== undefined && typeof record[\"name\"] !== \"string\") {\n      return {\n        issues: [{ message: \"Field 'name' must be a string.\", path: [\"name\"] }],\n        success: false,\n      };\n    }\n\n    return {\n      data: {\n        email: record[\"email\"].trim(),\n        name: record[\"name\"],\n      },\n      success: true,\n    };\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/guards/auth.guard.ts`",
      "code": {
        "id": "cli-code-10",
        "language": "typescript",
        "filename": "src/guards/auth.guard.ts",
        "content": "import { UnauthorizedError, type HttpMiddleware, type HttpResponse } from \"@rovixjs-internal/http\";\nimport type { NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\n\nexport interface AuthGuardOptions {\n  readonly requiredRole?: string;\n}\n\nexport class AuthGuard {\n  readonly #options: AuthGuardOptions;\n\n  constructor(options: AuthGuardOptions = {}) {\n    this.#options = options;\n  }\n\n  readonly handle: HttpMiddleware<RouteContext<NodeHttpRequest>, HttpResponse> = async (\n    context,\n    next,\n  ) => {\n    const authHeader = context.request.headers[\"authorization\"];\n    if (typeof authHeader !== \"string\" || !authHeader.startsWith(\"Bearer \")) {\n      throw new UnauthorizedError(\"Missing or invalid authorization header.\");\n    }\n\n    const token = authHeader.slice(7).trim();\n    if (token.length === 0) {\n      throw new UnauthorizedError(\"Bearer token must not be empty.\");\n    }\n\n    if (this.#options.requiredRole !== undefined) {\n      // Validate role claims against verified identity\n    }\n\n    return next();\n  };\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/features/users/users.repository.ts`",
      "code": {
        "id": "cli-code-11",
        "language": "typescript",
        "filename": "src/features/users/users.repository.ts",
        "content": "import type { CreateUserInput } from \"../../validators/create-user.validator.js\";\n\nexport interface UserEntity {\n  readonly id: string;\n  readonly email: string;\n  readonly name?: string | undefined;\n}\n\nexport class UsersRepository {\n  readonly #records = new Map<string, UserEntity>();\n\n  async findAll(): Promise<readonly UserEntity[]> {\n    return Array.from(this.#records.values());\n  }\n\n  async findById(id: string): Promise<UserEntity | null> {\n    return this.#records.get(id) ?? null;\n  }\n\n  async save(entity: CreateUserInput): Promise<UserEntity> {\n    const created: UserEntity = { id: crypto.randomUUID(), ...entity };\n    this.#records.set(created.id, created);\n    return created;\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/features/users/users.service.ts`",
      "code": {
        "id": "cli-code-12",
        "language": "typescript",
        "filename": "src/features/users/users.service.ts",
        "content": "import type { CreateUserInput } from \"../../validators/create-user.validator.js\";\nimport { UsersRepository } from \"./users.repository.js\";\n\nexport class UsersService {\n  static readonly inject = [UsersRepository] as const;\n  readonly #repository: UsersRepository;\n\n  constructor(repository: UsersRepository) {\n    this.#repository = repository;\n  }\n\n  findAll() {\n    return this.#repository.findAll();\n  }\n\n  findById(id: string) {\n    return this.#repository.findById(id);\n  }\n\n  create(data: CreateUserInput) {\n    return this.#repository.save(data);\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/features/users/users.controller.ts`",
      "code": {
        "id": "cli-code-13",
        "language": "typescript",
        "filename": "src/features/users/users.controller.ts",
        "content": "import { NotFoundError, type HttpResponse } from \"@rovixjs-internal/http\";\nimport type { NodeHttpRequest } from \"@rovixjs-internal/node\";\nimport type { RouteContext } from \"@rovixjs-internal/router\";\nimport { getValidatedData } from \"@rovixjs-internal/validation\";\nimport type { CreateUserInput } from \"../../validators/create-user.validator.js\";\nimport { UsersService } from \"./users.service.js\";\n\nexport class UsersController {\n  static readonly inject = [UsersService] as const;\n  readonly #usersService: UsersService;\n\n  constructor(usersService: UsersService) {\n    this.#usersService = usersService;\n  }\n\n  async list(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {\n    return context.json({ users: await this.#usersService.findAll() });\n  }\n\n  async getById(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {\n    const id = context.params[\"id\"] ?? \"\";\n    const user = await this.#usersService.findById(id);\n    if (!user) {\n      throw new NotFoundError(`User \"${id}\" was not found.`);\n    }\n    return context.json({ user });\n  }\n\n  async create(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {\n    const { body } = getValidatedData<{ readonly body: CreateUserInput }>(context);\n    return context.json({ user: await this.#usersService.create(body) }, 201);\n  }\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**File:** `src/features/users/users.feature.ts`",
      "code": {
        "id": "cli-code-14",
        "language": "typescript",
        "filename": "src/features/users/users.feature.ts",
        "content": "import { defineFeature } from \"@rovixjs-internal/core\";\nimport { createValidationMiddleware } from \"@rovixjs-internal/validation\";\nimport { AuthGuard } from \"../../guards/auth.guard.js\";\nimport { CreateUserValidator } from \"../../validators/create-user.validator.js\";\nimport { UsersController } from \"./users.controller.js\";\nimport { UsersRepository } from \"./users.repository.js\";\nimport { UsersService } from \"./users.service.js\";\n\nconst authGuard = new AuthGuard();\n\nexport const usersFeature = defineFeature({\n  name: \"users\",\n  providers: [UsersRepository, UsersService, UsersController],\n  routes: {\n    controller: UsersController,\n    prefix: \"/api/users\",\n    routes: {\n      \"GET /\": \"list\",\n      \"GET /:id\": \"getById\",\n      \"POST /\": {\n        action: \"create\",\n        middleware: [\n          authGuard.handle,\n          createValidationMiddleware({ body: new CreateUserValidator() }),\n        ],\n      },\n    },\n  },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "6. Security Input Guards, Troubleshooting & FAQ",
      "text": "`rovix generate` validates names before touching disk, rejecting path traversal (`../escape`), Windows reserved device names (`CON`, `PRN`, `AUX`), and overwriting existing files unless `--overwrite` is supplied.",
      "table": {
        "headers": [
          "Symptom / Error",
          "Cause",
          "Solution"
        ],
        "rows": [
          [
            "`Invalid project name: Project name must not contain path separators`",
            "Passed `./apps/my-api` to `create-rovixjs`",
            "Change into parent directory first (`cd apps`) or pass `--plan`."
          ],
          [
            "`Target directory \"...\" exists and is not empty.`",
            "Destination contains existing files",
            "Use a new directory name; `create-rovixjs` refuses non-empty directories safely."
          ],
          [
            "`Error: Unknown generator type \"...\"`",
            "Unsupported generator (e.g., `module` or `dto`)",
            "Run `rovix generate --help` for the 8 valid types."
          ],
          [
            "`Mixed package scopes detected` in `rovix doctor`",
            "Mixed `@rovixjs/*` and `@rovixjs-internal/*` deps",
            "Align all packages in `package.json` to one scope."
          ],
          [
            "`503 Service Unavailable` on `/health/ready` in Database Starter",
            "Database daemon unreachable or `DATABASE_URL` invalid",
            "Start DB engine, verify `.env`, and run schema migrations."
          ]
        ]
      }
    },
    {
      "title": "7. Next Steps",
      "list": [
        "[CLI Code Generators (`rovix generate`)](/docs/cli-generators) — Compare all 8 functional vs. class code templates and work through 6 hands-on CLI tutorials.",
        "[CLI Doctor Diagnostics (`rovix doctor`)](/docs/cli-doctor) — Inspect all 5 check categories, `--json` output schema, and CI checks.",
        "[Installation & Setup](/docs/installation) — Review local tarball linking and `npm create --` flag forwarding.",
        "[Testing Guide](/docs/testing) — Test generated controllers and services cleanly with Vitest."
      ]
    }
  ]
};

export default doc;
