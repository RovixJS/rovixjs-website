# CLI & Developer Tooling

**Framework Packages:** `create-rovixjs` (`0.0.0`, `private: true`), `@rovixjs-internal/cli` (`0.0.0`, `private: true`, binary `rovix`)
**Audience:** Backend Developers
**Level:** Beginner
**Prerequisites:** [Installation & Setup](../getting-started/INSTALLATION.md), [Package Identity & Status](../getting-started/PACKAGE_IDENTITY.md)
**Related Guides:** [Project Structure](../getting-started/PROJECT_STRUCTURE.md), [Testing Guide](../operations/TESTING.md)

---

## 1. Two-Tier CLI Architecture (`ADR-032`, `ADR-036`)

RovixJS cleanly separates project scaffolding from in-project code generation and diagnostics across two packages built exclusively on `node:*` standard library modules (`Node.js >= 18.3.0`):

1. **`create-rovixjs` (`packages/create-rovixjs`)**: Scaffolds brand-new projects safely using transactional parent-volume staging, flag/JSON-plan parsing, and package-manager execution.
2. **`@rovixjs-internal/cli` / `rovix` binary (`packages/cli`)**: Installed as a project `devDependency` providing application startup and builds (`rovix start`, `rovix build`), 8 code generators (`rovix generate`), static workspace inspection (`rovix inspect`), protocol handshake (`rovix protocol`), and offline read-only diagnostics (`rovix doctor`).

The CLI uses only Node.js built-in modules (`Node.js >= 18.3.0`) and never wraps ORM migration binaries (`ADR-031`, `ADR-032`, `ADR-038`).

---

## 2. Project Initializer: `create-rovixjs`

### Supported Options (`packages/create-rovixjs/src/args.ts`)

| Option | Short | Allowed Values | Notes |
| :--- | :--- | :--- | :--- |
| `--starter <type>` | `-s` | `minimal`, `database` | Base project architecture (default: `minimal`) |
| `--database <orm>` | `-d` | `prisma`, `drizzle`, `mongoose` | ORM/ODM when `--starter database` (`prisma` default with `-y`) |
| `--dialect <dialect>` | — | `postgresql`, `mysql`, `sqlite` | SQL dialect for `drizzle` and `prisma` (default: `postgresql`) |
| `--package-manager <pm>` | `-p` | `pnpm`, `npm`, `yarn` | Dependency installer & scripts |
| `--install` / `--skip-install` | `--no-install` | boolean | Run or skip dependency installation |
| `--git` / `--skip-git` | `--no-git` | boolean | Initialize Git or skip |
| `--plan <file.json>` | — | file path | Non-interactive declarative JSON scaffold plan |
| `--yes` | `-y` | boolean | Skip interactive prompts using defaults |
| `--dry-run` | — | boolean | Validate and print planned files without writing to disk |
| `--package-scope <scope>` | — | `@rovixjs`, `@rovixjs-internal` | Generated import scope (defaults to `@rovixjs-internal` unless `ROVIXJS_PUBLIC_PACKAGES=true`) |
| `--help` / `--version` | `-h`, `-v` | boolean | Print help text or version (`0.0.0`) |

*(Legacy flags such as `--template`, `--db`, or `--pm` do not exist and are rejected immediately.)*

### Declarative JSON Plan (`--plan`)

```json
{
  "projectName": "orders-api",
  "starter": "database",
  "database": "drizzle",
  "dialect": "postgresql",
  "packageManager": "pnpm",
  "installDependencies": false,
  "initializeGit": true,
  "packageScope": "@rovixjs-internal"
}
```
*(Note: `--plan` also accepts legacy `"initGit"` as an alias for `"initializeGit"`.)*

### Generated Starter Structures

#### Minimal Starter (`--starter minimal` — 15 Files)

```text
my-api/
├── .env.example
├── .gitignore
├── .prettierrc
├── package.json
├── README.md
├── tsconfig.json
├── vitest.config.ts
├── src/
│   ├── app.ts
│   ├── config.ts
│   ├── server.ts
│   └── features/
│       ├── greeting/
│       │   ├── greeting.feature.ts
│       │   └── greeting.test.ts
│       └── health/
│           ├── health.feature.ts
│           └── health.test.ts
└── tests/
    └── app.test.ts
```

#### Database Starters (`--starter database`)

All database starters share `src/server.ts`, `src/config.ts`, `src/app.ts`, `src/features/health/health.feature.ts`, `tests/app.test.ts`, and add ORM-specific integration:

| ORM (`--database`) | Generated Integration Files & Package Scripts | Token Helper |
| :--- | :--- | :--- |
| **`drizzle`** | `drizzle.config.ts`, `src/database/schema.ts`, `src/database/connection.ts`, `src/features/users/`, `db:generate`, `db:migrate`, `db:studio` | `getDrizzleToken()` from `@rovixjs-internal/db-drizzle` |
| **`prisma`** | `prisma/schema.prisma`, `src/database/prisma.ts`, `src/features/users/`, `db:generate`, `db:migrate`, `db:studio` | `getPrismaToken()` from `@rovixjs-internal/db-prisma` |
| **`mongoose`** | `src/database/connection.ts`, `src/database/models/user.model.ts`, `src/features/users/` *(no `db:*` CLI scripts generated)* | `getMongooseToken()` / `getMongooseModelToken()` from `@rovixjs-internal/db-mongoose` |

---

## 3. Developer CLI: `rovix` (`@rovixjs-internal/cli`)

Run via package manager exec (`pnpm exec rovix`, `npm exec -- rovix`, `yarn rovix`) or `npm run generate -- ...`:

### Top-Level Commands

| Command | Alias | Purpose |
| :--- | :--- | :--- |
| `rovix start [options]` | — | Start the application in development, watch (`--watch`), debug (`--debug`), or production (`--prod`) mode |
| `rovix build [options]` | — | Compile TypeScript source to `dist/` (or execute configured `rovix.buildScripts`) |
| `rovix generate <type> <name>` | `rovix g <type> <name>` | Scaffold typed feature, route, controller, service, repository, middleware, guard, or validator files |
| `rovix doctor` | — | Inspect dependencies, `tsconfig.json`, folder layout, `.env`, and Node version (read-only, offline) |
| `rovix inspect` | — | Statically scan workspace routes, features, DI tokens, and diagnostics without executing code |
| `rovix protocol` | — | Print CLI protocol handshake (`v1.0.0`) and supported commands/generators |
| `rovix help` | `--help`, `-h` | Display CLI help |
| `rovix version` | `--version`, `-v` | Print CLI version (`0.0.0`) |

*(Commands like `rovix generate module`, `rovix inspect:di`, `rovix dev`, or `rovix migrate` do **not** exist.)*

### Application Startup & Build (`rovix start`, `rovix build`)

Generated projects expose standard `package.json` scripts powered directly by `rovix`:

```json
{
  "scripts": {
    "build": "rovix build",
    "dev": "rovix start --watch",
    "generate": "rovix",
    "start": "rovix start",
    "start:debug": "rovix start --debug --watch",
    "start:dev": "rovix start --watch",
    "start:prod": "rovix start --prod",
    "test": "vitest run",
    "typecheck": "tsc --noEmit"
  }
}
```

```bash
# Development server with auto-restart on file changes
pnpm exec rovix start --watch

# Development server with Node.js debugger (loopback 127.0.0.1:9229 by default)
pnpm exec rovix start --debug --watch

# Override port and host
pnpm exec rovix start --port 4000 --host 0.0.0.0

# Production compilation and startup (sets NODE_ENV=production)
pnpm exec rovix build --clean
pnpm exec rovix start --prod
```

| Flag (`rovix start`) | Short | Description |
| :--- | :--- | :--- |
| `--watch` | `-w` | Watch source files and restart cleanly on changes |
| `--debug [port\|host:port]` | — | Enable Node.js inspector bound to `127.0.0.1:9229` by default |
| `--inspect [port\|host:port]` | — | Alias for `--debug` |
| `--inspect-brk [port\|host:port]` | — | Break on first line of application code |
| `--prod` | — | Execute compiled production bundle (`dist/...`) with `NODE_ENV=production` |
| `--port <number>` | `-p` | Set `PORT` environment variable (`0..65535`) |
| `--host <address>` | `-H` | Set `HOST` environment variable |
| `--entry <path>` | `-e` | Explicit entry file relative to project root |
| `--tsconfig <path>` | — | Custom TypeScript configuration file |
| `--cwd <path>` | — | Target project directory |

| Flag (`rovix build`) | Short | Description |
| :--- | :--- | :--- |
| `--clean` | — | Remove configured `outDir` before compiling |
| `--tsconfig <path>` | `-p` | Custom TypeScript configuration file |
| `--cwd <path>` | — | Target project directory |
| `--verbose` | — | Print build command details |

### Exact Supported Generator Types (`8` Types)

| Type | Aliases | Default Style | Output Path Pattern |
| :--- | :--- | :--- | :--- |
| `controller` | `c` | `class` | `src/features/<kebab-name>/<kebab-name>.controller.ts` |
| `route` | `rt` | `functional` | `src/features/<kebab-name>/<kebab-name>.route.ts` |
| `service` | `s` | `class` | `src/features/<kebab-name>/<kebab-name>.service.ts` |
| `repository` | `r`, `repo` | `class` | `src/features/<kebab-name>/<kebab-name>.repository.ts` |
| `middleware` | `m` | `functional` | `src/middleware/<kebab-name>.middleware.ts` |
| `guard` | *(no alias)* | `functional` | `src/guards/<kebab-name>.guard.ts` |
| `validator` | `v` | `functional` | `src/validators/<kebab-name>.validator.ts` |
| `feature` | `f` | `functional` | `src/features/<kebab-name>/<kebab-name>.feature.ts` |

### Generator Flags (`packages/cli/src/commands/generate.ts`)

- `--style, -s <functional|class>`: Choose functional factory vs plain class style.
- `--directory, -d <path>`: Override default destination directory.
- `--cwd <path>`: Target another project root directory.
- `--overwrite`: Allow overwriting existing files (conflicts abort safely otherwise).
- `--dry-run`: Preview generated files without modifying disk.
- `--package-scope <scope>`: Choose `@rovixjs` or `@rovixjs-internal` imports.
- `--help, -h`: Print generator usage.

```bash
rovix generate route orders
rovix g service billing --style functional
rovix g repository orders --style class --dry-run
rovix doctor --json
```

---

## 4. `rovix doctor` Diagnostics (`packages/cli/src/commands/doctor.ts`)

`rovix doctor` never modifies files or connects to remote registries. Supported flags are `--cwd <path>` and `--json` (there is no `--strict` flag). It verifies:

- Core dependencies (`core`, `node`, `router`) and single-scope consistency (`@rovixjs/*` vs `@rovixjs-internal/*`).
- Paired ORM adapters (`db-prisma`, `db-drizzle`, `db-mongoose`).
- Observability (`observability`), logging (`logger-pino`), `security`, and `validation` declarations.
- ESM `"type": "module"`, `tsconfig.json` `strict: true` and `"module": "NodeNext"`, `.env.example`, and Node.js `>= 18.3.0`.
- Exit code `0` when `errorCount === 0`, and `1` when any `[ERROR]` diagnostic occurs. Never reads or prints `.env` secrets.

---

## 5. Practical CLI Workflows & End-to-End Tutorial

### Workflow 1: Scaffold a Minimal Starter & Verify Health Probes

```bash
node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js my-api --starter minimal --skip-install --yes
cd my-api
# Install local tarballs or workspace links, then verify:
pnpm test
pnpm run dev
```

Verify `GET http://127.0.0.1:3000/health/live`, `GET http://127.0.0.1:3000/health/ready`, `GET http://127.0.0.1:3000/api/greeting`, and `POST http://127.0.0.1:3000/api/greeting`.

### Workflow 2: Scaffold a Database-Ready Starter (`--database drizzle`)

```bash
node /path/to/rovixjs/packages/create-rovixjs/bin/create-rovixjs.js my-drizzle-api \
  --starter database \
  --database drizzle \
  --dialect postgresql \
  --skip-install \
  --yes
cd my-drizzle-api
cp .env.example .env
# Generate & apply SQL migrations using native drizzle-kit scripts:
pnpm run db:generate
pnpm run db:migrate
```

### Workflow 3: Generate a Full `users` Feature with `rovix generate`

Run the generator commands inside your project to create validator, repository, service, guard, controller, and feature manifests with `--dry-run` safety first:

```bash
pnpm exec rovix generate validator create-user --style class
pnpm exec rovix generate repository users
pnpm exec rovix generate service users
pnpm exec rovix generate guard auth --style class
pnpm exec rovix generate controller users
pnpm exec rovix generate feature users
```

Wire the generated files cleanly with `static readonly inject` and explicit private fields (`erasableSyntaxOnly` safe):

**File:** `src/validators/create-user.validator.ts`

```ts
import type { ValidationResult, ValidationSchema } from "@rovixjs-internal/validation";

export interface CreateUserInput {
  readonly email: string;
  readonly name?: string | undefined;
}

export class CreateUserValidator implements ValidationSchema<unknown, CreateUserInput> {
  validate(value: unknown): ValidationResult<CreateUserInput> {
    if (typeof value !== "object" || value === null) {
      return {
        issues: [{ message: "Payload must be a non-null object.", path: [] }],
        success: false,
      };
    }

    const record = value as Record<string, unknown>;
    if (typeof record["email"] !== "string" || !record["email"].includes("@")) {
      return {
        issues: [{ message: "Field 'email' must be a valid email address.", path: ["email"] }],
        success: false,
      };
    }

    if (record["name"] !== undefined && typeof record["name"] !== "string") {
      return {
        issues: [{ message: "Field 'name' must be a string.", path: ["name"] }],
        success: false,
      };
    }

    return {
      data: {
        email: record["email"].trim(),
        name: record["name"],
      },
      success: true,
    };
  }
}
```

**File:** `src/guards/auth.guard.ts`

```ts
import { UnauthorizedError, type HttpMiddleware, type HttpResponse } from "@rovixjs-internal/http";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";

export interface AuthGuardOptions {
  readonly requiredRole?: string;
}

export class AuthGuard {
  readonly #options: AuthGuardOptions;

  constructor(options: AuthGuardOptions = {}) {
    this.#options = options;
  }

  readonly handle: HttpMiddleware<RouteContext<NodeHttpRequest>, HttpResponse> = async (
    context,
    next,
  ) => {
    const authHeader = context.request.headers["authorization"];
    if (typeof authHeader !== "string" || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedError("Missing or invalid authorization header.");
    }

    const token = authHeader.slice(7).trim();
    if (token.length === 0) {
      throw new UnauthorizedError("Bearer token must not be empty.");
    }

    if (this.#options.requiredRole !== undefined) {
      // Validate role claims against verified identity
    }

    return next();
  };
}
```

**File:** `src/features/users/users.repository.ts`

```ts
import type { CreateUserInput } from "../../validators/create-user.validator.js";

export interface UserEntity {
  readonly id: string;
  readonly email: string;
  readonly name?: string | undefined;
}

export class UsersRepository {
  readonly #records = new Map<string, UserEntity>();

  async findAll(): Promise<readonly UserEntity[]> {
    return Array.from(this.#records.values());
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.#records.get(id) ?? null;
  }

  async save(entity: CreateUserInput): Promise<UserEntity> {
    const created: UserEntity = { id: crypto.randomUUID(), ...entity };
    this.#records.set(created.id, created);
    return created;
  }
}
```

**File:** `src/features/users/users.service.ts`

```ts
import type { CreateUserInput } from "../../validators/create-user.validator.js";
import { UsersRepository } from "./users.repository.js";

export class UsersService {
  static readonly inject = [UsersRepository] as const;
  readonly #repository: UsersRepository;

  constructor(repository: UsersRepository) {
    this.#repository = repository;
  }

  findAll() {
    return this.#repository.findAll();
  }

  findById(id: string) {
    return this.#repository.findById(id);
  }

  create(data: CreateUserInput) {
    return this.#repository.save(data);
  }
}
```

**File:** `src/features/users/users.controller.ts`

```ts
import { NotFoundError, type HttpResponse } from "@rovixjs-internal/http";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { RouteContext } from "@rovixjs-internal/router";
import { getValidatedData } from "@rovixjs-internal/validation";
import type { CreateUserInput } from "../../validators/create-user.validator.js";
import { UsersService } from "./users.service.js";

export class UsersController {
  static readonly inject = [UsersService] as const;
  readonly #usersService: UsersService;

  constructor(usersService: UsersService) {
    this.#usersService = usersService;
  }

  async list(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
    return context.json({ users: await this.#usersService.findAll() });
  }

  async getById(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
    const id = context.params["id"] ?? "";
    const user = await this.#usersService.findById(id);
    if (!user) {
      throw new NotFoundError(`User "${id}" was not found.`);
    }
    return context.json({ user });
  }

  async create(context: RouteContext<NodeHttpRequest>): Promise<HttpResponse> {
    const { body } = getValidatedData<{ readonly body: CreateUserInput }>(context);
    return context.json({ user: await this.#usersService.create(body) }, 201);
  }
}
```

**File:** `src/features/users/users.feature.ts`

```ts
import { defineFeature } from "@rovixjs-internal/core";
import { createValidationMiddleware } from "@rovixjs-internal/validation";
import { AuthGuard } from "../../guards/auth.guard.js";
import { CreateUserValidator } from "../../validators/create-user.validator.js";
import { UsersController } from "./users.controller.js";
import { UsersRepository } from "./users.repository.js";
import { UsersService } from "./users.service.js";

const authGuard = new AuthGuard();

export const usersFeature = defineFeature({
  name: "users",
  providers: [UsersRepository, UsersService, UsersController],
  routes: {
    controller: UsersController,
    prefix: "/api/users",
    routes: {
      "GET /": "list",
      "GET /:id": "getById",
      "POST /": {
        action: "create",
        middleware: [
          authGuard.handle,
          createValidationMiddleware({ body: new CreateUserValidator() }),
        ],
      },
    },
  },
});
```

---

## 6. Security Input Guards, Troubleshooting & FAQ

`rovix generate` validates names before touching disk, rejecting path traversal (`../escape`), Windows reserved device names (`CON`, `PRN`, `AUX`), and overwriting existing files unless `--overwrite` is supplied.

| Symptom / Error | Cause | Solution |
| :--- | :--- | :--- |
| `Invalid project name: Project name must not contain path separators` | Passed `./apps/my-api` to `create-rovixjs` | Change into parent directory first (`cd apps`) or pass `--plan`. |
| `Target directory "..." exists and is not empty.` | Destination contains existing files | Use a new directory name; `create-rovixjs` refuses non-empty directories safely. |
| `Error: Unknown generator type "..."` | Unsupported generator (e.g., `module` or `dto`) | Run `rovix generate --help` for the 8 valid types. |
| `Mixed package scopes detected` in `rovix doctor` | Mixed `@rovixjs/*` and `@rovixjs-internal/*` deps | Align all packages in `package.json` to one scope. |
| `503 Service Unavailable` on `/health/ready` in Database Starter | Database daemon unreachable or `DATABASE_URL` invalid | Start DB engine, verify `.env`, and run schema migrations. |

---

## 7. Next Steps

- [CLI Code Generators (`rovix generate`)](./CLI_GENERATORS.md) — Compare all 8 functional vs. class code templates and work through 6 hands-on CLI tutorials.
- [CLI Doctor Diagnostics (`rovix doctor`)](./CLI_DOCTOR.md) — Inspect all 5 check categories, `--json` output schema, and CI checks.
- [Installation & Setup](../getting-started/INSTALLATION.md) — Review local tarball linking and `npm create --` flag forwarding.
- [Testing Guide](../operations/TESTING.md) — Test generated controllers and services cleanly with Vitest.
