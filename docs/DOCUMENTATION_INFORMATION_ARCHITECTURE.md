# RovixJS Documentation Information Architecture (IA)

**Framework:** RovixJS (High-Performance Node.js Backend Framework)  
**Architect:** Documentation Information Architect & Senior Technical Writer  
**Design Reference:** Inspired by the hierarchical organization and pedagogical clarity of NestJS documentation, adapted to RovixJS's unique zero-decorator, pure ESM, high-performance architecture.

---

## 1. Vision & Architectural Principles

The RovixJS documentation system is structured to guide developers seamlessly through three stages of mastery:

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             LEARNER JOURNEY                                      │
├──────────────────────┬─────────────────────────────┬─────────────────────────────┤
│ 1. Foundations       │ 2. Core Engineering         │ 3. Production Mastery       │
│ • What is RovixJS?   │ • Dependency Injection      │ • Security Hardening        │
│ • 5-minute Quickstart│ • Radix Routing & Middleware│ • Observability & Tracing   │
│ • Project Structure  │ • Database & ORM Adapters   │ • Docker & Kubernetes       │
│ • Starter Scaffolding│ • Standard Schema Validation│ • Performance Benchmarks    │
└──────────────────────┴─────────────────────────────┴─────────────────────────────┘
```

### Core Documentation Principles:
1. **Zero-Decorator Mental Model**: Explicitly teach constructor-based metadata (`static readonly inject = [...] as const`) and branded tokens (`createToken<T>`) as first-class paradigms, contrasting with legacy reflection-based frameworks.
2. **Pedagogical Progression**: Move from zero-configuration minimal HTTP endpoints to modular multi-feature enterprise domain services with databases and tests.
3. **Verified Executable Truth**: Every code example must compile (`tsc --noEmit`) and run against real framework packages.
4. **Authentic Terminology**: Never copy NestJS conventions (e.g. `@Injectable()`, `@Module()`, `@Controller()`, `NestFactory`). Use genuine RovixJS constructs (`createApplication()`, `defineFeature()`, `defineController()`, `createRouter()`, `createToken()`).

---

## 2. Information Taxonomy & Sidebar Structure

The documentation is organized into 10 cohesive topical sections:

```
ROVIXJS DOCUMENTATION
├── 1. Overview & Orientation
│   ├── Documentation Overview (/docs/overview)
│   └── Framework Comparison & Architecture Philosophy (/docs/framework-comparison)
│
├── 2. Getting Started
│   ├── Quickstart Guide (/docs/getting-started)
│   ├── Installation & Scaffolding (/docs/installation)
│   └── Project Anatomy & Directory Structure (/docs/project-structure)
│
├── 3. Core Architecture
│   ├── Core Concepts: Tokens, Providers & DI (/docs/core-concepts)
│   ├── Application Lifecycle & State Engine (/docs/application-lifecycle)
│   └── Configuration Management & Redaction (/docs/configuration)
│
├── 4. HTTP & Request Processing
│   ├── HTTP Engine, Radix Router & Controllers (/docs/http-and-routing)
│   ├── Request Body Parsing, Multipart & Limits (/docs/request-body-parsing)
│   └── Validation & Standard Schema v1 (/docs/validation)
│
├── 5. Security & Protection
│   └── Defense-in-Depth Security Suite (/docs/security)
│
├── 6. Database & ORM Integrations
│   ├── Database Core & Multi-Connection Registry (/docs/database-integration)
│   ├── Drizzle ORM Guide (/docs/drizzle-orm)
│   ├── Prisma ORM Guide (/docs/prisma-orm)
│   └── Mongoose ODM Guide (/docs/mongoose-odm)
│
├── 7. Observability, Logging & Errors
│   ├── Logging & RFC 7807 Error Handling (/docs/logging-and-error-handling)
│   └── Distributed Tracing & Prometheus Metrics (/docs/observability)
│
├── 8. Developer Tooling & CLI
│   └── Developer CLI & Code Generators (/docs/cli)
│
├── 9. Tutorials & Architecture Patterns
│   ├── Complete Users CRUD Tutorial (/docs/crud-tutorial)
│   └── CRUD Architecture & Clean Code Patterns (/docs/crud-patterns)
│
└── 10. Operations & Governance
    ├── Testing Guide & Best Practices (/docs/testing)
    ├── Production Deployment, Docker & PM2 (/docs/deployment)
    ├── API Reference (/docs/api-reference)
    ├── Troubleshooting & FAQ (/docs/troubleshooting)
    └── Contributing to Documentation (/docs/contributing)
```

---

## 3. Page Structure Standard (The "12-Section Format")

Every documentation article adheres to a consistent, predictable structure:

1. **Header & Badges**: Page title, target audience, reading time, prerequisites, verification badge.
2. **Overview**: High-level definition of the capability.
3. **Why It Exists**: Real-world backend problems solved by this feature.
4. **How It Works Internally**: Visual architecture or lifecycle diagram showing inner mechanics.
5. **Core Concepts & Terminology**: Technical terms defined simply before deep usage.
6. **Getting Started**: The minimal viable working example with imports and configuration.
7. **Complete Practical Examples**: Realistic, fully executable code blocks (e.g. services, controllers, handlers).
8. **Configuration & Options**: Exhaustive options tables with types and defaults.
9. **Advanced Capabilities**: Complex scenarios (scoping, overrides, streaming, transactions).
10. **Best Practices**: Architectural dos and don'ts from senior engineers.
11. **Common Mistakes & Troubleshooting**: Pitfalls, error codes, and verified resolutions.
12. **Related Documentation**: Deep links to upstream and downstream guides.

---

## 4. Navigation & Cross-Linking Strategy

To prevent knowledge dead-ends, every page contains:
- **Upstream Link**: Concepts required before reading this topic.
- **Downstream Link**: Natural next steps in the learning path.
- **Related Articles**: Lateral connections (e.g. Drizzle ORM links to Database Registry, CRUD Tutorial, and Configuration).
- **On This Page (TOC)**: Right-hand sidebar jumping directly to H2/H3 headings.
