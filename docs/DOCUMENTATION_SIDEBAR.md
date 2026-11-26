# RovixJS Documentation Sidebar Structure

**Source Binding:** Matches [`src/shared/components/DocsSidebar.tsx`](../src/shared/components/DocsSidebar.tsx) (`SECTION_ORDER`) and [`src/shared/docs-index.ts`](../src/shared/docs-index.ts) (`ALL_DOCS_SUMMARY`) **1:1** (automatically checked by `test/verify-docs-audit.mjs` Gate 1).

| Order | Sidebar Section | Route (`/docs/:slug`) | Page Title | Source Markdown |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Getting Started | `/docs/overview` | Documentation Overview | [`getting-started/OVERVIEW.md`](./getting-started/OVERVIEW.md) |
| 2 | Getting Started | `/docs/package-identity` | Package Identity & Status | [`getting-started/PACKAGE_IDENTITY.md`](./getting-started/PACKAGE_IDENTITY.md) |
| 3 | Getting Started | `/docs/installation` | Installation & Setup | [`getting-started/INSTALLATION.md`](./getting-started/INSTALLATION.md) |
| 4 | Getting Started | `/docs/getting-started` | Getting Started | [`getting-started/QUICKSTART.md`](./getting-started/QUICKSTART.md) |
| 5 | Getting Started | `/docs/project-structure` | Project Structure | [`getting-started/PROJECT_STRUCTURE.md`](./getting-started/PROJECT_STRUCTURE.md) |
| 6 | Getting Started | `/docs/framework-comparison` | Framework Comparison | [`getting-started/FRAMEWORK_COMPARISON.md`](./getting-started/FRAMEWORK_COMPARISON.md) |
| 7 | Core Concepts | `/docs/core-concepts` | Core Concepts | [`core-concepts/DEPENDENCY_INJECTION.md`](./core-concepts/DEPENDENCY_INJECTION.md) |
| 8 | Core Concepts | `/docs/application-lifecycle` | Application Lifecycle | [`core-concepts/APPLICATION_LIFECYCLE.md`](./core-concepts/APPLICATION_LIFECYCLE.md) |
| 9 | Core Concepts | `/docs/configuration` | Configuration | [`core-concepts/CONFIGURATION.md`](./core-concepts/CONFIGURATION.md) |
| 10 | HTTP & Routing | `/docs/http-and-error-handling` | HTTP Contracts & Error Handling | [`http-routing/HTTP_AND_ERROR_HANDLING.md`](./http-routing/HTTP_AND_ERROR_HANDLING.md) |
| 11 | HTTP & Routing | `/docs/http-and-routing` | HTTP and Routing | [`http-routing/HTTP_AND_ROUTING.md`](./http-routing/HTTP_AND_ROUTING.md) |
| 12 | HTTP & Routing | `/docs/request-body-parsing` | Request Body Parsing | [`http-routing/REQUEST_BODY_PARSING.md`](./http-routing/REQUEST_BODY_PARSING.md) |
| 13 | Validation & Security | `/docs/validation` | Validation & Standard Schema | [`validation/VALIDATION.md`](./validation/VALIDATION.md) |
| 14 | Validation & Security | `/docs/security` | Security Suite | [`security/SECURITY.md`](./security/SECURITY.md) |
| 15 | Database | `/docs/database-integration` | Database Integration | [`database/DATABASE_INTEGRATION.md`](./database/DATABASE_INTEGRATION.md) |
| 16 | Database | `/docs/drizzle-orm` | Drizzle ORM Guide | [`database/DRIZZLE_ORM.md`](./database/DRIZZLE_ORM.md) |
| 17 | Database | `/docs/prisma-orm` | Prisma ORM Guide | [`database/PRISMA_ORM.md`](./database/PRISMA_ORM.md) |
| 18 | Database | `/docs/mongoose-odm` | Mongoose ODM Guide | [`database/MONGOOSE_ODM.md`](./database/MONGOOSE_ODM.md) |
| 19 | Observability | `/docs/logging-and-error-handling` | Logging and Error Handling | [`observability/LOGGING_AND_ERRORS.md`](./observability/LOGGING_AND_ERRORS.md) |
| 20 | Observability | `/docs/observability` | Observability, Tracing & Metrics | [`observability/OBSERVABILITY_METRICS.md`](./observability/OBSERVABILITY_METRICS.md) |
| 21 | CLI & Tooling | `/docs/cli` | CLI & Developer Tooling | [`cli/CLI_AND_GENERATORS.md`](./cli/CLI_AND_GENERATORS.md) |
| 22 | Tutorials | `/docs/crud-tutorial` | Complete Users CRUD Tutorial | [`tutorials/CRUD_TUTORIAL.md`](./tutorials/CRUD_TUTORIAL.md) |
| 23 | Tutorials | `/docs/crud-patterns` | CRUD Architecture & Patterns | [`tutorials/CRUD_PATTERNS.md`](./tutorials/CRUD_PATTERNS.md) |
| 24 | Tutorials | `/docs/authentication-guide` | Authentication & Auth Guards | [`tutorials/AUTHENTICATION_GUIDE.md`](./tutorials/AUTHENTICATION_GUIDE.md) |
| 25 | Tutorials | `/docs/pagination-guide` | Pagination, Sorting & Filtering | [`tutorials/PAGINATION_GUIDE.md`](./tutorials/PAGINATION_GUIDE.md) |
| 26 | Tutorials | `/docs/database-error-translation-guide` | Database Error Translation | [`tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md`](./tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md) |
| 27 | Operations | `/docs/testing` | Testing Guide | [`operations/TESTING.md`](./operations/TESTING.md) |
| 28 | Operations | `/docs/deployment` | Production Deployment | [`operations/DEPLOYMENT.md`](./operations/DEPLOYMENT.md) |
| 29 | Operations | `/docs/troubleshooting` | Troubleshooting Guide | [`operations/TROUBLESHOOTING.md`](./operations/TROUBLESHOOTING.md) |
| 30 | Operations | `/docs/contributing` | Contributing & Architecture | [`operations/CONTRIBUTING.md`](./operations/CONTRIBUTING.md) |
| 31 | API Reference | `/docs/api-reference` | API Reference | [`api-reference/API_REFERENCE.md`](./api-reference/API_REFERENCE.md) |
