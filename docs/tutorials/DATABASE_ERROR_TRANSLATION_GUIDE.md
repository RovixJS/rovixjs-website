# Database Domain Error Translation & RFC 7807 Details Guide

**Framework Packages:** `@rovixjs-internal/http`, `@rovixjs-internal/database`, `@rovixjs-internal/db-drizzle`, `@rovixjs-internal/logger-pino`  
**Audience:** Backend Developers, SREs  
**Level:** Intermediate  
**Prerequisites:** [Database Integration](../database/DATABASE_INTEGRATION.md), [Logging & Error Correlation](../observability/LOGGING_AND_ERRORS.md)  
**Related Guides:** [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)

---

## 1. Learn: Protecting Internal Schema Details at Repository Boundaries

Database drivers throw raw engine errors exposing table names, SQL constraint names, and internal codes (such as PostgreSQL `23505` unique violation or `23503` foreign key violation). Because RovixJS injects native ORM clients without synthetic query wrappers (`ADR-017`), repositories should translate driver errors into typed `HttpError` instances while attaching the original `{ cause }` for structured Pino diagnostics.

---

## 2. Database Driver Error Mapping

| Engine Code | Constraint Category | Mapped `HttpError` Class | HTTP Status |
| :--- | :--- | :--- | :--- |
| PG `23505` / MySQL `1062` | Unique constraint violation | `ConflictError` | `409 Conflict` |
| PG `23503` / MySQL `1452` | Foreign key violation | `BadRequestError` | `400 Bad Request` |
| PG `23502` / MySQL `1048` | Not-null constraint violation | `BadRequestError` | `400 Bad Request` |
| PG `22P02` | Invalid text/UUID syntax | `BadRequestError` | `400 Bad Request` |
| PG `40001` | Serialization deadlock (retryable) | `ServiceUnavailableError` | `503 Service Unavailable` |
| Unknown / unexpected | Unmapped internal error | `InternalServerError` | `500 Internal Server Error` |

---

## 3. Build: Error Translator & DI Repository Example

Notice `getDrizzleToken()` provides the Drizzle DI token cleanly and `createLoggingFeature({ options: { level, redact } })` places `level`/`redact` inside `options`:

**File:** `src/account-repository.ts`

```ts
import {
  BadRequestError,
  ConflictError,
  HttpError,
  InternalServerError,
  ServiceUnavailableError,
} from "@rovixjs-internal/http";
import { getDrizzleToken, type DrizzleDatabaseLike } from "@rovixjs-internal/db-drizzle";
import { createLoggingFeature } from "@rovixjs-internal/logger-pino";
import { createNodeHttpApplication } from "@rovixjs-internal/node";

interface DatabaseDriverError {
  readonly code?: string | number | undefined;
  readonly errno?: number | undefined;
}

export function translateDatabaseError(
  error: unknown,
  fallbackMessage = "Database operation failed.",
): HttpError {
  if (error instanceof HttpError) {
    return error;
  }

  const dbErr = error as DatabaseDriverError | undefined;
  const code = String(dbErr?.code ?? dbErr?.errno ?? "");

  switch (code) {
    case "23505":
    case "1062":
      return new ConflictError("A resource with this unique value already exists.", {
        cause: error,
      });
    case "23503":
    case "1452":
      return new BadRequestError("Referenced foreign record does not exist.", {
        cause: error,
      });
    case "23502":
    case "1048":
      return new BadRequestError("A required field was omitted.", {
        cause: error,
      });
    case "22P02":
      return new BadRequestError("Malformed identifier or field format.", {
        cause: error,
      });
    case "40001":
      return new ServiceUnavailableError("Transaction conflict; please retry request.", {
        cause: error,
      });
    default:
      return new InternalServerError(fallbackMessage, {
        cause: error,
      });
  }
}

export const DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>("primary");

export class AccountRepository {
  static readonly inject = [DB_TOKEN] as const;
  private readonly db: DrizzleDatabaseLike;

  constructor(db: DrizzleDatabaseLike) {
    this.db = db;
  }

  async runWrite(): Promise<void> {
    try {
      await this.db.execute?.("INSERT INTO ...");
    } catch (cause) {
      throw translateDatabaseError(cause);
    }
  }
}

export function createExampleApp() {
  return createNodeHttpApplication({
    features: [
      createLoggingFeature({
        options: {
          level: "info",
          redact: ["req.headers.authorization", "password", "token"],
        },
      }),
    ],
  });
}
```

---

## 4. Client Response vs Internal Log Separation & Verify

- **HTTP Client**: Receives a sanitized RFC 7807 `409 Conflict` payload (`type: "https://rovixjs.dev/errors/409"`), leaking zero table/index names.
- **Server Telemetry**: `createHttpErrorHandler`'s `logger(event)` callback receives `event.error` (preserving `.cause`) and `event.correlationId` so SREs can trace the underlying driver failure.
- **Quick Verification**: Pass `{ code: "23505" }` to `translateDatabaseError(...)` inside a unit test and assert `result instanceof ConflictError && result.statusCode === 409 && result.cause`.

---

## 5. Next Steps

- [Logging & Error Correlation](../observability/LOGGING_AND_ERRORS.md)
- [Drizzle ORM Guide](../database/DRIZZLE_ORM.md)
