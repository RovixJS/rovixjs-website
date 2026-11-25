# Request Body Parsing

**Framework Packages:** `@rovixjs/http` (`packages/http/src/body.ts`, `multipart.ts`), `@rovixjs/router`, `@rovixjs/node`  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [HTTP Server & Dual Radix Routing](./HTTP_AND_ROUTING.md)  
**Related Guides:** [Validation & Standard Schema](../validation/VALIDATION.md), [Security Suite](../security/SECURITY.md)

---

## 1. What Is This & Why Does It Exist?

Incoming Node.js HTTP request streams (`ctx.request.body: AsyncIterable<Uint8Array>`) can only be consumed once, and buffering unbounded request bodies exposes servers to out-of-memory denial-of-service attacks.

RovixJS implements a **zero-dependency streaming body engine** inside `@rovixjs/http`:

- **Lazy evaluation**: Routes that never read a body allocate zero buffers.
- **Single-consumption caching**: `WeakMap<HttpRequest, RequestBodyCache>` coalesces concurrent reads and caches parsed bodies across middleware and route handlers (`ctx.body`, `getCachedBody`, `setCachedBody`).
- **Chunk-level byte limits**: Enforces limits both against `Content-Length` and while reading stream chunks, aborting immediately with `PayloadTooLargeError` (HTTP `413`).
- **Prototype-pollution defense**: Strips `__proto__`, `constructor`, and `prototype` keys and uses null-prototype objects (`Object.create(null)`).

---

## 2. Enabling Automatic Body Parsing vs On-Demand Parsing

### Option A: Application-Wide Middleware (`bodyParser`)

Enable automatic parsing for requests carrying `content-type`, `content-length`, or `transfer-encoding` (excluding `GET`, `HEAD`, `OPTIONS`):

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";

export const app = createNodeHttpApplication({
  bodyParser: {
    limit: 512 * 1024, // 512 KB cap (overrides DEFAULT_MAX_BODY_BYTES = 1 MB)
    allowEmpty: true,
  },
  routes: (r) => {
    r.post("/api/messages", (ctx) => {
      // Parsed body is cached on ctx.body automatically
      return ctx.json({ received: ctx.body }, 201);
    });
  },
});
```

Or mount `createBodyParserMiddleware(options)` / `bodyParser(options)` selectively on a route group:

```typescript
import { bodyParser } from "@rovixjs/http";
import { createNodeHttpApplication } from "@rovixjs/node";

const app = createNodeHttpApplication({
  routes: (r) => {
    r.group("/webhooks", { middleware: [bodyParser({ maxBytes: 262_144 })] }, (w) => {
      w.post("/events", (ctx) => ctx.json({ payload: ctx.body }));
    });
  },
});
```

### Option B: Lazy On-Demand Helpers on `HandlerContext` (`ctx`)

Inside any handler, call format-specific helpers directly (`packages/router/src/index.ts`):

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { BadRequestError } from "@rovixjs/http";

const app = createNodeHttpApplication({
  routes: (r) => {
    // JSON payload
    r.post("/api/orders", async (ctx) => {
      const order = await ctx.readJson<{ item: string; qty: number }>({
        maxBytes: 64 * 1024,
      });
      return ctx.json({ accepted: order }, 201);
    });

    // Form URL-encoded payload (application/x-www-form-urlencoded)
    r.post("/api/form", async (ctx) => {
      const form = await ctx.readUrlEncoded<{ email?: string }>();
      return ctx.json({ email: form.email ?? null });
    });

    // Plain text payload
    r.post("/api/notes", async (ctx) => {
      const note = await ctx.readText({ encoding: "utf8" });
      return ctx.text(`Saved ${note.length} characters`);
    });

    // Multipart upload (multipart/form-data)
    r.post("/api/upload", async (ctx) => {
      const data = await ctx.readMultipart({
        maxBytes: 5 * 1024 * 1024, // Default DEFAULT_MAX_MULTIPART_BYTES = 10 MB
        maxFiles: 3,
        maxFileSize: 2 * 1024 * 1024,
      });
      if (data.files.length === 0) {
        throw new BadRequestError("At least one file is required.");
      }
      return ctx.json({
        fields: data.fields,
        uploaded: data.files.map((f) => ({
          field: f.name,
          filename: f.filename, // Already sanitized via sanitizeFilename()
          contentType: f.contentType,
          size: f.size,
        })),
      });
    });
  },
});
```

---

## 3. Standalone Functions & Default Constants (`@rovixjs/http`)

| Export | Default Limit / Behavior |
| :--- | :--- |
| `DEFAULT_MAX_BODY_BYTES` | `1_048_576` bytes (1 MB) for `readJsonBody`, `readTextBody`, `readUrlEncodedBody`, `readBodyBuffer` |
| `DEFAULT_MAX_MULTIPART_BYTES` | `10_485_760` bytes (10 MB) |
| `DEFAULT_MAX_FILE_SIZE` | Check multipart options (`maxFileSize`, `maxFiles`, `maxFields`, `maxFieldsSize`) |
| `parseRequestBody(request, options?)` | Auto-negotiates `Content-Type`: JSON (`application/json` / `+json`), `application/x-www-form-urlencoded`, `text/*`, `multipart/form-data`, or throws `UnsupportedMediaTypeError` (`415`) |
| `sanitizeFilename(name)` | Strips path components, traversal sequences, and unsafe characters from uploaded filenames |

*(Note: `@rovixjs/security` also re-exports convenience wrappers `readBody`, `readJsonBody`, `readTextBody`, `defaultMaxBodyBytes`, and `requestTimeout(ms)`.)*

---

## 4. Common Mistakes to Avoid

- **Manual `for await (const chunk of ctx.request.body)` after `bodyParser: true`**: Once `bodyParser` reads the stream, use `ctx.body` or `ctx.readJson()`/`ctx.parseBody()`, which read from the `WeakMap` cache.
- **Accepting arbitrary upload sizes**: Always pass explicit `maxBytes`, `maxFiles`, and `maxFileSize` bounds matching your endpoint's real requirements.
- **Writing uploaded files directly using unsanitized client headers**: Always rely on `MultipartFile.filename` (processed by `sanitizeFilename`) plus your own generated storage key (UUID) rather than trusting client-supplied filenames on disk.

---

## 5. Next Steps

- [Validation & Standard Schema](../validation/VALIDATION.md) — Automatically validate `ctx.parseBody()`, query params, path params, and headers.
- [Security Suite](../security/SECURITY.md) — Add `requestTimeout()` alongside body limits.
