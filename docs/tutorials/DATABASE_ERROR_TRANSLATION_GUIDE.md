# Database Domain Error Translation & RFC 7807 Details Guide

**Framework Package:** `@rovixjs/http`, `@rovixjs/database`, `@rovixjs/logger-pino`  
**Audience:** Backend Developers, Database Engineers, DevOps  
**Level:** Intermediate to Advanced  
**Prerequisites:** Familiarity with relational databases (PostgreSQL, MySQL, SQLite) and RFC 7807 Problem Details  
**Related Guides:** [Logging & Error Handling](../observability/LOGGING_AND_ERRORS.md), [Database Integration & Registry](../database/DATABASE_INTEGRATION.md), [Drizzle ORM Guide](../database/DRIZZLE_ORM.md)  

---

## 1. What Is This & Why Does It Exist?

When database constraints are violated (e.g., unique email collisions, foreign key mismatches, or malformed UUID formats), database drivers throw low-level driver-specific errors containing SQL statements, internal table schemas, and cryptic database error codes (such as PostgreSQL `23505` or `23503`).

If these raw driver errors escape to HTTP clients:
1. **Security Vulnerability**: Internal database schema, column names, table topology, and credentials leak to malicious callers.
2. **Poor Developer Experience**: Client applications receive unstandardized `500 Internal Server Error` responses instead of actionable `409 Conflict` or `400 Bad Request` messages.

### The RovixJS Approach: Clean Domain Boundary Translation
In RovixJS, database adapters adhere to **ADR-017 (ORM Independence)**. The framework never wraps database clients in synthetic ORM facades. Instead, database domain translation is handled at the service or repository boundary by translating native driver codes to typed `HttpError` instances while retaining the underlying driver exception in `{ cause }` for internal structured logging.

---

## 2. Architecture & Design Principles

```text
Database Constraint Violation (e.g., Postgres error code 23505)
  │
  ▼
[Repository / Service Layer]
  │
  ▼
[translateDatabaseError(error)]
  ├── Code 23505 ──► ConflictError (HTTP 409) + sanitized client message
  ├── Code 23503 ──► BadRequestError (HTTP 400) + foreign key message
  ├── Code 22P02 ──► BadRequestError (HTTP 400) + invalid syntax message
  └── Unknown ────► InternalServerError (HTTP 500)
  │
  ▼
[RovixJS Central Error Handler]
  ├── Internal Log: Emits structured Pino JSON log with full root { cause } & stack trace
  └── HTTP Client: Returns sanitized RFC 7807 Problem Details payload with correlation ID
```

---

## 3. Database Driver Error Codes Reference

### PostgreSQL / Node-Postgres (`pg`)

| Postgres Code | Constraint Category | Target HTTP Status | Typed RovixJS Exception | Client-Safe Detail |
|---|---|---|---|---|
| `23505` | `unique_violation` | `409 Conflict` | `ConflictError` | "A resource with this unique value already exists." |
| `23503` | `foreign_key_violation` | `400 Bad Request` | `BadRequestError` | "Referenced foreign entity does not exist." |
| `23502` | `not_null_violation` | `400 Bad Request` | `BadRequestError` | "A required field was missing or null." |
| `23514` | `check_violation` | `400 Bad Request` | `BadRequestError` | "Submitted data violates a domain check constraint." |
| `22P02` | `invalid_text_representation` | `400 Bad Request` | `BadRequestError` | "Invalid data format or malformed identifier." |
| `40001` | `serialization_failure` | `503 Service Unavailable` | `HttpError(503)` | "Database transaction conflict; please retry request." |
| `57014` | `query_canceled` | `408 Request Timeout` | `HttpError(408)` | "Database query execution was aborted." |

### MySQL (`mysql2`)

| MySQL Code | MySQL Constant | Target HTTP Status | Typed Exception |
|---|---|---|---|
| `1062` | `ER_DUP_ENTRY` | `409 Conflict` | `ConflictError` |
| `1452` | `ER_NO_REFERENCED_ROW_2` | `400 Bad Request` | `BadRequestError` |
| `1048` | `ER_BAD_NULL_ERROR` | `400 Bad Request` | `BadRequestError` |

---

## 4. Complete Implementation

### Step 1: Implement the Universal Error Translator (`src/shared/database-error-translator.ts`)

```typescript
import {
  BadRequestError,
  ConflictError,
  HttpError,
} from "@rovixjs/http";

interface DatabaseDriverError {
  code?: string | number;
  errno?: number;
  detail?: string;
  table?: string;
  constraint?: string;
  message?: string;
}

export function translateDatabaseError(
  error: unknown,
  fallbackMessage = "Database operation failed"
): HttpError {
  if (error instanceof HttpError) {
    return error;
  }

  const dbErr = error as DatabaseDriverError | undefined;
  const code = String(dbErr?.code ?? dbErr?.errno ?? "");

  switch (code) {
    // 1. PostgreSQL unique_violation / MySQL ER_DUP_ENTRY
    case "23505":
    case "1062": {
      const field = dbErr?.constraint ?? "field";
      return new ConflictError(
        `A record with this unique identifier or field already exists.`,
        { cause: error }
      );
    }

    // 2. PostgreSQL foreign_key_violation / MySQL ER_NO_REFERENCED_ROW_2
    case "23503":
    case "1452": {
      return new BadRequestError(
        `Referenced relationship or foreign record does not exist.`,
        { cause: error }
      );
    }

    // 3. PostgreSQL not_null_violation / MySQL ER_BAD_NULL_ERROR
    case "23502":
    case "1048": {
      return new BadRequestError(
        `A required database attribute was not provided.`,
        { cause: error }
      );
    }

    // 4. PostgreSQL invalid_text_representation (e.g. malformed UUID)
    case "22P02": {
      return new BadRequestError(
        `Invalid identifier or numeric format passed to query.`,
        { cause: error }
      );
    }

    // 5. Transaction serialization failure (retryable)
    case "40001": {
      return new HttpError(
        503,
        "Database transaction concurrency conflict. Please retry your request.",
        { code: "ROVIX_DB_CONCURRENCY_ERROR", cause: error }
      );
    }

    // Default: mask internal database structure from public clients
    default: {
      return new HttpError(
        500,
        fallbackMessage,
        { code: "ROVIX_INTERNAL_DB_ERROR", cause: error }
      );
    }
  }
}
```

### Step 2: Integrate into Domain Service (`src/features/users/user.service.ts`)

```typescript
import { DRIZZLE_TOKEN } from "@rovixjs/db-drizzle";
import type { DrizzleDatabase } from "@rovixjs/db-drizzle";
import { usersTable } from "./user.schema.js";
import { translateDatabaseError } from "../../shared/database-error-translator.js";

export class UserService {
  static readonly inject = [DRIZZLE_TOKEN] as const;

  constructor(private readonly db: DrizzleDatabase) {}

  async createUser(input: { email: string; name: string }) {
    try {
      const [inserted] = await this.db
        .insert(usersTable)
        .values({
          email: input.email,
          name: input.name,
        })
        .returning();

      return inserted;
    } catch (err: unknown) {
      // Cleanly intercept and translate SQL constraint failure
      throw translateDatabaseError(err, "Failed to create user record");
    }
  }
}
```

### Step 3: Application Assembly with Centralized Pino Logging (`src/server.ts`)

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import { createLoggingFeature, LOGGER_TOKEN } from "@rovixjs/logger-pino";
import type { PinoLogger } from "@rovixjs/logger-pino";
import { UserService } from "./features/users/user.service.js";

export const app = createNodeHttpApplication({
  configuration: configSnapshot,
  features: [
    createLoggingFeature({
      level: "info",
      redact: ["req.headers.authorization", "password", "token"],
    }),
  ],
});
```

---

## 5. Verification with cURL & Structured Log Evidence

### Scenario: Duplicate Email Registration

When a client POSTs an email that already exists in the database:

#### 1. HTTP Client Response (Clean, Sanitized RFC 7807 Problem Details)
```http
HTTP/1.1 409 Conflict
Content-Type: application/problem+json; charset=utf-8
x-correlation-id: req_9fa81c3b-4191-4e78-9580-b7470f1a9a83

{
  "type": "https://rovixjs.org/errors/conflict",
  "title": "Conflict",
  "status": 409,
  "code": "ROVIX_CONFLICT",
  "detail": "A record with this unique identifier or field already exists.",
  "instance": "/api/users",
  "correlationId": "req_9fa81c3b-4191-4e78-9580-b7470f1a9a83"
}
```

#### 2. Internal Server Console Log (Full Root Cause Preserved via Pino)
```json
{
  "level": 40,
  "time": 1732478400000,
  "correlationId": "req_9fa81c3b-4191-4e78-9580-b7470f1a9a83",
  "msg": "Domain operation failed due to database constraint violation",
  "err": {
    "type": "ConflictError",
    "message": "A record with this unique identifier or field already exists.",
    "code": "ROVIX_CONFLICT",
    "cause": {
      "code": "23505",
      "detail": "Key (email)=(john@example.com) already exists.",
      "table": "users",
      "constraint": "users_email_unique",
      "routine": "ExecConstraints"
    }
  }
}
```

Notice the crucial architectural separation:
- The **client** receives a friendly, RFC 7807 status 409 without internal SQL table details.
- The **SRE / DevOps team** has the full database diagnostic stack trace linked by `correlationId`.

---

## 6. Common Mistakes to Avoid

1. **Leaking Raw Driver Errors Directly to Clients**:
   - ❌ *Mistake*: Letting PostgreSQL syntax or constraint errors throw directly to `res.end()`.
   - ✅ *Fix*: Always intercept via `translateDatabaseError()` at the repository or service boundary.
2. **Discarding the Root `{ cause }`**:
   - ❌ *Mistake*: Writing `throw new ConflictError("Email exists")` without attaching `{ cause: err }`. When debugging production incidents, the original SQL error code and detail are lost.
   - ✅ *Fix*: Always pass `{ cause: error }` into `HttpError` options.
3. **Translating Errors Inside HTTP Route Handlers**:
   - ❌ *Mistake*: Repeating `try { ... } catch (err)` SQL translation blocks inside every single controller method.
   - ✅ *Fix*: Centralize translation in domain services or data access repositories.

---

## 7. Next Steps

- Review the [Logging & Error Handling Guide](../observability/LOGGING_AND_ERRORS.md) for RFC 7807 specifications.
- Explore the [Drizzle ORM Guide](../database/DRIZZLE_ORM.md) for database connection pooling.
- Follow the [Complete Users CRUD Master Tutorial](../tutorials/CRUD_TUTORIAL.md).
