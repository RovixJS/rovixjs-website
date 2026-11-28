# RovixJS Website — Phase 01 Known Limitations & Architecture Boundaries

**Date:** November 16, 2026  
**Target Repository:** `c:\Users\TONMOY\Documents\rovixjs-website`  
**Target Branch:** `dev`  

---

## 1. Scope & Purpose

This document provides a transparent, technically precise inventory of:
1. **Verified Architectural Limitations** of the Phase 01 deliverable.
2. **External Environment Dependencies & Constraints**.
3. **Deferred Capabilities** explicitly scheduled for future phases (Phase 02 / Phase 03).
4. **Boundary Definitions** distinguishing application-level responsibilities from edge/infrastructure-level responsibilities.

---

## 2. Verified Architectural Limitations (Phase 01)

### A. Synchronous Server-Side Rendering (`renderToString`)
- **Current Architecture:** Phase 01 utilizes React 19 `renderToString` within `src/server/entry.tsx` to generate the complete HTML document shell synchronously before transmission.
- **Trade-off:** This provides deterministic Open Graph metadata, canonical link injection, and instantaneous TTFB on static-to-moderate documentation pages. However, for future dynamic or high-latency backend streaming data loaders, `renderToPipeableStream` will be evaluated in Phase 02.
- **Measured Envelope:** Verified median SSR rendering duration is 6.5 ms, well within the 50 ms budget.

### B. Client-Side Documentation Search Engine
- **Current Architecture:** Documentation search (`src/shared/components/DocsSearch.tsx`) runs directly on the client over an in-memory lexical index of all 13 chapters compiled into `src/shared/docs-data.ts`.
- **Limitation:** While extremely fast (< 1 ms search resolution) and zero-network overhead for the 13 foundational guides, it is not scalable to hundreds of long-form API references.
- **Roadmap:** Server-side search index / Algolia DocSearch integration is planned for Phase 03.

### C. Internal Framework Package Distribution
- **Current Architecture:** The project depends on `@rovixjs-internal/core`, `@rovixjs-internal/node`, `@rovixjs-internal/router`, and `@rovixjs-internal/security` hosted locally in `.packages/` via file-based npm linking (`"file:.packages/..."`).
- **Limitation:** Framework packages are not yet published to public npm registry mirrors. Any deployment harness must bundle or install from the monorepo root.

---

## 3. External Environment & Platform Constraints

### A. Real-Browser E2E Execution Prerequisite
- **Requirement:** Running the full E2E browser test suite (`test/test-real-browser.mjs`) requires a locally installed Chromium-compatible browser binary (e.g., Microsoft Edge or Google Chrome).
- **Fallback:** On headless CI runners lacking a GUI browser, the automated unit, bridge, hydration, and integration suites (96 tests) run independently with zero external binary dependencies.

### B. Node.js Runtime Version
- **Requirement:** Node.js `>= 20.0.0` (tested and validated on Node.js v24.20.0).
- **Module System:** Strict ECMAScript Modules (`type: module` with `NodeNext` TypeScript module resolution). CommonJS `require()` is disallowed.

---

## 4. Deferred Roadmap Items (Explicitly Excluded from Phase 01)

The following items are intentionally deferred to future milestones:

| Item | Description | Scheduled Milestone |
|---|---|:---:|
| **Interactive REPL / Playground** | In-browser WebContainer / WASM execution of RovixJS applications | Phase 02 |
| **Authentication & Community Portal** | User login, role-based dashboards, and GitHub OAuth | Phase 03 |
| **Telemetry & Metrics Dashboard** | Live OpenTelemetry dashboard showing server request traces | Phase 02 |
| **Internationalization (i18n)** | Multi-language translation of documentation guides | Phase 03 |
| **Automated Versioned Docs** | Dropdown switching between `v0.9.x`, `v1.0.0`, and `next` | Phase 02 |

---

## 5. Security & Reliability Boundaries

To prevent unrealistic claims of all-encompassing immunity, the security architecture strictly defines the demarcation between application-level protections and infrastructure-level requirements:

```mermaid
flowchart TD
    subgraph Edge ["Edge / Infrastructure Layer (Cloudflare / AWS / Reverse Proxy)"]
        DDoS["L3 / L4 DDoS Scrubbing & Volume Mitigation"]
        TLS["TLS 1.3 Termination & Certificate Management"]
        WAF["Global IP Reputation & Anycast Rate-Limiting"]
    end

    subgraph App ["Application Layer (RovixJS Website)"]
        CIDR["CIDR Proxy-Trust Socket Validation"]
        CSP["Cryptographic Per-Request CSP Nonces ('strict-dynamic')"]
        Traversal["5-Layer Static Asset Traversal Protection"]
        SafeHyd["Safe Double-JSON Hydration Script Serialization"]
        Headers["Host Sanitization, RFC 9110 & Multi-Cookie Handling"]
    end

    Edge --> App
```

### A. Application-Level Responsibilities (Implemented & Verified in Phase 01)
- **Per-Request CSP Nonce Isolation:** Every request generates a fresh cryptographic 16-byte random base64 nonce. Concurrent requests are strictly isolated.
- **Safe Hydration Data Serialization:** Preventions against script injection (`</script>`) using double-escaped `JSON.parse()` outside `#root`.
- **Path Traversal Defense:** 5-layer path containment and canonical `fs.realpathSync` validation rejecting directory escapes (`..`, `%2e%2e`, `\0`, `\`).
- **Proxy Header Trust:** Ignoring `X-Forwarded-*` headers unless the connecting socket IP is verified against a trusted CIDR whitelist.
- **Host Header Sanitization:** Rejection of CRLF control characters to prevent HTTP response splitting.
- **Resource Cleanup:** AbortSignal propagation when clients disconnect prematurely during SSR rendering.

### B. Infrastructure-Level Responsibilities (Delegated to Production Edge / CDN)
- **L3/L4 Distributed Denial-of-Service (DDoS) Mitigation:** Volumetric SYN floods, UDP amplification, and massive HTTP floods must be filtered upstream by Cloudflare, AWS CloudFront, or an enterprise Anycast reverse proxy.
- **TLS Termination & Cipher Negotiation:** HTTPS certificate renewal, HTTP/2 or HTTP/3 ALPN negotiation, and OCSP stapling.
- **Global Edge Caching:** Anycast geo-distributed caching of static assets (`/assets/*`). Application provides `Cache-Control: public, max-age=31536000, immutable`, which edge caches must respect.
