# Documentation Sidebar Structure (Canonical 47-Page Map)

Matches `SECTION_ORDER` in `src/shared/components/DocsSidebar.tsx` and `DOCS_MANIFEST` in `scripts/sync-docs.mjs`.

1. **Introduction**
   - `overview` -> Overview & Docs Hub (`docs/getting-started/OVERVIEW.md`)
   - `architecture-internals` -> How RovixJS Works Internally (`docs/getting-started/ARCHITECTURE_INTERNALS.md`)
   - `framework-comparison` -> Framework Comparison (`docs/getting-started/FRAMEWORK_COMPARISON.md`)
   - `package-identity` -> Package Identity & Status (`docs/getting-started/PACKAGE_IDENTITY.md`)
2. **Getting Started**
   - `installation` -> Installation & Workspace Setup (`docs/getting-started/INSTALLATION.md`)
   - `getting-started` -> Getting Started (`docs/getting-started/QUICKSTART.md`)
   - `project-structure` -> Project Structure (`docs/getting-started/PROJECT_STRUCTURE.md`)
3. **Core Concepts**
   - `core-concepts` -> Dependency Injection & Features (`docs/core-concepts/DEPENDENCY_INJECTION.md`)
   - `application-lifecycle` -> Application Lifecycle (`docs/core-concepts/APPLICATION_LIFECYCLE.md`)
   - `configuration` -> Configuration & Secrets (`docs/core-concepts/CONFIGURATION.md`)
4. **Programming Styles**
   - `functional-development` -> Functional Development (Track A) (`docs/programming-styles/FUNCTIONAL_DEVELOPMENT.md`)
   - `class-based-development` -> Class-Based Development (Track B) (`docs/programming-styles/CLASS_BASED_DEVELOPMENT.md`)
   - `choosing-styles` -> Choosing Functional vs Class (Track C) (`docs/programming-styles/CHOOSING_STYLES.md`)
5. **HTTP & Routing**
   - `http-and-routing` -> HTTP & Routing (`docs/http-routing/HTTP_AND_ROUTING.md`)
   - `http-and-error-handling` -> HTTP Contracts & Error Handling (`docs/http-routing/HTTP_AND_ERROR_HANDLING.md`)
   - `request-body-parsing` -> Request Body & Multipart Parsing (`docs/http-routing/REQUEST_BODY_PARSING.md`)
6. **Validation & Security**
   - `validation` -> Validation & Standard Schema (`docs/validation/VALIDATION.md`)
   - `security` -> Security Suite (`docs/security/SECURITY.md`)
7. **Database**
   - `database-integration` -> Database Integration (`docs/database/DATABASE_INTEGRATION.md`)
   - `drizzle-orm` -> Drizzle ORM Integration (`docs/database/DRIZZLE_ORM.md`)
   - `prisma-orm` -> Prisma ORM Integration (`docs/database/PRISMA_ORM.md`)
   - `mongoose-odm` -> Mongoose ODM Integration (`docs/database/MONGOOSE_ODM.md`)
8. **Observability**
   - `logging-and-error-handling` -> Structured Pino Logging (`docs/observability/LOGGING_AND_ERRORS.md`)
   - `observability` -> Observability, Tracing & Metrics (`docs/observability/OBSERVABILITY_METRICS.md`)
9. **CLI & Tooling**
   - `cli` -> Scaffolding with create-rovixjs (`docs/cli/CLI_AND_GENERATORS.md`)
   - `cli-generators` -> CLI Code Generators (`docs/cli/CLI_GENERATORS.md`)
   - `cli-doctor` -> CLI Doctor Diagnostics (`docs/cli/CLI_DOCTOR.md`)
10. **Tutorials**
    - `tutorial-hub` -> Practical Tutorial Hub (`docs/tutorials/TUTORIAL_HUB.md`)
    - `beginner-projects` -> Beginner Progressive Projects (`docs/tutorials/BEGINNER_PROJECTS.md`)
    - `crud-tutorial` -> Complete Users CRUD Tutorial (`docs/tutorials/CRUD_TUTORIAL.md`)
    - `crud-patterns` -> CRUD Architecture Quick Patterns (`docs/tutorials/CRUD_PATTERNS.md`)
    - `authentication-guide` -> Authentication & RBAC Guide (`docs/tutorials/AUTHENTICATION_GUIDE.md`)
    - `pagination-guide` -> Pagination & Filtering Guide (`docs/tutorials/PAGINATION_GUIDE.md`)
    - `database-error-translation-guide` -> Database Error Translation (`docs/tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md`)
    - `ecommerce-api-tutorial` -> E-Commerce Orders API Tutorial (`docs/tutorials/ECOMMERCE_API_TUTORIAL.md`)
    - `production-api-tutorial` -> Production-Ready REST API (`docs/tutorials/PRODUCTION_API_TUTORIAL.md`)
11. **Operations**
    - `testing` -> Testing Guide (`docs/operations/TESTING.md`)
    - `deployment` -> Production Deployment (`docs/operations/DEPLOYMENT.md`)
    - `troubleshooting` -> Troubleshooting & FAQ (`docs/operations/TROUBLESHOOTING.md`)
    - `contributing` -> Contributing & Governance (`docs/operations/CONTRIBUTING.md`)
12. **API Reference**
    - `api-reference` -> API Reference (`docs/api-reference/API_REFERENCE.md`)
    - `api-core` -> Core Kernel & DI (`docs/api-reference/API_CORE.md`)
    - `api-http-router` -> HTTP, Router & Node (`docs/api-reference/API_HTTP_ROUTER.md`)
    - `api-validation-security` -> Validation & Security (`docs/api-reference/API_VALIDATION_SECURITY.md`)
    - `api-database` -> Database & ORMs (`docs/api-reference/API_DATABASE.md`)
    - `api-observability-logging` -> Logging & Observability (`docs/api-reference/API_OBSERVABILITY_LOGGING.md`)
    - `api-cli` -> CLI & Initializer (`docs/api-reference/API_CLI.md`)
