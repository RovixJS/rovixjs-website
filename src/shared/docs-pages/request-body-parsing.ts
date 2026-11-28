// AUTO-GENERATED from docs/http-routing/REQUEST_BODY_PARSING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "request-body-parsing",
  "title": "Request Body Parsing",
  "section": "HTTP & Routing",
  "description": "Zero-dependency streaming JSON, text, URL-encoded, and multipart body parsing with WeakMap single-consumption caching and byte limits.",
  "keywords": [
    "body",
    "json",
    "multipart",
    "upload",
    "bodyParser",
    "readJson",
    "limits"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-learn-why-bounded-streaming-body-parsing-exists",
      "text": "1. Learn: Why Bounded Streaming Body Parsing Exists",
      "level": 2
    },
    {
      "id": "2-understand-supported-content-types-&-accessing-parsed-data",
      "text": "2. Understand: Supported Content Types & Accessing Parsed Data",
      "level": 2
    },
    {
      "id": "style-1-direct-async-context-methods-targeted-routes",
      "text": "Style 1: Direct Async Context Methods (Targeted Routes)",
      "level": 3
    },
    {
      "id": "style-2-automatic-negotiation-ctxparsebody",
      "text": "Style 2: Automatic Negotiation (`ctx.parseBody()`)",
      "level": 3
    },
    {
      "id": "style-3-pre-parsing-middleware-bodyparser",
      "text": "Style 3: Pre-Parsing Middleware (`bodyParser`)",
      "level": 3
    },
    {
      "id": "3-understand-size-limits-&-multipart-uploads",
      "text": "3. Understand: Size Limits & Multipart Uploads",
      "level": 2
    },
    {
      "id": "customizing-limits-per-route",
      "text": "Customizing Limits Per Route",
      "level": 3
    },
    {
      "id": "multipart-structures-&-path-traversal-defense-sanitizefilename",
      "text": "Multipart Structures & Path-Traversal Defense (`sanitizeFilename`)",
      "level": 3
    },
    {
      "id": "4-explore-api-function-reference-@rovixjs-internalhttp-@rovixjs-internalnode",
      "text": "4. Explore API: Function Reference (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
      "level": 2
    },
    {
      "id": "5-validation-middleware-integration",
      "text": "5. Validation Middleware Integration",
      "level": 2
    },
    {
      "id": "6-practice-progressive-exercises",
      "text": "6. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-prototype-pollution-defense-verification",
      "text": "Exercise 1 (Beginner): Prototype-Pollution Defense Verification",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-strict-128-byte-body-cap-413-payload-too-large",
      "text": "Exercise 2 (Intermediate): Strict 128-Byte Body Cap (`413 Payload Too Large`)",
      "level": 3
    },
    {
      "id": "7-build-streaming-upload-and-webhook-intake-mini-project",
      "text": "7. Build: Streaming Upload and Webhook Intake Mini-Project",
      "level": 2
    },
    {
      "id": "8-error-codes-&-security-recommendations",
      "text": "8. Error Codes & Security Recommendations",
      "level": 2
    },
    {
      "id": "9-next-steps",
      "text": "9. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: Why Bounded Streaming Body Parsing Exists",
      "text": "In HTTP, `POST`, `PUT`, `PATCH`, and `DELETE` requests carry payloads arriving over raw Node.js sockets as continuous chunks (`AsyncIterable<Uint8Array>`). Before business logic uses that input, the framework must bound incoming bytes to prevent memory exhaustion DoS, decode character encodings accurately, sanitize JSON prototypes, and isolate uploaded multipart files safely (`ADR-034`)."
    },
    {
      "text": "RovixJS handles all four primary content types (`application/json`, `text/*`, `application/x-www-form-urlencoded`, and `multipart/form-data`) using zero third-party runtime dependencies:",
      "list": [
        "**Lazy evaluation**: `GET` / `HEAD` and non-body routes allocate zero buffers.",
        "**Single-consumption `WeakMap` caching**: Stream reading is coalesced via `WeakMap`, so repeated reads from middleware + handler never fail with \"stream already read\".",
        "**Prototype-pollution defense**: Parsed JSON and form objects strip `__proto__`, `constructor`, and `prototype`."
      ]
    },
    {
      "title": "2. Understand: Supported Content Types & Accessing Parsed Data",
      "table": {
        "headers": [
          "Content-Type",
          "Parser Method",
          "Returned Structure"
        ],
        "rows": [
          [
            "`application/json`, `*/*+json`",
            "`ctx.readJson<T>()`",
            "Deserialized & sanitized JavaScript value"
          ],
          [
            "`text/*` (plain, html, csv)",
            "`ctx.readText()`",
            "Decoded UTF-8 string (or header charset)"
          ],
          [
            "`application/x-www-form-urlencoded`",
            "`ctx.readUrlEncoded()`",
            "Frozen null-prototype dictionary (repeated keys as arrays)"
          ],
          [
            "`multipart/form-data`",
            "`ctx.readMultipart()`",
            "`{ fields, files }` (`MultipartData` with sanitized filenames)"
          ]
        ]
      }
    },
    {
      "title": "Style 1: Direct Async Context Methods (Targeted Routes)",
      "headingLevel": 3,
      "text": "**File:** `src/direct-readers.ts`",
      "code": {
        "id": "request-body-parsing-code-1",
        "language": "typescript",
        "filename": "src/direct-readers.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\n\napp.post(\"/api/users\", async (ctx) => {\n  const user = await ctx.readJson<{ name: string; email: string }>();\n  return ctx.json({ id: 1, ...user }, 201);\n});\n\napp.post(\"/api/logs\", async (ctx) => {\n  const logMessage = await ctx.readText();\n  return ctx.json({ bytes: Buffer.byteLength(logMessage, \"utf8\") });\n});\n\napp.post(\"/api/login\", async (ctx) => {\n  const form = await ctx.readUrlEncoded();\n  const username = form[\"username\"];\n  const hasPassword = typeof form[\"password\"] === \"string\" && form[\"password\"].length > 0;\n  return ctx.json({ status: hasPassword ? \"authenticated\" : \"missing-password\", username });\n});\n\napp.post(\"/api/upload\", async (ctx) => {\n  const multipart = await ctx.readMultipart();\n  const username = multipart.fields[\"username\"];\n  const avatar = multipart.files[0];\n\n  return ctx.json({\n    avatarFilename: avatar?.filename,\n    avatarSize: avatar?.size,\n    username,\n  });\n});\n\nexport { app };",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Style 2: Automatic Negotiation (`ctx.parseBody()`)",
      "headingLevel": 3,
      "text": "Inspects `Content-Type` automatically and dispatches to JSON, URL-encoded, text, or multipart parsers:",
      "code": {
        "id": "request-body-parsing-code-2",
        "language": "typescript",
        "filename": "request-body-parsing-2.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\n\napp.post(\"/api/webhook\", async (ctx) => {\n  const payload = await ctx.parseBody();\n  return ctx.json({ received: payload });\n});\n\nexport { app };",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Style 3: Pre-Parsing Middleware (`bodyParser`)",
      "headingLevel": 3,
      "text": "Enable `bodyParser: true` globally or per route to pre-populate `ctx.body`:",
      "code": {
        "id": "request-body-parsing-code-3",
        "language": "typescript",
        "filename": "request-body-parsing-3.ts",
        "content": "import { bodyParser, createApplication } from \"@rovixjs-internal/node\";\n\nconst globalApp = createApplication({\n  bodyParser: true, // or { limit: 2 * 1024 * 1024 }\n});\n\nconst customApp = createApplication();\ncustomApp.use(bodyParser());\n\ncustomApp.post(\"/api/items\", (ctx) => {\n  const item = ctx.body as { name: string; price: number };\n  return ctx.json({ saved: item });\n});\n\nexport { customApp, globalApp };",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "callout": {
        "type": "note",
        "text": "When writing functional `feature.routes` alongside `feature.context`, `compileFeatureRoutes` wraps `RouteContext` in `Object.create(base)` to attach `ctx.context`, which prevents private-field methods like `ctx.readJson()` from running. Inside functional `feature.context` routes, call `readJsonBody(ctx.request)` directly — or use `app.post(...)` / class controllers."
      }
    },
    {
      "title": "3. Understand: Size Limits & Multipart Uploads",
      "list": [
        "**Default Limits**:",
        "`DEFAULT_MAX_BODY_BYTES = 1_048_576` (1 MB) for JSON, Text, and URL-encoded payloads.",
        "`DEFAULT_MAX_MULTIPART_BYTES = 10_485_760` (10 MB) total multipart cap.",
        "`DEFAULT_MAX_FILE_SIZE = 10_485_760` (10 MB), `DEFAULT_MAX_FIELDS_SIZE = 1_048_576` (1 MB), `DEFAULT_MAX_FIELDS = 1000`, `DEFAULT_MAX_FILES = 10`.",
        "**Two-Stage Enforcement**:",
        "**Fast-fail on `Content-Length`**: Oversized declared lengths reject immediately with `413 Payload Too Large` before consuming chunks.",
        "**Chunk-level tracking**: Deceitful headers or `Transfer-Encoding: chunked` streams abort immediately the byte counter exceeds `maxBytes` (`PayloadTooLargeError`, `ROVIX_BODY_TOO_LARGE`)."
      ],
      "listItems": [
        {
          "text": "**Default Limits**:",
          "children": [
            "`DEFAULT_MAX_BODY_BYTES = 1_048_576` (1 MB) for JSON, Text, and URL-encoded payloads.",
            "`DEFAULT_MAX_MULTIPART_BYTES = 10_485_760` (10 MB) total multipart cap.",
            "`DEFAULT_MAX_FILE_SIZE = 10_485_760` (10 MB), `DEFAULT_MAX_FIELDS_SIZE = 1_048_576` (1 MB), `DEFAULT_MAX_FIELDS = 1000`, `DEFAULT_MAX_FILES = 10`."
          ]
        },
        {
          "text": "**Two-Stage Enforcement**:",
          "children": [
            "**Fast-fail on `Content-Length`**: Oversized declared lengths reject immediately with `413 Payload Too Large` before consuming chunks.",
            "**Chunk-level tracking**: Deceitful headers or `Transfer-Encoding: chunked` streams abort immediately the byte counter exceeds `maxBytes` (`PayloadTooLargeError`, `ROVIX_BODY_TOO_LARGE`)."
          ],
          "childrenOrdered": true
        }
      ]
    },
    {
      "title": "Customizing Limits Per Route",
      "headingLevel": 3,
      "code": {
        "id": "request-body-parsing-code-4",
        "language": "typescript",
        "filename": "request-body-parsing-4.ts",
        "content": "import { bodyParser, createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\n\napp.post(\"/api/large-import\", async (ctx) => {\n  const data = await ctx.readJson<readonly unknown[]>({ maxBytes: 5 * 1024 * 1024 });\n  return ctx.json({ count: data.length });\n});\n\napp.post(\"/api/uploads\", { middleware: [bodyParser({ limit: 20 * 1024 * 1024 })] }, (ctx) =>\n  ctx.json({ ok: true }),\n);\n\nexport { app };",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "Multipart Structures & Path-Traversal Defense (`sanitizeFilename`)",
      "headingLevel": 3,
      "code": {
        "id": "request-body-parsing-code-5",
        "language": "typescript",
        "filename": "request-body-parsing-5.ts",
        "content": "export interface MultipartFile {\n  readonly contentType: string;\n  readonly data: Buffer;\n  readonly filename: string;\n  readonly headers: Readonly<Record<string, string>>;\n  readonly name: string;\n  readonly size: number;\n}\n\nexport interface MultipartData {\n  readonly fields: Readonly<Record<string, string | readonly string[]>>;\n  readonly files: readonly MultipartFile[];\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "guide-signature",
        "verificationNotes": "API signature or structural contract overview"
      }
    },
    {
      "text": "Uploaded file parts automatically run through `sanitizeFilename(rawName)`, stripping directory traversal (`../../etc/passwd` → `passwd`), Windows paths (`C:\\Windows\\calc.exe` → `calc.exe`), null bytes, and control characters."
    },
    {
      "title": "4. Explore API: Function Reference (`@rovixjs-internal/http` / `@rovixjs-internal/node`)",
      "table": {
        "headers": [
          "Function",
          "Purpose",
          "Key Options / Behavior"
        ],
        "rows": [
          [
            "`readBodyBuffer(request, options?)`",
            "Collects raw `Buffer` enforcing `maxBytes` during streaming",
            "Throws `PayloadTooLargeError` (`413`) or `RequestTimeoutError` (`408`)"
          ],
          [
            "`readJsonBody<T>(request, options?)`",
            "Reads & parses JSON safely stripping `__proto__`/`constructor`/`prototype`",
            "`{ maxBytes?, allowEmpty?, strictMediaType? }`"
          ],
          [
            "`readTextBody(request, options?)`",
            "Decodes UTF-8 or header charset text payloads",
            "`{ maxBytes?, encoding? }`"
          ],
          [
            "`readUrlEncodedBody<T>(request, options?)`",
            "Parses form payloads with prototype-safe null-prototype keys & arrays",
            "`{ maxBytes?, maxKeys? }`"
          ],
          [
            "`readMultipartBody(request, options?)`",
            "Streams & splits multipart boundary parts into `{ fields, files }`",
            "`{ maxBytes?, maxTotalBytes?, maxFiles?, maxFileSize?, maxFields? }`"
          ],
          [
            "`parseRequestBody<T>(request, options?)`",
            "Content-Type dispatcher backed by `WeakMap` promise coalescing",
            "Safe across repeated middleware + handler calls"
          ],
          [
            "`bodyParser(options?)`",
            "Pre-populates `ctx.body` before downstream handlers execute",
            "`{ limit?, maxBytes?, ...ParseBodyOptions }`"
          ],
          [
            "`sanitizeFilename(filename)`",
            "Strips directories, drive prefixes, and control characters",
            "Returns sanitized single basename string"
          ],
          [
            "`parseMediaType(headerValue)`",
            "Extracts normalized media type, charset, and boundary parameters",
            "Returns `ParsedMediaType`"
          ]
        ]
      }
    },
    {
      "title": "5. Validation Middleware Integration",
      "text": "When `createValidationMiddleware` receives a `body` validator and `ctx.body` has not yet been populated, it invokes `ctx.parseBody()` lazily under the hood:",
      "code": {
        "id": "request-body-parsing-code-6",
        "language": "typescript",
        "filename": "request-body-parsing-6.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/node\";\nimport { createValidationMiddleware, getValidatedData } from \"@rovixjs-internal/validation\";\n\nconst app = createApplication();\n\napp.post(\n  \"/api/products\",\n  {\n    middleware: [\n      createValidationMiddleware({\n        body: (data) => {\n          const rec = data as { title?: unknown; price?: unknown };\n          if (typeof rec.title !== \"string\" || rec.title.length === 0) {\n            throw new Error(\"Title is required\");\n          }\n          const price = Number(rec.price);\n          if (Number.isNaN(price) || price <= 0) {\n            throw new Error(\"Price must be a positive number\");\n          }\n          return { price, title: rec.title };\n        },\n      }),\n    ],\n  },\n  (ctx) => {\n    const validated = getValidatedData<{ body: { price: number; title: string } }>(ctx);\n    return ctx.json({ created: true, product: validated.body }, 201);\n  },\n);\n\nexport { app };",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "6. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Prototype-Pollution Defense Verification",
      "headingLevel": 3,
      "list": [
        "**Objective**: Confirm `readJsonBody` neutralizes `__proto__` payloads automatically.",
        "**Requirements**: Post `{\"name\":\"Ada\",\"__proto__\":{\"isAdmin\":true}}` and verify `Object.prototype` remains untouched.",
        "**Suggested File**: `src/exercises/ex1-proto-safe.ts`"
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Strict 128-Byte Body Cap (`413 Payload Too Large`)",
      "headingLevel": 3,
      "list": [
        "**Objective**: Reject oversized request streams before memory buffers grow.",
        "**Requirements**: Enforce `ctx.readText({ maxBytes: 128 })`; test a 5-byte payload (`200`) and a 300-byte payload (`413` with `\"ROVIX_BODY_TOO_LARGE\"`).",
        "**Suggested File**: `src/exercises/ex2-body-limit.ts`"
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-proto-safe.ts`",
            "code": {
              "id": "request-body-parsing-code-7",
              "language": "typescript",
              "filename": "src/exercises/ex1-proto-safe.ts",
              "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\napp.post(\"/safe\", async (ctx) => {\n  const payload = await ctx.readJson<Record<string, unknown>>();\n  return ctx.json({\n    keys: Object.keys(payload),\n    polluted: ({} as { isAdmin?: unknown }).isAdmin ?? false,\n  });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst res = await fetch(`http://${addr.host}:${String(addr.port)}/safe`, {\n  method: \"POST\",\n  headers: { \"content-type\": \"application/json\" },\n  body: '{\"name\":\"Ada\",\"__proto__\":{\"isAdmin\":true}}',\n});\nconsole.log(res.status, await res.json());\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-body-limit.ts`",
            "code": {
              "id": "request-body-parsing-code-8",
              "language": "typescript",
              "filename": "src/exercises/ex2-body-limit.ts",
              "content": "import { createApplication } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\napp.post(\"/hook\", async (ctx) => {\n  const text = await ctx.readText({ maxBytes: 128 });\n  return ctx.json({ length: text.length });\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\nconst small = await fetch(`${baseUrl}/hook`, { method: \"POST\", body: \"hello\" });\nconst large = await fetch(`${baseUrl}/hook`, { method: \"POST\", body: \"x\".repeat(300) });\n\nconsole.log(\"Small:\", small.status, await small.json());\nconsole.log(\"Large:\", large.status, await large.json());\nawait app.shutdown();",
              "executable": true,
              "verificationType": "execute",
              "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
            }
          }
        ]
      }
    },
    {
      "title": "7. Build: Streaming Upload and Webhook Intake Mini-Project",
      "text": "**File:** `src/upload-intake.ts`",
      "code": {
        "id": "request-body-parsing-code-9",
        "language": "typescript",
        "filename": "src/upload-intake.ts",
        "content": "import { createApplication, sanitizeFilename } from \"@rovixjs-internal/node\";\n\nconst app = createApplication();\n\napp.post(\"/intake/webhook\", async (ctx) => {\n  const event = await ctx.readJson<{ eventType?: string; id?: string }>({ maxBytes: 4096 });\n  return ctx.json({\n    accepted: true,\n    eventType: event.eventType ?? \"unknown\",\n    id: event.id ?? null,\n  });\n});\n\napp.post(\"/intake/documents\", async (ctx) => {\n  const form = await ctx.readMultipart({ maxFiles: 2, maxFileSize: 65_536 });\n  const files = form.files.map((file) => ({\n    field: file.name,\n    safeName: sanitizeFilename(file.filename),\n    size: file.size,\n    contentType: file.contentType,\n  }));\n\n  return ctx.json({ fields: form.fields, files }, 201);\n});\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const formData = new FormData();\n  formData.append(\"category\", \"invoice\");\n  formData.append(\n    \"doc\",\n    new Blob([\"invoice-contents\"], { type: \"text/plain\" }),\n    \"../../etc/invoice.txt\",\n  );\n\n  const uploadRes = await fetch(`${baseUrl}/intake/documents`, {\n    method: \"POST\",\n    body: formData,\n  });\n  console.log(\"Upload result:\", uploadRes.status, await uploadRes.json());\n} finally {\n  await app.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "Expected result: `safeName` resolves to `\"invoice.txt\"` with `\"size\": 16` (`201 Created`)."
    },
    {
      "title": "8. Error Codes & Security Recommendations",
      "table": {
        "headers": [
          "Condition",
          "Status Code",
          "Error Code",
          "Description"
        ],
        "rows": [
          [
            "Malformed JSON syntax",
            "`400 Bad Request`",
            "`ROVIX_INVALID_JSON`",
            "`SyntaxError` during JSON parsing"
          ],
          [
            "Empty JSON body",
            "`400 Bad Request`",
            "`ROVIX_BODY_EMPTY`",
            "Empty payload when `allowEmpty: false`"
          ],
          [
            "Malformed URL-encoding",
            "`400 Bad Request`",
            "`ROVIX_MALFORMED_URLENCODED`",
            "Invalid percent-encoding (`%ZZ`)"
          ],
          [
            "Unsupported encoding",
            "`400 Bad Request`",
            "`ROVIX_UNSUPPORTED_ENCODING`",
            "Charset not supported by Node.js Buffer"
          ],
          [
            "Missing boundary",
            "`400 Bad Request`",
            "`ROVIX_MULTIPART_MISSING_BOUNDARY`",
            "Multipart header missing boundary parameter"
          ],
          [
            "Malformed multipart",
            "`400 Bad Request`",
            "`ROVIX_MALFORMED_MULTIPART`",
            "Truncated boundary or missing delimiters"
          ],
          [
            "Payload too large",
            "`413 Payload Too Large`",
            "`ROVIX_BODY_TOO_LARGE`",
            "Stream exceeds configured byte limit"
          ],
          [
            "Unsupported media type",
            "`415 Unsupported Media Type`",
            "`ROVIX_UNSUPPORTED_MEDIA_TYPE`",
            "Body media type unsupported by parser"
          ],
          [
            "Missing Content-Type",
            "`415 Unsupported Media Type`",
            "`ROVIX_MISSING_CONTENT_TYPE`",
            "Non-empty request body without Content-Type"
          ],
          [
            "Client abort / timeout",
            "`408 Request Timeout`",
            "`ROVIX_REQUEST_ABORTED`",
            "Socket closed or aborted during streaming"
          ]
        ]
      }
    },
    {
      "text": "Security checklist: set strict per-route `maxBytes` caps on auth/webhook endpoints, verify magic bytes for binary files rather than trusting `Content-Type` headers, always sanitize filenames with `sanitizeFilename`, and pair parsing with `createValidationMiddleware`."
    },
    {
      "title": "9. Next Steps",
      "list": [
        "[Validation & Standard Schema](/docs/validation) — Add typed schemas and RFC 7807 `invalidParams`.",
        "[Security Suite](/docs/security) — Protect upload endpoints with timeouts, rate limits, and CORS."
      ]
    }
  ]
};

export default doc;
