# RovixJS Documentation Sidebar Configuration

**Navigation Configuration Proposal**  
**Audience:** Website Frontend, Documentation Navigators, and CLI Documentation Browsers  

---

## Sidebar Tree Configuration

```json
[
  {
    "category": "Overview",
    "collapsible": false,
    "items": [
      {
        "title": "Documentation Overview",
        "slug": "overview",
        "path": "/docs/overview",
        "badge": "Start Here",
        "icon": "book-open"
      },
      {
        "title": "Architecture & Philosophy",
        "slug": "framework-comparison",
        "path": "/docs/framework-comparison",
        "badge": "Concepts",
        "icon": "cpu"
      }
    ]
  },
  {
    "category": "Getting Started",
    "collapsible": false,
    "items": [
      {
        "title": "Quickstart Guide",
        "slug": "getting-started",
        "path": "/docs/getting-started",
        "badge": "5 Min",
        "icon": "zap"
      },
      {
        "title": "Installation & Scaffolding",
        "slug": "installation",
        "path": "/docs/installation",
        "icon": "download"
      },
      {
        "title": "Project Structure & Anatomy",
        "slug": "project-structure",
        "path": "/docs/project-structure",
        "icon": "folder-tree"
      }
    ]
  },
  {
    "category": "Core Architecture",
    "collapsible": true,
    "items": [
      {
        "title": "Core Concepts & DI",
        "slug": "core-concepts",
        "path": "/docs/core-concepts",
        "badge": "Zero-Decorator",
        "icon": "layers"
      },
      {
        "title": "Application Lifecycle",
        "slug": "application-lifecycle",
        "path": "/docs/application-lifecycle",
        "icon": "activity"
      },
      {
        "title": "Configuration & Secrets",
        "slug": "configuration",
        "path": "/docs/configuration",
        "icon": "sliders"
      }
    ]
  },
  {
    "category": "HTTP & Request Handling",
    "collapsible": true,
    "items": [
      {
        "title": "HTTP Server & Radix Routing",
        "slug": "http-and-routing",
        "path": "/docs/http-and-routing",
        "badge": "< 5 µs",
        "icon": "git-branch"
      },
      {
        "title": "Body Parsing & Forms",
        "slug": "request-body-parsing",
        "path": "/docs/request-body-parsing",
        "icon": "file-text"
      },
      {
        "title": "Validation & Standard Schema",
        "slug": "validation",
        "path": "/docs/validation",
        "icon": "check-circle"
      }
    ]
  },
  {
    "category": "Security Suite",
    "collapsible": true,
    "items": [
      {
        "title": "Defense-in-Depth Security",
        "slug": "security",
        "path": "/docs/security",
        "badge": "OWASP",
        "icon": "shield"
      }
    ]
  },
  {
    "category": "Database Integrations",
    "collapsible": true,
    "items": [
      {
        "title": "Database Core & Registry",
        "slug": "database-integration",
        "path": "/docs/database-integration",
        "icon": "database"
      },
      {
        "title": "Drizzle ORM Guide",
        "slug": "drizzle-orm",
        "path": "/docs/drizzle-orm",
        "badge": "SQL",
        "icon": "code"
      },
      {
        "title": "Prisma ORM Guide",
        "slug": "prisma-orm",
        "path": "/docs/prisma-orm",
        "badge": "Schema",
        "icon": "triangle"
      },
      {
        "title": "Mongoose ODM Guide",
        "slug": "mongoose-odm",
        "path": "/docs/mongoose-odm",
        "badge": "MongoDB",
        "icon": "leaf"
      }
    ]
  },
  {
    "category": "Observability & Errors",
    "collapsible": true,
    "items": [
      {
        "title": "Logging & Error Handling",
        "slug": "logging-and-error-handling",
        "path": "/docs/logging-and-error-handling",
        "badge": "RFC 7807",
        "icon": "alert-triangle"
      },
      {
        "title": "Tracing & Prometheus Metrics",
        "slug": "observability",
        "path": "/docs/observability",
        "badge": "OpenTelemetry",
        "icon": "bar-chart-2"
      }
    ]
  },
  {
    "category": "Developer Tooling",
    "collapsible": true,
    "items": [
      {
        "title": "CLI & Generators",
        "slug": "cli",
        "path": "/docs/cli",
        "badge": "Tooling",
        "icon": "terminal"
      }
    ]
  },
  {
    "category": "Tutorials & Recipes",
    "collapsible": true,
    "items": [
      {
        "title": "Complete CRUD Tutorial",
        "slug": "crud-tutorial",
        "path": "/docs/crud-tutorial",
        "badge": "End-to-End",
        "icon": "compass"
      },
      {
        "title": "CRUD Architecture Patterns",
        "slug": "crud-patterns",
        "path": "/docs/crud-patterns",
        "icon": "box"
      }
    ]
  },
  {
    "category": "Operations & Reference",
    "collapsible": true,
    "items": [
      {
        "title": "Testing Guide",
        "slug": "testing",
        "path": "/docs/testing",
        "badge": "Vitest",
        "icon": "check-square"
      },
      {
        "title": "Production Deployment",
        "slug": "deployment",
        "path": "/docs/deployment",
        "badge": "Docker/PM2",
        "icon": "server"
      },
      {
        "title": "API Reference Index",
        "slug": "api-reference",
        "path": "/docs/api-reference",
        "badge": "Reference",
        "icon": "code"
      },
      {
        "title": "Troubleshooting & FAQs",
        "slug": "troubleshooting",
        "path": "/docs/troubleshooting",
        "icon": "help-circle"
      },
      {
        "title": "Contributing Guidelines",
        "slug": "contributing",
        "path": "/docs/contributing",
        "icon": "git-pull-request"
      }
    ]
  }
]
```

---

## Sequential Reading Navigation Path

For optimal sequential onboarding, the documentation follows this linear reading order:

1. `overview` → 2. `getting-started` → 3. `installation` → 4. `cli` → 5. `project-structure` → 6. `core-concepts` → 7. `application-lifecycle` → 8. `http-and-routing` → 9. `request-body-parsing` → 10. `validation` → 11. `configuration` → 12. `security` → 13. `database-integration` → 14. `drizzle-orm` → 15. `prisma-orm` → 16. `mongoose-odm` → 17. `crud-tutorial` → 18. `crud-patterns` → 19. `logging-and-error-handling` → 20. `observability` → 21. `testing` → 22. `deployment` → 23. `api-reference` → 24. `troubleshooting` → 25. `contributing`.
