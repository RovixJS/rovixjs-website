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
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-enabling-automatic-body-parsing-vs-on-demand-parsing",
      "text": "2. Enabling Automatic Body Parsing vs On-Demand Parsing",
      "level": 2
    },
    {
      "id": "option-a-application-wide-middleware-bodyparser",
      "text": "Option A: Application-Wide Middleware (`bodyParser`)",
      "level": 3
    },
    {
      "id": "option-b-lazy-on-demand-helpers-on-handlercontext-ctx",
      "text": "Option B: Lazy On-Demand Helpers on `HandlerContext` (`ctx`)",
      "level": 3
    },
    {
      "id": "3-standalone-functions-&-default-constants-@rovixjshttp",
      "text": "3. Standalone Functions & Default Constants (`@rovixjs/http`)",
      "level": 2
    },
    {
      "id": "4-common-mistakes-to-avoid",
      "text": "4. Common Mistakes to Avoid",
      "level": 2
    },
    {
      "id": "5-next-steps",
      "text": "5. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. What Is This & Why Does It Exist?",
      "text": "Incoming Node.js HTTP request streams (`ctx.request.body: AsyncIterable<Uint8Array>`) can only be consumed once, and buffering unbounded request bodies exposes servers to out-of-memory denial-of-service attacks."
    },
    {
      "text": "RovixJS implements a **zero-dependency streaming body engine** inside `@rovixjs/http`:",
      "list": [
        "**Lazy evaluation**: Routes that never read a body allocate zero buffers.",
        "**Single-consumption caching**: `WeakMap<HttpRequest, RequestBodyCache>` coalesces concurrent reads and caches parsed bodies across middleware and route handlers (`ctx.body`, `getCachedBody`, `setCachedBody`).",
        "**Chunk-level byte limits**: Enforces limits both against `Content-Length` and while reading stream chunks, aborting immediately with `PayloadTooLargeError` (HTTP `413`).",
        "**Prototype-pollution defense**: Strips `__proto__`, `constructor`, and `prototype` keys and uses null-prototype objects (`Object.create(null)`)."
      ]
    },
    {
      "title": "2. Enabling Automatic Body Parsing vs On-Demand Parsing"
    },
    {
      "title": "Option A: Application-Wide Middleware (`bodyParser`)",
      "text": "Enable automatic parsing for requests carrying `content-type`, `content-length`, or `transfer-encoding` (excluding `GET`, `HEAD`, `OPTIONS`):",
      "code": {
        "id": "request-body-parsing-code-1",
        "language": "typescript",
        "filename": "request-body-parsing-1.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\n\nexport const app = createNodeHttpApplication({\n  bodyParser: {\n    limit: 512 * 1024, // 512 KB cap (overrides DEFAULT_MAX_BODY_BYTES = 1 MB)\n    allowEmpty: true,\n  },\n  routes: (r) => {\n    r.post(\"/api/messages\", (ctx) => {\n      // Parsed body is cached on ctx.body automatically\n      return ctx.json({ received: ctx.body }, 201);\n    });\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "text": "Or mount `createBodyParserMiddleware(options)` / `bodyParser(options)` selectively on a route group:",
      "code": {
        "id": "request-body-parsing-code-2",
        "language": "typescript",
        "filename": "request-body-parsing-2.ts",
        "content": "import { bodyParser } from \"@rovixjs/http\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\n\nconst app = createNodeHttpApplication({\n  routes: (r) => {\n    r.group(\"/webhooks\", { middleware: [bodyParser({ maxBytes: 262_144 })] }, (w) => {\n      w.post(\"/events\", (ctx) => ctx.json({ payload: ctx.body }));\n    });\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Option B: Lazy On-Demand Helpers on `HandlerContext` (`ctx`)",
      "text": "Inside any handler, call format-specific helpers directly (`packages/router/src/index.ts`):",
      "code": {
        "id": "request-body-parsing-code-3",
        "language": "typescript",
        "filename": "request-body-parsing-3.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport { BadRequestError } from \"@rovixjs/http\";\n\nconst app = createNodeHttpApplication({\n  routes: (r) => {\n    // JSON payload\n    r.post(\"/api/orders\", async (ctx) => {\n      const order = await ctx.readJson<{ item: string; qty: number }>({\n        maxBytes: 64 * 1024,\n      });\n      return ctx.json({ accepted: order }, 201);\n    });\n\n    // Form URL-encoded payload (application/x-www-form-urlencoded)\n    r.post(\"/api/form\", async (ctx) => {\n      const form = await ctx.readUrlEncoded<{ email?: string }>();\n      return ctx.json({ email: form.email ?? null });\n    });\n\n    // Plain text payload\n    r.post(\"/api/notes\", async (ctx) => {\n      const note = await ctx.readText({ encoding: \"utf8\" });\n      return ctx.text(`Saved ${note.length} characters`);\n    });\n\n    // Multipart upload (multipart/form-data)\n    r.post(\"/api/upload\", async (ctx) => {\n      const data = await ctx.readMultipart({\n        maxBytes: 5 * 1024 * 1024, // Default DEFAULT_MAX_MULTIPART_BYTES = 10 MB\n        maxFiles: 3,\n        maxFileSize: 2 * 1024 * 1024,\n      });\n      if (data.files.length === 0) {\n        throw new BadRequestError(\"At least one file is required.\");\n      }\n      return ctx.json({\n        fields: data.fields,\n        uploaded: data.files.map((f) => ({\n          field: f.name,\n          filename: f.filename, // Already sanitized via sanitizeFilename()\n          contentType: f.contentType,\n          size: f.size,\n        })),\n      });\n    });\n  },\n});",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "3. Standalone Functions & Default Constants (`@rovixjs/http`)",
      "table": {
        "headers": [
          "Export",
          "Default Limit / Behavior"
        ],
        "rows": [
          [
            "`DEFAULT_MAX_BODY_BYTES`",
            "`1_048_576` bytes (1 MB) for `readJsonBody`, `readTextBody`, `readUrlEncodedBody`, `readBodyBuffer`"
          ],
          [
            "`DEFAULT_MAX_MULTIPART_BYTES`",
            "`10_485_760` bytes (10 MB)"
          ],
          [
            "`DEFAULT_MAX_FILE_SIZE`",
            "Check multipart options (`maxFileSize`, `maxFiles`, `maxFields`, `maxFieldsSize`)"
          ],
          [
            "`parseRequestBody(request, options?)`",
            "Auto-negotiates `Content-Type`: JSON (`application/json` / `+json`), `application/x-www-form-urlencoded`, `text/*`, `multipart/form-data`, or throws `UnsupportedMediaTypeError` (`415`)"
          ],
          [
            "`sanitizeFilename(name)`",
            "Strips path components, traversal sequences, and unsafe characters from uploaded filenames"
          ]
        ]
      },
      "text": "*(Note: `@rovixjs/security` also re-exports convenience wrappers `readBody`, `readJsonBody`, `readTextBody`, `defaultMaxBodyBytes`, and `requestTimeout(ms)`.)*"
    },
    {
      "title": "4. Common Mistakes to Avoid",
      "list": [
        "**Manual `for await (const chunk of ctx.request.body)` after `bodyParser: true`**: Once `bodyParser` reads the stream, use `ctx.body` or `ctx.readJson()`/`ctx.parseBody()`, which read from the `WeakMap` cache.",
        "**Accepting arbitrary upload sizes**: Always pass explicit `maxBytes`, `maxFiles`, and `maxFileSize` bounds matching your endpoint's real requirements.",
        "**Writing uploaded files directly using unsanitized client headers**: Always rely on `MultipartFile.filename` (processed by `sanitizeFilename`) plus your own generated storage key (UUID) rather than trusting client-supplied filenames on disk."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Validation & Standard Schema](/docs/validation) — Automatically validate `ctx.parseBody()`, query params, path params, and headers.",
        "[Security Suite](/docs/security) — Add `requestTimeout()` alongside body limits."
      ]
    }
  ]
};

export default doc;
