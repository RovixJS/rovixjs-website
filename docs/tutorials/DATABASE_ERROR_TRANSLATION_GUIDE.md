# Database Domain Error Translation & RFC 7807 Details Guide

**Framework Packages:** `@rovixjs/http`, `@rovixjs/database`, `@rovixjs/db-drizzle`, `@rovixjs/logger-pino`  
**Audience:** Backend Developers, SREs  
**Level:** Intermediate  
**Prerequisites:** [Database Integration](../database/DATABASE_INTEGRATION.md), [Logging & Error Handling](../observability/LOGGING_AND_ERRORS.md)  
**Related Guides:** [Complete Users CRUD Tutorial](./CRUD_TUTORIAL.md)

---

## 1. What Is This & Why Does It Exist?

Database drivers throw low-level exceptions containing internal table names, constraint names, and engine codes (such as PostgreSQL `23505` unique violation or `23503` foreign key violation). Because RovixJS exposes native ORM clients without synthetic query wrappers (`ADR-017`), your repository or service boundary should translate known driver errors into typed `HttpError` instances while keeping `{ cause }` for server-side structured Pino logs.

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

## 3. Error Translator Implementation & DI Service Wiring

Notice how `getDrizzleToken()` provides the Drizzle DI token and `createLoggingFeature({ options: { level, redact } })` places `level`/`redact` inside `options`:

```typescript
import {
  BadRequestError,
  ConflictError,
  HttpError,
  InternalServerError,
  ServiceUnavailableError,
} from "@rovixjs/http";
import { getDrizzleToken, type DrizzleDatabaseLike } from "@rovixjs/db-drizzle";
import { createLoggingFeature } from "@rovixjs/logger-pino";
import { createNodeHttpApplication } from "@rovixjs/node";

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

  constructor(private readonly db: DrizzleDatabaseLike) {}

  async runWrite(): Promise<void> {
    try {
      await this.db.execute?.("INSERT INTO ...");
    } catch (cause) {
      throw translateDatabaseError(cause);
    }
  }
}

// Application setup with structured redaction:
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

## 4. Client Response vs Internal Log Separation

Client receives a sanitized RFC 7807 `409 Conflict` payload (`type: "https://rovixjs.dev/errors/409"`), while `createHttpErrorHandler`'s `onError(event)` delivers `event.error` (including `.cause`) and `event.correlationId` to Pino for internal SRE diagnosis.

---

## 5. Next Steps

- [Logging & Error Handling](../observability/LOGGING_AND_ERRORS.md)
- [Drizzle ORM Guide](../database/DRIZZLE_ORM.md)
