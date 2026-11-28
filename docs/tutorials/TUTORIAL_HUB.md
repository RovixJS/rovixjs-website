# RovixJS Practical Tutorial Hub

**Section:** 14 — Complete Practical Tutorial System
**Curriculum Design:** Progressive **Beginner -> Intermediate -> Advanced** tracks with runnable, compile-verified code, request/response test checks, and interactive progress tracking.

Every tutorial in this system includes:
- Clear **prerequisites**, **learning objectives**, and **estimated completion time**
- Exact **directory tree** and **architecture decisions**
- **Complete working source files** using real `@rovixjs-internal/*` contracts
- **Verified request/response tests** and **common mistakes**

---

## Learning Roadmap

### Level 1 — Beginner Track
Build foundational confidence with HTTP handlers, middleware execution order, configuration, and in-memory CRUD:

| Tutorial | Focus Skills | Style | Link |
| --- | --- | --- | --- |
| **1. First Steps & Hello World API** | `createNodeHttpApplication`, routes, params, query, graceful shutdown | Functional | [Beginner Projects](./BEGINNER_PROJECTS.md) |
| **2. Middleware & Request Validation** | Onion composition, guards, `validateRequest`, RFC 7807 `400` errors | Functional | [Beginner Projects](./BEGINNER_PROJECTS.md) |
| **3. Functional vs. Class Users API** | Token DI, `defineFeature`, `defineController`, `static readonly inject` | Both | [Functional](../programming-styles/FUNCTIONAL_DEVELOPMENT.md) · [Class-Based](../programming-styles/CLASS_BASED_DEVELOPMENT.md) |

### Level 2 — Intermediate Track
Connect real databases, implement access control, paginate cleanly, and handle domain transactions:

| Tutorial | Focus Skills | Style | Link |
| --- | --- | --- | --- |
| **4. Feature-Structured In-Memory Users CRUD API** | Feature boundaries, `HttpError` (`404`/`409`), swappable repository interface, integration assertions | Class-Based | [CRUD Tutorial](./CRUD_TUTORIAL.md) |
| **5. Authentication & RBAC Guards** | Bearer token extraction, route-level role guards, `401`/`403` boundaries | Functional | [Authentication & RBAC](./AUTHENTICATION_GUIDE.md) |
| **6. Pagination, Filtering & Sorting** | Offset & cursor pagination, validated query schemas | Functional | [Pagination Guide](./PAGINATION_GUIDE.md) |
| **7. Database Error Translation** | Mapping Postgres/Prisma/Mongoose constraint codes -> `ConflictError` (`409`) | Shared | [DB Error Translation](./DATABASE_ERROR_TRANSLATION_GUIDE.md) |
| **8. Multi-Feature E-Commerce Orders API** | Feature boundaries (`catalog` + `orders`), transactional stock reservation | Class-Based + DI | [E-Commerce Orders Tutorial](./ECOMMERCE_API_TUTORIAL.md) |

### Level 3 — Advanced & Production Track
Harden services for Kubernetes, CI verification, metrics scraping, and zero-downtime deploys:

| Tutorial | Focus Skills | Style | Link |
| --- | --- | --- | --- |
| **9. Production-Ready Modular API** | Pino secret redaction, OpenTelemetry tracing, Prometheus `/metrics`, security preset, health probes, full E2E | Hybrid | [Production REST API](./PRODUCTION_API_TUTORIAL.md) |
| **10. CLI Codegen & Diagnostics Flow** | Accelerating feature creation with `create-rovixjs`, `rovix generate`, `rovix doctor` | Both | [CLI Generators Guide](../cli/CLI_GENERATORS.md) |

---

## How to Run Every Tutorial Locally

Because workspace packages are currently pre-release (`@rovixjs-internal/*` at `0.0.0`, see [Package Identity](../getting-started/PACKAGE_IDENTITY.md)), `create-rovixjs` is **not published to public npm yet**. Run it from your local monorepo checkout (or tarball `.packages` directory) with `--skip-install`, wire workspace/tarball dependencies, and install any optional peers needed by a tutorial (such as `pino` for Tutorial 9):

```bash
node packages/create-rovixjs/bin/create-rovixjs.js tutorial-sandbox --starter minimal --package-manager pnpm --skip-install --yes
cd tutorial-sandbox
# Configure @rovixjs-internal/* tarball (.packages/*.tgz) or workspace resolutions in package.json, then:
pnpm install
# Optional peer required by @rovixjs-internal/logger-pino (Tutorial 9 / Logging guide):
pnpm add pino
```

Then place each tutorial's files inside `src/`, compile with `npx tsc`, and run the emitted JavaScript (`node dist/src/...` with starter `"rootDir": "./"`, or `npx tsx src/...` directly in development). Every runnable code block and multi-file tutorial is continuously verified by `npm run verify:docs`.
