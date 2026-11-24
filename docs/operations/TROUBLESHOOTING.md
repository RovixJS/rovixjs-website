# RovixJS Troubleshooting & Diagnostic Guide

**Audience:** All developers encountering errors or debugging issues in RovixJS  
**Framework Version:** `0.0.0` Monorepo Baseline  

---

## 1. Quick Diagnostic Checklist

When encountering unexpected behavior, run the automated diagnostic tool:

```bash
npx rovix doctor
```

`rovix doctor` audits your Node.js runtime, TypeScript settings, package installations, configuration schemas, and database health with 100% credential redaction.

---

## 2. Common Errors & Verified Solutions

### 2.1. `DI_CIRCULAR_DEPENDENCY`
- **Error Message:** `RovixError [DI_CIRCULAR_DEPENDENCY]: Circular dependency detected: [TOKEN_A -> TOKEN_B -> TOKEN_A]`
- **Root Cause:** Provider A injects Provider B, which directly or indirectly injects Provider A.
- **Remediation:**
  1. Inspect the printed token cycle path.
  2. Extract the shared logic or helper methods into a new Provider C that both Provider A and B can inject.
  3. If dealing with event notifications, use an asynchronous event bus or factory provider.

---

### 2.2. `DI_SCOPE_VIOLATION`
- **Error Message:** `RovixError [DI_SCOPE_VIOLATION]: Cannot inject request-scoped token into singleton provider`
- **Root Cause:** A long-lived singleton service attempted to declare a constructor dependency on a short-lived request-scoped provider (e.g. current user context).
- **Remediation:**
  - A singleton cannot hold a request-scoped reference without leaking state across requests.
  - Pass the request-scoped context (such as `user` or `requestId`) as a method argument rather than a constructor dependency:
    ```typescript
    // ❌ WRONG: constructor injection
    constructor(private readonly userCtx: RequestUserContext) {}

    // ✅ CORRECT: method parameter
    async processOrder(userCtx: RequestUserContext, orderId: string) { ... }
    ```

---

### 2.3. `MiddlewareContinuationError`
- **Error Message:** `MiddlewareContinuationError: Middleware called next() multiple times`
- **Root Cause:** A middleware invoked `await next()` more than once during the same request lifecycle.
- **Remediation:**
  - Ensure `next()` is called exactly once in code branches:
    ```typescript
    // ❌ WRONG
    await next();
    if (condition) await next();

    // ✅ CORRECT
    if (condition) {
      return next();
    }
    return next();
    ```

---

### 2.4. `ROVIX_BODY_TOO_LARGE` (HTTP 413)
- **Error Message:** `PayloadTooLargeError: Request body exceeds maximum allowed size`
- **Root Cause:** Client submitted a JSON, form, or multipart payload exceeding `maxBytes` (default: 1 MB for JSON, 10 MB for multipart).
- **Remediation:**
  - If the endpoint genuinely expects larger payloads, increase `maxBytes` explicitly:
    ```typescript
    const body = await parseJsonBody(req, { maxBytes: 5 * 1024 * 1024 }); // 5 MB
    ```

---

### 2.5. `RouteConflictError`
- **Error Message:** `RouteConflictError: Route conflict detected: GET /api/users is already registered`
- **Root Cause:** Two features or route declarations registered identical literal routes or conflicting parameter segments.
- **Remediation:**
  - Check `features` array in `createApplication`. Ensure route prefixes or paths are distinct.

---

### 2.6. `ERR_MODULE_NOT_FOUND` (Missing `.js` Extensions)
- **Error Message:** `Error [ERR_MODULE_NOT_FOUND]: Cannot find module './service' imported from ...`
- **Root Cause:** Under `NodeNext` ESM module resolution, relative TypeScript imports must specify the `.js` extension even when importing a `.ts` file.
- **Remediation:**
  - Update imports:
    ```typescript
    // ❌ WRONG
    import { UserService } from "./service";

    // ✅ CORRECT
    import { UserService } from "./service.js";
    ```

---

### 2.7. `LifecycleStateError`
- **Error Message:** `LifecycleStateError: Cannot transition from 'running' to 'initializing'`
- **Root Cause:** Application methods were invoked out of sequence (e.g. calling `app.initialize()` while the server is already active).
- **Remediation:**
  - Respect the unidirectional state machine:
    `initialize()` → `start()` → `shutdown()`.

---

## 3. Getting Help

If you encounter an issue not covered in this guide:
1. Search the [Complete API Reference](../api-reference/API_REFERENCE.md).
2. Check the [Documentation Contribution Guidelines](./CONTRIBUTING.md).
