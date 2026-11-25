// AUTO-GENERATED from docs/tutorials/DATABASE_ERROR_TRANSLATION_GUIDE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "database-error-translation-guide",
  "title": "Database Error Translation",
  "section": "Tutorials",
  "description": "Translate PostgreSQL and MySQL constraint codes into sanitized HTTP 400/409 Problem Details while logging full causes safely.",
  "keywords": [
    "database errors",
    "23505",
    "conflict",
    "problem details",
    "cause",
    "translation"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist",
      "text": "1. What Is This & Why Does It Exist?",
      "level": 2
    },
    {
      "id": "2-database-driver-error-mapping",
      "text": "2. Database Driver Error Mapping",
      "level": 2
    },
    {
      "id": "3-error-translator-implementation-&-di-service-wiring",
      "text": "3. Error Translator Implementation & DI Service Wiring",
      "level": 2
    },
    {
      "id": "4-client-response-vs-internal-log-separation",
      "text": "4. Client Response vs Internal Log Separation",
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
      "text": "Database drivers throw low-level exceptions containing internal table names, constraint names, and engine codes (such as PostgreSQL `23505` unique violation or `23503` foreign key violation). Because RovixJS exposes native ORM clients without synthetic query wrappers (`ADR-017`), your repository or service boundary should translate known driver errors into typed `HttpError` instances while keeping `{ cause }` for server-side structured Pino logs."
    },
    {
      "title": "2. Database Driver Error Mapping",
      "table": {
        "headers": [
          "Engine Code",
          "Constraint Category",
          "Mapped `HttpError` Class",
          "HTTP Status"
        ],
        "rows": [
          [
            "PG `23505` / MySQL `1062`",
            "Unique constraint violation",
            "`ConflictError`",
            "`409 Conflict`"
          ],
          [
            "PG `23503` / MySQL `1452`",
            "Foreign key violation",
            "`BadRequestError`",
            "`400 Bad Request`"
          ],
          [
            "PG `23502` / MySQL `1048`",
            "Not-null constraint violation",
            "`BadRequestError`",
            "`400 Bad Request`"
          ],
          [
            "PG `22P02`",
            "Invalid text/UUID syntax",
            "`BadRequestError`",
            "`400 Bad Request`"
          ],
          [
            "PG `40001`",
            "Serialization deadlock (retryable)",
            "`ServiceUnavailableError`",
            "`503 Service Unavailable`"
          ],
          [
            "Unknown / unexpected",
            "Unmapped internal error",
            "`InternalServerError`",
            "`500 Internal Server Error`"
          ]
        ]
      }
    },
    {
      "title": "3. Error Translator Implementation & DI Service Wiring",
      "text": "Notice how `getDrizzleToken()` provides the Drizzle DI token and `createLoggingFeature({ options: { level, redact } })` places `level`/`redact` inside `options`:",
      "code": {
        "id": "database-error-translation-guide-code-1",
        "language": "typescript",
        "filename": "database-error-translation-guide-1.ts",
        "content": "import {\n  BadRequestError,\n  ConflictError,\n  HttpError,\n  InternalServerError,\n  ServiceUnavailableError,\n} from \"@rovixjs/http\";\nimport { getDrizzleToken, type DrizzleDatabaseLike } from \"@rovixjs/db-drizzle\";\nimport { createLoggingFeature } from \"@rovixjs/logger-pino\";\nimport { createNodeHttpApplication } from \"@rovixjs/node\";\n\ninterface DatabaseDriverError {\n  readonly code?: string | number | undefined;\n  readonly errno?: number | undefined;\n}\n\nexport function translateDatabaseError(\n  error: unknown,\n  fallbackMessage = \"Database operation failed.\",\n): HttpError {\n  if (error instanceof HttpError) {\n    return error;\n  }\n\n  const dbErr = error as DatabaseDriverError | undefined;\n  const code = String(dbErr?.code ?? dbErr?.errno ?? \"\");\n\n  switch (code) {\n    case \"23505\":\n    case \"1062\":\n      return new ConflictError(\"A resource with this unique value already exists.\", {\n        cause: error,\n      });\n    case \"23503\":\n    case \"1452\":\n      return new BadRequestError(\"Referenced foreign record does not exist.\", {\n        cause: error,\n      });\n    case \"23502\":\n    case \"1048\":\n      return new BadRequestError(\"A required field was omitted.\", {\n        cause: error,\n      });\n    case \"22P02\":\n      return new BadRequestError(\"Malformed identifier or field format.\", {\n        cause: error,\n      });\n    case \"40001\":\n      return new ServiceUnavailableError(\"Transaction conflict; please retry request.\", {\n        cause: error,\n      });\n    default:\n      return new InternalServerError(fallbackMessage, {\n        cause: error,\n      });\n  }\n}\n\nexport const DB_TOKEN = getDrizzleToken<DrizzleDatabaseLike>(\"primary\");\n\nexport class AccountRepository {\n  static readonly inject = [DB_TOKEN] as const;\n\n  constructor(private readonly db: DrizzleDatabaseLike) {}\n\n  async runWrite(): Promise<void> {\n    try {\n      await this.db.execute?.(\"INSERT INTO ...\");\n    } catch (cause) {\n      throw translateDatabaseError(cause);\n    }\n  }\n}\n\n// Application setup with structured redaction:\nexport function createExampleApp() {\n  return createNodeHttpApplication({\n    features: [\n      createLoggingFeature({\n        options: {\n          level: \"info\",\n          redact: [\"req.headers.authorization\", \"password\", \"token\"],\n        },\n      }),\n    ],\n  });\n}",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "4. Client Response vs Internal Log Separation",
      "text": "Client receives a sanitized RFC 7807 `409 Conflict` payload (`type: \"https://rovixjs.dev/errors/409\"`), while `createHttpErrorHandler`'s `onError(event)` delivers `event.error` (including `.cause`) and `event.correlationId` to Pino for internal SRE diagnosis."
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Logging & Error Handling](/docs/logging-and-error-handling)",
        "[Drizzle ORM Guide](/docs/drizzle-orm)"
      ]
    }
  ]
};

export default doc;
