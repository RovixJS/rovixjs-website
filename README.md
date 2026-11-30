# RovixJS Website — Phase 01

The official developer website and documentation portal for **RovixJS** — the native, high-performance Node.js application framework.

Built strictly on the **native RovixJS framework** (`@rovixjs-internal/*`), **React 19**, **React Router 7 Data Mode**, **Tailwind CSS v4**, and **`react-ssr-seo-toolkit`**. Zero fake servers, zero Express, and zero alternative backend frameworks.

---

## Architecture & Technology Stack

- **Runtime & Engine:** Node.js (v20+ / v24) with native ECMAScript Modules (ESM) and NodeNext resolution.
- **Backend Transport:** Native `@rovixjs-internal/node` HTTP server (`createNodeHttpServer`) and dual radix router (`createRouter`).
- **Dependency Injection:** Zero-decorator constructor dependency injection with type-safe tokens (`@rovixjs-internal/core`).
- **Security Suite:** Defense-in-depth security (`@rovixjs-internal/security`) with per-request cryptographic CSP nonces, sliding-window rate limiters, CIDR proxy trust compilation, and traversal-proof static asset delivery.
- **UI & Rendering:** React 19 SSR with synchronous `renderToString` and browser hydration via `hydrateRoot`.
- **Client Routing:** React Router 7 Data Mode with isomorphic route loaders (`createBrowserRouter` / `createStaticHandler`).
- **SEO & Metadata:** Native integration with `react-ssr-seo-toolkit` (`SEOHead`, `createSEOConfig`, JSON-LD structured schemas).
- **Styling:** Tailwind CSS v4 ahead-of-time compiled via `@tailwindcss/vite`.
- **Bundler:** Dual Vite configuration (`vite.config.client.ts` and `vite.config.server.ts`).

---

## Quick Start

### 1. Prerequisites

- **Node.js**: `>= 20.10.0` (Verified on Node.js `v24.20.0`)
- **Package Manager**: `npm >= 10.0.0` or `pnpm >= 9.0.0`

### 2. Dependency Installation

The framework packages are provided as pre-packed tarballs in `.packages/`:

```bash
npm install
```

### 3. Type Checking

Validate TypeScript in strict mode:

```bash
npm run typecheck
```

### 4. Running Development Server

Builds client/server bundles via the official `rovix` CLI and starts the RovixJS server on `http://127.0.0.1:3000` with watch mode:

```bash
pnpm run start:dev
# or: npm run dev
# or directly: pnpm exec rovix start --watch
```

### 5. Production Build & Startup

```bash
# Compile client assets and server bundle via rovix build
pnpm run build

# Start the production server via rovix start --prod
pnpm run start:prod
```

Custom port and host can be passed directly or via environment variables:

```bash
pnpm exec rovix start --prod --port 8080 --host 0.0.0.0
```

---

## Automated Verification Suite

Run the complete 4-tier automated test suite:

```bash
npm test
```

### Test Coverage Breakdown

1. **Unit Security & Path Traversal Suite** (`test/test-unit-security.mjs`)
   - Null-byte detection (`\0`, `%00`).
   - Windows backslash injection (`\`, `%5c`).
   - Lexical and canonical realpath containment checks.
   - Raw and encoded traversal sequence blocking (`..`, `%2e%2e`).
   - Directory escaping and symlink escape defenses.
2. **Fetch/RovixJS Request-Response Bridge Suite** (`test/test-bridge.mjs`)
   - Socket IP resolution and CIDR proxy trust verification.
   - Stripping spoofed `X-Forwarded-*` headers on untrusted connections.
   - Host header validation against CRLF and injection attacks.
   - Socket disconnection and `AbortSignal` propagation.
   - Multiple `Set-Cookie` header array preservation.
   - RFC 9110 Section 9.3.2 compliance: HEAD method returns zero body bytes on socket while preserving exact headers.
   - Status 204 No Content and 304 Not Modified empty body enforcement.
3. **React 19 & React Router 7 Hydration Suite** (`test/test-hydration.mjs`)
   - Server-side `StaticRouterProvider` markup generation (`hydrate={false}`).
   - Double-JSON serialized hydration payload injection into `<body>` outside `<div id="root">`.
   - Browser hydration via `hydrateRoot` in JSDOM with zero hydration mismatch errors (`onRecoverableError`).
   - Client-side SPA navigation without full-page reloads.
   - RouteErrorResponse serialization matching RR7 protocol (404, 500).
4. **Live HTTP Integration & Performance Suite** (`test/test-live-integration.mjs`)
   - Boots compiled production server bundle (`dist/server/main.js`) on live TCP socket.
   - Real HTTP requests verifying all endpoints and routes.
   - All 13 documentation pages verified for direct navigation and refresh.
   - Dynamic per-request CSP nonce isolation across consecutive requests.
   - Static asset delivery with immutable caching headers (`public, max-age=31536000, immutable`).
   - POST body streaming and echo verification.
   - SSR latency benchmarks (50 consecutive requests: median ~44ms, well under 50ms budget).
5. **Real Chromium (Edge) End-to-End Suite** (`test/test-real-browser.mjs`)
   - Direct CDP browser automation against installed Chromium-based Edge (`msedge.exe`).
   - Browser SSR hydration with zero console warnings or errors.
   - Client-side SPA navigation without full page reloads.
   - Dynamic browser title synchronization across route transitions.
   - Real-time documentation search interaction and suggestion routing.
   - Working code snippet copy button interaction ("Copied!" visual feedback).
   - Responsive layout across desktop (1280x800), tablet (768x1024), and mobile (375x667).
   - 404 page rendering and "Return Home" recovery navigation.
   - Content-Security-Policy runtime compliance (zero CSP violations).

---

## Phase 01 Audit & Verification Documentation

Comprehensive engineering documentation for Phase 01 is available in `docs/phase-01/`:
- [Phase 01 Final Audit Report](docs/phase-01/PHASE_01_FINAL_AUDIT.md)
- [Phase 01 Test Verification & Latency Benchmarks](docs/phase-01/PHASE_01_VERIFICATION.md)
- [Phase 01 Known Limitations & Architecture Boundaries](docs/phase-01/PHASE_01_KNOWN_LIMITATIONS.md)

---

---

## Available Routes

| Path | Method | Purpose |
| :--- | :---: | :--- |
| `/` | `GET`, `HEAD` | Launch-ready Homepage with Hero, CLI Animation, Features, Architecture, Code examples |
| `/docs` | `GET` | Redirects to `/docs/overview` (302) |
| `/docs/overview` | `GET` | Documentation Overview & Architectural Pillars |
| `/docs/getting-started` | `GET` | 5-Minute Quick Start Guide |
| `/docs/installation` | `GET` | Installation & Package Setup |
| `/docs/project-structure` | `GET` | Modular Hexagonal Layout Guide |
| `/docs/core-concepts` | `GET` | Constructor Dependency Injection & Type-Safe Tokens |
| `/docs/application-lifecycle`| `GET` | Lifecycle State Machine & Teardown |
| `/docs/http-and-routing` | `GET` | Dual Radix Router & RFC 9110 Semantics |
| `/docs/configuration` | `GET` | Immutable Configuration Snapshots |
| `/docs/security` | `GET` | CSP Noncing, Rate Limiting, & Proxy Trust |
| `/docs/database-integration`| `GET` | Database Registry & Drizzle ORM Adapter |
| `/docs/logging-and-error-handling`| `GET` | Typed HTTP Error Hierarchy & Error Masking |
| `/docs/testing` | `GET` | Unit, DI Mocking, and Socket Integration Testing |
| `/docs/deployment` | `GET` | Multi-Stage Dockerfile & Reverse Proxy Setup |
| `/assets/*` | `GET` | Content-hashed static JS and CSS with immutable caching |
| `/api/health` | `GET` | Live framework telemetry, uptime, and memory usage |
| `/api/echo` | `POST` | Body streaming integration endpoint |
| `/*` | `GET` | Standard 404 Not Found error handling |

---

## Interactive Features

- **CLI Installation Animation (`CliAnimation.tsx`)**: Demonstrates `npx rovix my-app`, initialization, interactive options, feature selection, project container packing, and generated project structure. Includes play/pause, step jump, and respects `prefers-reduced-motion`.
- **Live Documentation Search (`DocsSearch.tsx`)**: Fully functional real-time search component searching across all 13 documentation pages by title, keywords, sections, and body text with instant matching results.
- **Copy Code Buttons (`CopyButton.tsx`)**: Working clipboard copy with visual feedback ("Copied!") across all code snippets.
- **Architecture Pipeline (`ArchitectureDiagram.tsx`)**: Visual breakdown of the 6-phase request lifecycle.
- **Responsive Mobile Navigation**: Mobile drawer menu and documentation sidebar drawer.

---

## License

MIT © [RovixJS Team](https://github.com/rovixjs/rovix)
