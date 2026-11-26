# Request Body Parsing & Streaming Safety

**Framework Packages:** `@rovixjs-internal/http`, `@rovixjs-internal/router`, `@rovixjs-internal/node`  
**Audience:** Backend Developers  
**Level:** Beginner to Intermediate  
**Prerequisites:** [HTTP & Routing](./HTTP_AND_ROUTING.md)  
**Related Guides:** [HTTP Contracts & Error Handling](./HTTP_AND_ERROR_HANDLING.md), [Validation & Standard Schema](../validation/VALIDATION.md), [Security Suite](../security/SECURITY.md)

---

## 1. Learn: Why Bounded Streaming Body Parsing Exists

In HTTP, `POST`, `PUT`, `PATCH`, and `DELETE` requests carry payloads arriving over raw Node.js sockets as continuous chunks (`AsyncIterable<Uint8Array>`). Before business logic uses that input, the framework must bound incoming bytes to prevent memory exhaustion DoS, decode character encodings accurately, sanitize JSON prototypes, and isolate uploaded multipart files safely (`ADR-034`).

RovixJS handles all four primary content types (`application/json`, `text/*`, `application/x-www-form-urlencoded`, and `multipart/form-data`) using zero third-party runtime dependencies:

- **Lazy evaluation**: `GET` / `HEAD` and non-body routes allocate zero buffers.
- **Single-consumption `WeakMap` caching**: Stream reading is coalesced via `WeakMap`, so repeated reads from middleware + handler never fail with "stream already read".
- **Prototype-pollution defense**: Parsed JSON and form objects strip `__proto__`, `constructor`, and `prototype`.

---

## 2. Understand: Supported Content Types & Accessing Parsed Data

| Content-Type | Parser Method | Returned Structure |
| :--- | :--- | :--- |
| `application/json`, `*/*+json` | `ctx.readJson<T>()` | Deserialized & sanitized JavaScript value |
| `text/*` (plain, html, csv) | `ctx.readText()` | Decoded UTF-8 string (or header charset) |
| `application/x-www-form-urlencoded` | `ctx.readUrlEncoded()` | Frozen null-prototype dictionary (repeated keys as arrays) |
| `multipart/form-data` | `ctx.readMultipart()` | `{ fields, files }` (`MultipartData` with sanitized filenames) |

### Style 1: Direct Async Context Methods (Targeted Routes)

**File:** `src/direct-readers.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication();

app.post("/api/users", async (ctx) => {
  const user = await ctx.readJson<{ name: string; email: string }>();
  return ctx.json({ id: 1, ...user }, 201);
});

app.post("/api/logs", async (ctx) => {
  const logMessage = await ctx.readText();
  return ctx.json({ bytes: Buffer.byteLength(logMessage, "utf8") });
});

app.post("/api/login", async (ctx) => {
  const form = await ctx.readUrlEncoded();
  const username = form["username"];
  const hasPassword = typeof form["password"] === "string" && form["password"].length > 0;
  return ctx.json({ status: hasPassword ? "authenticated" : "missing-password", username });
});

app.post("/api/upload", async (ctx) => {
  const multipart = await ctx.readMultipart();
  const username = multipart.fields["username"];
  const avatar = multipart.files[0];

  return ctx.json({
    avatarFilename: avatar?.filename,
    avatarSize: avatar?.size,
    username,
  });
});

export { app };
```

### Style 2: Automatic Negotiation (`ctx.parseBody()`)

Inspects `Content-Type` automatically and dispatches to JSON, URL-encoded, text, or multipart parsers:

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication();

app.post("/api/webhook", async (ctx) => {
  const payload = await ctx.parseBody();
  return ctx.json({ received: payload });
});

export { app };
```

### Style 3: Pre-Parsing Middleware (`bodyParser`)

Enable `bodyParser: true` globally or per route to pre-populate `ctx.body`:

```ts
import { bodyParser, createApplication } from "@rovixjs-internal/node";

const globalApp = createApplication({
  bodyParser: true, // or { limit: 2 * 1024 * 1024 }
});

const customApp = createApplication();
customApp.use(bodyParser());

customApp.post("/api/items", (ctx) => {
  const item = ctx.body as { name: string; price: number };
  return ctx.json({ saved: item });
});

export { customApp, globalApp };
```

> [!NOTE]
> When writing functional `feature.routes` alongside `feature.context`, `compileFeatureRoutes` wraps `RouteContext` in `Object.create(base)` to attach `ctx.context`, which prevents private-field methods like `ctx.readJson()` from running. Inside functional `feature.context` routes, call `readJsonBody(ctx.request)` directly — or use `app.post(...)` / class controllers.

---

## 3. Understand: Size Limits & Multipart Uploads

- **Default Limits**:
  - `DEFAULT_MAX_BODY_BYTES = 1_048_576` (1 MB) for JSON, Text, and URL-encoded payloads.
  - `DEFAULT_MAX_MULTIPART_BYTES = 10_485_760` (10 MB) total multipart cap.
  - `DEFAULT_MAX_FILE_SIZE = 10_485_760` (10 MB), `DEFAULT_MAX_FIELDS_SIZE = 1_048_576` (1 MB), `DEFAULT_MAX_FIELDS = 1000`, `DEFAULT_MAX_FILES = 10`.
- **Two-Stage Enforcement**:
  1. **Fast-fail on `Content-Length`**: Oversized declared lengths reject immediately with `413 Payload Too Large` before consuming chunks.
  2. **Chunk-level tracking**: Deceitful headers or `Transfer-Encoding: chunked` streams abort immediately the byte counter exceeds `maxBytes` (`PayloadTooLargeError`, `ROVIX_BODY_TOO_LARGE`).

### Customizing Limits Per Route

```ts
import { bodyParser, createApplication } from "@rovixjs-internal/node";

const app = createApplication();

app.post("/api/large-import", async (ctx) => {
  const data = await ctx.readJson<readonly unknown[]>({ maxBytes: 5 * 1024 * 1024 });
  return ctx.json({ count: data.length });
});

app.post("/api/uploads", { middleware: [bodyParser({ limit: 20 * 1024 * 1024 })] }, (ctx) =>
  ctx.json({ ok: true }),
);

export { app };
```

### Multipart Structures & Path-Traversal Defense (`sanitizeFilename`)

```ts
export interface MultipartFile {
  readonly contentType: string;
  readonly data: Buffer;
  readonly filename: string;
  readonly headers: Readonly<Record<string, string>>;
  readonly name: string;
  readonly size: number;
}

export interface MultipartData {
  readonly fields: Readonly<Record<string, string | readonly string[]>>;
  readonly files: readonly MultipartFile[];
}
```

Uploaded file parts automatically run through `sanitizeFilename(rawName)`, stripping directory traversal (`../../etc/passwd` → `passwd`), Windows paths (`C:\Windows\calc.exe` → `calc.exe`), null bytes, and control characters.

---

## 4. Explore API: Function Reference (`@rovixjs-internal/http` / `@rovixjs-internal/node`)

| Function | Purpose | Key Options / Behavior |
| :--- | :--- | :--- |
| `readBodyBuffer(request, options?)` | Collects raw `Buffer` enforcing `maxBytes` during streaming | Throws `PayloadTooLargeError` (`413`) or `RequestTimeoutError` (`408`) |
| `readJsonBody<T>(request, options?)` | Reads & parses JSON safely stripping `__proto__`/`constructor`/`prototype` | `{ maxBytes?, allowEmpty?, strictMediaType? }` |
| `readTextBody(request, options?)` | Decodes UTF-8 or header charset text payloads | `{ maxBytes?, encoding? }` |
| `readUrlEncodedBody<T>(request, options?)` | Parses form payloads with prototype-safe null-prototype keys & arrays | `{ maxBytes?, maxKeys? }` |
| `readMultipartBody(request, options?)` | Streams & splits multipart boundary parts into `{ fields, files }` | `{ maxBytes?, maxTotalBytes?, maxFiles?, maxFileSize?, maxFields? }` |
| `parseRequestBody<T>(request, options?)` | Content-Type dispatcher backed by `WeakMap` promise coalescing | Safe across repeated middleware + handler calls |
| `bodyParser(options?)` | Pre-populates `ctx.body` before downstream handlers execute | `{ limit?, maxBytes?, ...ParseBodyOptions }` |
| `sanitizeFilename(filename)` | Strips directories, drive prefixes, and control characters | Returns sanitized single basename string |
| `parseMediaType(headerValue)` | Extracts normalized media type, charset, and boundary parameters | Returns `ParsedMediaType` |

---

## 5. Validation Middleware Integration

When `createValidationMiddleware` receives a `body` validator and `ctx.body` has not yet been populated, it invokes `ctx.parseBody()` lazily under the hood:

```ts
import { createApplication } from "@rovixjs-internal/node";
import { createValidationMiddleware, getValidatedData } from "@rovixjs-internal/validation";

const app = createApplication();

app.post(
  "/api/products",
  {
    middleware: [
      createValidationMiddleware({
        body: (data) => {
          const rec = data as { title?: unknown; price?: unknown };
          if (typeof rec.title !== "string" || rec.title.length === 0) {
            throw new Error("Title is required");
          }
          const price = Number(rec.price);
          if (Number.isNaN(price) || price <= 0) {
            throw new Error("Price must be a positive number");
          }
          return { price, title: rec.title };
        },
      }),
    ],
  },
  (ctx) => {
    const validated = getValidatedData<{ body: { price: number; title: string } }>(ctx);
    return ctx.json({ created: true, product: validated.body }, 201);
  },
);

export { app };
```

---

## 6. Practice: Progressive Exercises

### Exercise 1 (Beginner): Prototype-Pollution Defense Verification

- **Objective**: Confirm `readJsonBody` neutralizes `__proto__` payloads automatically.
- **Requirements**: Post `{"name":"Ada","__proto__":{"isAdmin":true}}` and verify `Object.prototype` remains untouched.
- **Suggested File**: `src/exercises/ex1-proto-safe.ts`

### Exercise 2 (Intermediate): Strict 128-Byte Body Cap (`413 Payload Too Large`)

- **Objective**: Reject oversized request streams before memory buffers grow.
- **Requirements**: Enforce `ctx.readText({ maxBytes: 128 })`; test a 5-byte payload (`200`) and a 300-byte payload (`413` with `"ROVIX_BODY_TOO_LARGE"`).
- **Suggested File**: `src/exercises/ex2-body-limit.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-proto-safe.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication();
app.post("/safe", async (ctx) => {
  const payload = await ctx.readJson<Record<string, unknown>>();
  return ctx.json({
    keys: Object.keys(payload),
    polluted: ({} as { isAdmin?: unknown }).isAdmin ?? false,
  });
});

const addr = await app.listen(0, "127.0.0.1");
const res = await fetch(`http://${addr.host}:${String(addr.port)}/safe`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: '{"name":"Ada","__proto__":{"isAdmin":true}}',
});
console.log(res.status, await res.json());
await app.shutdown();
```

**File:** `src/exercises/ex2-body-limit.ts`

```ts
import { createApplication } from "@rovixjs-internal/node";

const app = createApplication();
app.post("/hook", async (ctx) => {
  const text = await ctx.readText({ maxBytes: 128 });
  return ctx.json({ length: text.length });
});

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

const small = await fetch(`${baseUrl}/hook`, { method: "POST", body: "hello" });
const large = await fetch(`${baseUrl}/hook`, { method: "POST", body: "x".repeat(300) });

console.log("Small:", small.status, await small.json());
console.log("Large:", large.status, await large.json());
await app.shutdown();
```

</details>

---

## 7. Build: Streaming Upload and Webhook Intake Mini-Project

**File:** `src/upload-intake.ts`

```ts
import { createApplication, sanitizeFilename } from "@rovixjs-internal/node";

const app = createApplication();

app.post("/intake/webhook", async (ctx) => {
  const event = await ctx.readJson<{ eventType?: string; id?: string }>({ maxBytes: 4096 });
  return ctx.json({
    accepted: true,
    eventType: event.eventType ?? "unknown",
    id: event.id ?? null,
  });
});

app.post("/intake/documents", async (ctx) => {
  const form = await ctx.readMultipart({ maxFiles: 2, maxFileSize: 65_536 });
  const files = form.files.map((file) => ({
    field: file.name,
    safeName: sanitizeFilename(file.filename),
    size: file.size,
    contentType: file.contentType,
  }));

  return ctx.json({ fields: form.fields, files }, 201);
});

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const formData = new FormData();
  formData.append("category", "invoice");
  formData.append(
    "doc",
    new Blob(["invoice-contents"], { type: "text/plain" }),
    "../../etc/invoice.txt",
  );

  const uploadRes = await fetch(`${baseUrl}/intake/documents`, {
    method: "POST",
    body: formData,
  });
  console.log("Upload result:", uploadRes.status, await uploadRes.json());
} finally {
  await app.shutdown();
}
```

Expected result: `safeName` resolves to `"invoice.txt"` with `"size": 16` (`201 Created`).

---

## 8. Error Codes & Security Recommendations

| Condition | Status Code | Error Code | Description |
| :--- | :--- | :--- | :--- |
| Malformed JSON syntax | `400 Bad Request` | `ROVIX_INVALID_JSON` | `SyntaxError` during JSON parsing |
| Empty JSON body | `400 Bad Request` | `ROVIX_BODY_EMPTY` | Empty payload when `allowEmpty: false` |
| Malformed URL-encoding | `400 Bad Request` | `ROVIX_MALFORMED_URLENCODED` | Invalid percent-encoding (`%ZZ`) |
| Unsupported encoding | `400 Bad Request` | `ROVIX_UNSUPPORTED_ENCODING` | Charset not supported by Node.js Buffer |
| Missing boundary | `400 Bad Request` | `ROVIX_MULTIPART_MISSING_BOUNDARY` | Multipart header missing boundary parameter |
| Malformed multipart | `400 Bad Request` | `ROVIX_MALFORMED_MULTIPART` | Truncated boundary or missing delimiters |
| Payload too large | `413 Payload Too Large` | `ROVIX_BODY_TOO_LARGE` | Stream exceeds configured byte limit |
| Unsupported media type | `415 Unsupported Media Type` | `ROVIX_UNSUPPORTED_MEDIA_TYPE` | Body media type unsupported by parser |
| Missing Content-Type | `415 Unsupported Media Type` | `ROVIX_MISSING_CONTENT_TYPE` | Non-empty request body without Content-Type |
| Client abort / timeout | `408 Request Timeout` | `ROVIX_REQUEST_ABORTED` | Socket closed or aborted during streaming |

Security checklist: set strict per-route `maxBytes` caps on auth/webhook endpoints, verify magic bytes for binary files rather than trusting `Content-Type` headers, always sanitize filenames with `sanitizeFilename`, and pair parsing with `createValidationMiddleware`.

---

## 9. Next Steps

- [Validation & Standard Schema](../validation/VALIDATION.md) — Add typed schemas and RFC 7807 `invalidParams`.
- [Security Suite](../security/SECURITY.md) — Protect upload endpoints with timeouts, rate limits, and CORS.
