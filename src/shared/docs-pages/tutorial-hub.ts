// AUTO-GENERATED from docs/tutorials/TUTORIAL_HUB.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "tutorial-hub",
  "title": "Practical Tutorial Hub",
  "section": "Tutorials",
  "description": "Progressive Beginner, Intermediate, and Advanced tutorial roadmap from Hello World to full multi-feature production REST services.",
  "keywords": [
    "tutorials",
    "curriculum",
    "beginner",
    "intermediate",
    "advanced",
    "projects"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "learning-roadmap",
      "text": "Learning Roadmap",
      "level": 2
    },
    {
      "id": "level-1-—-beginner-track",
      "text": "Level 1 — Beginner Track",
      "level": 3
    },
    {
      "id": "level-2-—-intermediate-track",
      "text": "Level 2 — Intermediate Track",
      "level": 3
    },
    {
      "id": "level-3-—-advanced-&-production-track",
      "text": "Level 3 — Advanced & Production Track",
      "level": 3
    },
    {
      "id": "how-to-run-every-tutorial-locally",
      "text": "How to Run Every Tutorial Locally",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "Learning Roadmap"
    },
    {
      "title": "Level 1 — Beginner Track",
      "headingLevel": 3,
      "text": "Build foundational confidence with HTTP handlers, middleware execution order, configuration, and in-memory CRUD:",
      "table": {
        "headers": [
          "Tutorial",
          "Focus Skills",
          "Style",
          "Link"
        ],
        "rows": [
          [
            "**1. First Steps & Hello World API**",
            "`createNodeHttpApplication`, routes, params, query, graceful shutdown",
            "Functional",
            "[Beginner Projects](/docs/beginner-projects)"
          ],
          [
            "**2. Middleware & Request Validation**",
            "Onion composition, guards, `validateRequest`, RFC 7807 `400` errors",
            "Functional",
            "[Beginner Projects](/docs/beginner-projects)"
          ],
          [
            "**3. Functional vs. Class Users API**",
            "Token DI, `defineFeature`, `defineController`, `static readonly inject`",
            "Both",
            "[Functional](/docs/functional-development) · [Class-Based](/docs/class-based-development)"
          ]
        ]
      }
    },
    {
      "title": "Level 2 — Intermediate Track",
      "headingLevel": 3,
      "text": "Connect real databases, implement access control, paginate cleanly, and handle domain transactions:",
      "table": {
        "headers": [
          "Tutorial",
          "Focus Skills",
          "Style",
          "Link"
        ],
        "rows": [
          [
            "**4. Feature-Structured In-Memory Users CRUD API**",
            "Feature boundaries, `HttpError` (`404`/`409`), swappable repository interface, integration assertions",
            "Class-Based",
            "[CRUD Tutorial](/docs/crud-tutorial)"
          ],
          [
            "**5. Authentication & RBAC Guards**",
            "Bearer token extraction, route-level role guards, `401`/`403` boundaries",
            "Functional",
            "[Authentication & RBAC](/docs/authentication-guide)"
          ],
          [
            "**6. Pagination, Filtering & Sorting**",
            "Offset & cursor pagination, validated query schemas",
            "Functional",
            "[Pagination Guide](/docs/pagination-guide)"
          ],
          [
            "**7. Database Error Translation**",
            "Mapping Postgres/Prisma/Mongoose constraint codes -> `ConflictError` (`409`)",
            "Shared",
            "[DB Error Translation](/docs/database-error-translation-guide)"
          ],
          [
            "**8. Multi-Feature E-Commerce Orders API**",
            "Feature boundaries (`catalog` + `orders`), transactional stock reservation",
            "Class-Based + DI",
            "[E-Commerce Orders Tutorial](/docs/ecommerce-api-tutorial)"
          ]
        ]
      }
    },
    {
      "title": "Level 3 — Advanced & Production Track",
      "headingLevel": 3,
      "text": "Harden services for Kubernetes, CI verification, metrics scraping, and zero-downtime deploys:",
      "table": {
        "headers": [
          "Tutorial",
          "Focus Skills",
          "Style",
          "Link"
        ],
        "rows": [
          [
            "**9. Production-Ready Modular API**",
            "Pino secret redaction, OpenTelemetry tracing, Prometheus `/metrics`, security preset, health probes, full E2E",
            "Hybrid",
            "[Production REST API](/docs/production-api-tutorial)"
          ],
          [
            "**10. CLI Codegen & Diagnostics Flow**",
            "Accelerating feature creation with `create-rovixjs`, `rovix generate`, `rovix doctor`",
            "Both",
            "[CLI Generators Guide](/docs/cli-generators)"
          ]
        ]
      }
    },
    {
      "title": "How to Run Every Tutorial Locally",
      "text": "Because workspace packages are currently pre-release (`@rovixjs-internal/*` at `0.0.0`, see [Package Identity](/docs/package-identity)), `create-rovixjs` is **not published to public npm yet**. Run it from your local monorepo checkout (or tarball `.packages` directory) with `--skip-install`, wire workspace/tarball dependencies, and install any optional peers needed by a tutorial (such as `pino` for Tutorial 9):",
      "code": {
        "id": "tutorial-hub-code-1",
        "language": "bash",
        "content": "node packages/create-rovixjs/bin/create-rovixjs.js tutorial-sandbox --starter minimal --package-manager pnpm --skip-install --yes\ncd tutorial-sandbox\n# Configure @rovixjs-internal/* tarball (.packages/*.tgz) or workspace resolutions in package.json, then:\npnpm install\n# Optional peer required by @rovixjs-internal/logger-pino (Tutorial 9 / Logging guide):\npnpm add pino",
        "executable": false,
        "verificationType": "cli",
        "verificationNotes": "Verified against live CLI parser, execution, and help output"
      }
    },
    {
      "text": "Then place each tutorial's files inside `src/`, compile with `npx tsc`, and run the emitted JavaScript (`node dist/src/...` with starter `\"rootDir\": \"./\"`, or `npx tsx src/...` directly in development). Every runnable code block and multi-file tutorial is continuously verified by `npm run verify:docs`."
    }
  ]
};

export default doc;
