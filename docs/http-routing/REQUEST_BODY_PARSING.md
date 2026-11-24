# RovixJS Request Body Parsing & Forms

**Framework:** RovixJS (`@rovixjs/http`)  
**Audience:** All developers handling JSON submissions, form posts, and multipart file uploads  
**Prerequisites:** HTTP methods, streaming concepts, and MIME types  
**Verification:** Verified against `tests/body-parser.test.ts` (29 tests)  

---

## 1. Overview — Why Custom Body Parsing?

Request body parsing is historically one of the most vulnerable and performance-intensive areas in Node.js backend development:
1. **Unbounded Memory Buffering**: Naive body parsers buffer raw request streams directly into RAM without streaming limits, enabling Denial of Service (DoS) attacks via multi-gigabyte payloads.
2. **Double-Read Stream Failures**: Node.js HTTP request streams can only be read once. When multiple middlewares or route handlers attempt to read the stream, they encounter unhandled stream lock errors.
3. **Prototype Pollution**: Malicious JSON or form payloads containing `__proto__` or `constructor.prototype` pollute global JavaScript prototypes, leading to Remote Code Execution (RCE).

RovixJS includes a **zero-dependency, streaming request body parser** designed specifically to eliminate these vulnerabilities.

---

## 2. Core Body Parsing Capabilities

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   ROVIXJS BODY PARSING CAPABILITIES                              │
├─────────────────────┬────────────────────────────┬───────────────────────────────┤
│ Single Consumption  │ Streaming Size Bounds      │ Prototype Pollution Defense   │
│ • WeakMap promise   │ • Fast-fail on Content-Len │ • Explicitly strips __proto__ │
│   coalescing        │ • Per-chunk byte limit     │ • Freezes key assignment      │
│ • Stream cannot     │ • Throws 413 Payload Too   │ • Protects global Object      │
│   exhaust prematurely│   Large                    │   prototypes                  │
└─────────────────────┴────────────────────────────┴───────────────────────────────┘
```

---

## 3. Supported Media Types & Functions

All parsing functions are exported directly from `@rovixjs/http`:

| Function | Content-Type Header | Supported Character Encodings | Default Size Limit |
|---|---|---|---|
| `parseJsonBody<T>(req, options?)` | `application/json`, `application/*+json` | `utf-8`, `utf-16le`, `latin1`, `ascii` | 1 MB (`1048576` bytes) |
| `parseTextBody(req, options?)` | `text/plain`, `text/*` | Any valid IANA charset | 1 MB (`1048576` bytes) |
| `parseUrlEncodedBody<T>(req, options?)` | `application/x-www-form-urlencoded` | `utf-8`, `latin1` | 1 MB (`1048576` bytes) |
| `parseMultipartBody(req, options?)` | `multipart/form-data` | RFC 2046 boundary streams | 10 MB (`10485760` bytes) |

---

## 4. Practical Implementation Examples

### 4.1. Parsing JSON Payloads
```typescript
import { parseJsonBody, jsonResponse, BadRequestError } from "@rovixjs/http";

interface CreateUserPayload {
  name: string;
  email: string;
}

r.post("/api/users", async (req) => {
  // Parses JSON with prototype defense and 1MB size limit
  const body = await parseJsonBody<CreateUserPayload>(req, {
    maxBytes: 512 * 1024, // Optional custom limit: 512 KB
  });

  if (!body.name || !body.email) {
    throw new BadRequestError("Missing required name or email");
  }

  return jsonResponse({ created: body }, 201);
});
```

### 4.2. Parsing URL-Encoded HTML Forms
```typescript
import { parseUrlEncodedBody, jsonResponse } from "@rovixjs/http";

r.post("/submit-form", async (req) => {
  // Automatically decodes spaces (+ and %20) and collects repeated keys into arrays
  const form = await parseUrlEncodedBody<{ username: string; tags: string[] }>(req);
  return jsonResponse({ received: form });
});
```

### 4.3. Parsing Multipart File Uploads (RFC 2046)
```typescript
import { parseMultipartBody, jsonResponse } from "@rovixjs/http";

r.post("/api/upload", async (req) => {
  // Parses boundary, text fields, and file buffers up to 10MB
  const multipart = await parseMultipartBody(req, {
    maxBytes: 10 * 1024 * 1024, // 10 MB limit
  });

  const avatar = multipart.files.find((f) => f.name === "avatar");
  if (!avatar) {
    return jsonResponse({ error: "No avatar file provided" }, 400);
  }

  console.log(`Uploaded file: ${avatar.filename}`);
  console.log(`MIME type: ${avatar.contentType}`);
  console.log(`File size: ${avatar.size} bytes`);

  // Process raw buffer avatar.data
  return jsonResponse({
    filename: avatar.filename,
    size: avatar.size,
    contentType: avatar.contentType,
  });
});
```

---

## 5. Defense-in-Depth Security Mechanisms

### 5.1. Prototype Pollution Defense
If a malicious client submits:
```json
{
  "__proto__": {
    "admin": true
  },
  "constructor": {
    "prototype": {
      "isAdmin": true
    }
  }
}
```
RovixJS's JSON and form decoders explicitly sanitize keys during object construction:
- `__proto__`, `constructor`, and `prototype` properties are stripped.
- Global `Object.prototype` remains untouched.

### 5.2. Streaming Chunk Bounds & Fast Fail
RovixJS checks the payload size in two stages:
1. **Header Fast-Fail**: If `Content-Length` exceeds `maxBytes`, RovixJS aborts immediately before reading a single byte from the socket.
2. **Chunk Accumulation Gate**: If `Content-Length` is omitted or spoofed (chunked transfer encoding), bytes are counted as chunks arrive from the network. If accumulated bytes exceed `maxBytes`, the socket stream is destroyed immediately, emitting `413 Payload Too Large` (`ROVIX_BODY_TOO_LARGE`).

### 5.3. Filename Path-Traversal Sanitization
For file uploads, user-supplied filenames like `../../etc/passwd` or `C:\Windows\System32\cmd.exe` are sanitized via internal path-safety utilities, retaining only the safe base filename.

---

## 6. Next Steps

- Integrate schema validation with [Validation & Standard Schema v1](../validation/VALIDATION.md).
- Explore the complete [Defense-in-Depth Security Suite](../security/SECURITY.md).
