// AUTO-GENERATED from docs/api-reference/API_DATABASE.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "api-database",
  "title": "API Reference — Database & ORM Adapters",
  "section": "API Reference",
  "description": "Complete AST-verified symbol reference for database, db-drizzle, db-prisma, and db-mongoose (102 exports).",
  "keywords": [
    "api",
    "database",
    "db-drizzle",
    "db-prisma",
    "db-mongoose",
    "DatabaseRegistry"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "packages-covered",
      "text": "Packages Covered",
      "level": 2
    },
    {
      "id": "@rovixjs-internaldatabase",
      "text": "`@rovixjs-internal/database`",
      "level": 2
    },
    {
      "id": "aggregatedatabasehealth",
      "text": "`AggregateDatabaseHealth`",
      "level": 3
    },
    {
      "id": "cleardatabasetokencache",
      "text": "`clearDatabaseTokenCache`",
      "level": 3
    },
    {
      "id": "createdatabaseconnection",
      "text": "`createDatabaseConnection`",
      "level": 3
    },
    {
      "id": "createdatabaseconnectionoptions",
      "text": "`CreateDatabaseConnectionOptions`",
      "level": 3
    },
    {
      "id": "createdatabasefeature",
      "text": "`createDatabaseFeature`",
      "level": 3
    },
    {
      "id": "createdatabasehealthcheck",
      "text": "`createDatabaseHealthCheck`",
      "level": 3
    },
    {
      "id": "createdatabasehealthchecker",
      "text": "`createDatabaseHealthChecker`",
      "level": 3
    },
    {
      "id": "createdatabaseregistry",
      "text": "`createDatabaseRegistry`",
      "level": 3
    },
    {
      "id": "createdatabasetoken",
      "text": "`createDatabaseToken`",
      "level": 3
    },
    {
      "id": "createmockdatabaseadapter",
      "text": "`createMockDatabaseAdapter`",
      "level": 3
    },
    {
      "id": "createunavailableconnection",
      "text": "`createUnavailableConnection`",
      "level": 3
    },
    {
      "id": "createunavailableconnectionoptions",
      "text": "`CreateUnavailableConnectionOptions`",
      "level": 3
    },
    {
      "id": "databaseadapter",
      "text": "`DatabaseAdapter`",
      "level": 3
    },
    {
      "id": "databaseconnection",
      "text": "`DatabaseConnection`",
      "level": 3
    },
    {
      "id": "databaseconnectionerror",
      "text": "`DatabaseConnectionError`",
      "level": 3
    },
    {
      "id": "databaseconnectionoptions",
      "text": "`DatabaseConnectionOptions`",
      "level": 3
    },
    {
      "id": "databasedisposalerror",
      "text": "`DatabaseDisposalError`",
      "level": 3
    },
    {
      "id": "databaseduplicateconnectionerror",
      "text": "`DatabaseDuplicateConnectionError`",
      "level": 3
    },
    {
      "id": "databaseerror",
      "text": "`DatabaseError`",
      "level": 3
    },
    {
      "id": "databaseerroroptions",
      "text": "`DatabaseErrorOptions`",
      "level": 3
    },
    {
      "id": "databasefeatureoptions",
      "text": "`DatabaseFeatureOptions`",
      "level": 3
    },
    {
      "id": "databasehealthcheck",
      "text": "`DatabaseHealthCheck`",
      "level": 3
    },
    {
      "id": "databasehealthchecker",
      "text": "`DatabaseHealthChecker`",
      "level": 3
    },
    {
      "id": "databasehealthstatus",
      "text": "`DatabaseHealthStatus`",
      "level": 3
    },
    {
      "id": "databasehealthstatustype",
      "text": "`DatabaseHealthStatusType`",
      "level": 3
    },
    {
      "id": "databaseinitializationerror",
      "text": "`DatabaseInitializationError`",
      "level": 3
    },
    {
      "id": "databasekind",
      "text": "`DatabaseKind`",
      "level": 3
    },
    {
      "id": "databaselifecyclestate",
      "text": "`DatabaseLifecycleState`",
      "level": 3
    },
    {
      "id": "databasenotfounderror",
      "text": "`DatabaseNotFoundError`",
      "level": 3
    },
    {
      "id": "databaseregistration",
      "text": "`DatabaseRegistration`",
      "level": 3
    },
    {
      "id": "databaseregistry",
      "text": "`DatabaseRegistry`",
      "level": 3
    },
    {
      "id": "databasetransactional",
      "text": "`DatabaseTransactional`",
      "level": 3
    },
    {
      "id": "databasetransactioncontext",
      "text": "`DatabaseTransactionContext`",
      "level": 3
    },
    {
      "id": "definedatabasefeature",
      "text": "`defineDatabaseFeature`",
      "level": 3
    },
    {
      "id": "getdatabaseconnectiontoken",
      "text": "`getDatabaseConnectionToken`",
      "level": 3
    },
    {
      "id": "getdatabasetoken",
      "text": "`getDatabaseToken`",
      "level": 3
    },
    {
      "id": "isolationlevel",
      "text": "`IsolationLevel`",
      "level": 3
    },
    {
      "id": "mockdatabaseadapter",
      "text": "`MockDatabaseAdapter`",
      "level": 3
    },
    {
      "id": "mockdatabaseadapteroptions",
      "text": "`MockDatabaseAdapterOptions`",
      "level": 3
    },
    {
      "id": "mockdatabaseclient",
      "text": "`MockDatabaseClient`",
      "level": 3
    },
    {
      "id": "normalizeconnectionname",
      "text": "`normalizeConnectionName`",
      "level": 3
    },
    {
      "id": "redactdatabaseerror",
      "text": "`redactDatabaseError`",
      "level": 3
    },
    {
      "id": "redactdatabasesecrets",
      "text": "`redactDatabaseSecrets`",
      "level": 3
    },
    {
      "id": "redactdatabaseurl",
      "text": "`redactDatabaseUrl`",
      "level": 3
    },
    {
      "id": "registerdatabaseconnection",
      "text": "`registerDatabaseConnection`",
      "level": 3
    },
    {
      "id": "registerdatabaseconnectionoptions",
      "text": "`RegisterDatabaseConnectionOptions`",
      "level": 3
    },
    {
      "id": "transactionoptions",
      "text": "`TransactionOptions`",
      "level": 3
    },
    {
      "id": "@rovixjs-internaldb-drizzle",
      "text": "`@rovixjs-internal/db-drizzle`",
      "level": 2
    },
    {
      "id": "createdrizzleadapter",
      "text": "`createDrizzleAdapter`",
      "level": 3
    },
    {
      "id": "createdrizzlefeature",
      "text": "`createDrizzleFeature`",
      "level": 3
    },
    {
      "id": "createunavailabledrizzleclient",
      "text": "`createUnavailableDrizzleClient`",
      "level": 3
    },
    {
      "id": "definedrizzlefeature",
      "text": "`defineDrizzleFeature`",
      "level": 3
    },
    {
      "id": "drizzleadapteroptions",
      "text": "`DrizzleAdapterOptions`",
      "level": 3
    },
    {
      "id": "drizzleconnectionoptions",
      "text": "`DrizzleConnectionOptions`",
      "level": 3
    },
    {
      "id": "drizzledatabasefactory",
      "text": "`DrizzleDatabaseFactory`",
      "level": 3
    },
    {
      "id": "drizzledatabaselike",
      "text": "`DrizzleDatabaseLike`",
      "level": 3
    },
    {
      "id": "drizzlefeatureoptions",
      "text": "`DrizzleFeatureOptions`",
      "level": 3
    },
    {
      "id": "drizzleinstancedescriptor",
      "text": "`DrizzleInstanceDescriptor`",
      "level": 3
    },
    {
      "id": "drizzlesource",
      "text": "`DrizzleSource`",
      "level": 3
    },
    {
      "id": "getdrizzleclient",
      "text": "`getDrizzleClient`",
      "level": 3
    },
    {
      "id": "getdrizzleconnectiontoken",
      "text": "`getDrizzleConnectionToken`",
      "level": 3
    },
    {
      "id": "getdrizzletoken",
      "text": "`getDrizzleToken`",
      "level": 3
    },
    {
      "id": "isdrizzleclientavailable",
      "text": "`isDrizzleClientAvailable`",
      "level": 3
    },
    {
      "id": "@rovixjs-internaldb-prisma",
      "text": "`@rovixjs-internal/db-prisma`",
      "level": 2
    },
    {
      "id": "createprismaadapter",
      "text": "`createPrismaAdapter`",
      "level": 3
    },
    {
      "id": "createprismafeature",
      "text": "`createPrismaFeature`",
      "level": 3
    },
    {
      "id": "createunavailableprismaclient",
      "text": "`createUnavailablePrismaClient`",
      "level": 3
    },
    {
      "id": "defineprismafeature",
      "text": "`definePrismaFeature`",
      "level": 3
    },
    {
      "id": "getprismaclient",
      "text": "`getPrismaClient`",
      "level": 3
    },
    {
      "id": "getprismaconnectiontoken",
      "text": "`getPrismaConnectionToken`",
      "level": 3
    },
    {
      "id": "getprismatoken",
      "text": "`getPrismaToken`",
      "level": 3
    },
    {
      "id": "isprismaclientavailable",
      "text": "`isPrismaClientAvailable`",
      "level": 3
    },
    {
      "id": "prismaadapteroptions",
      "text": "`PrismaAdapterOptions`",
      "level": 3
    },
    {
      "id": "prismaclientconstructor",
      "text": "`PrismaClientConstructor`",
      "level": 3
    },
    {
      "id": "prismaclientfactory",
      "text": "`PrismaClientFactory`",
      "level": 3
    },
    {
      "id": "prismaclientlike",
      "text": "`PrismaClientLike`",
      "level": 3
    },
    {
      "id": "prismaclientsource",
      "text": "`PrismaClientSource`",
      "level": 3
    },
    {
      "id": "prismaconnectionoptions",
      "text": "`PrismaConnectionOptions`",
      "level": 3
    },
    {
      "id": "prismafeatureoptions",
      "text": "`PrismaFeatureOptions`",
      "level": 3
    },
    {
      "id": "@rovixjs-internaldb-mongoose",
      "text": "`@rovixjs-internal/db-mongoose`",
      "level": 2
    },
    {
      "id": "createmongooseadapter",
      "text": "`createMongooseAdapter`",
      "level": 3
    },
    {
      "id": "createmongoosefeature",
      "text": "`createMongooseFeature`",
      "level": 3
    },
    {
      "id": "createunavailablemongooseclient",
      "text": "`createUnavailableMongooseClient`",
      "level": 3
    },
    {
      "id": "createunavailablemongoosemodel",
      "text": "`createUnavailableMongooseModel`",
      "level": 3
    },
    {
      "id": "definemongoosefeature",
      "text": "`defineMongooseFeature`",
      "level": 3
    },
    {
      "id": "getmongooseclient",
      "text": "`getMongooseClient`",
      "level": 3
    },
    {
      "id": "getmongooseconnectiontoken",
      "text": "`getMongooseConnectionToken`",
      "level": 3
    },
    {
      "id": "getmongoosemodel",
      "text": "`getMongooseModel`",
      "level": 3
    },
    {
      "id": "getmongoosemodeltoken",
      "text": "`getMongooseModelToken`",
      "level": 3
    },
    {
      "id": "getmongoosetoken",
      "text": "`getMongooseToken`",
      "level": 3
    },
    {
      "id": "ismongooseclientavailable",
      "text": "`isMongooseClientAvailable`",
      "level": 3
    },
    {
      "id": "ismongoosemodelavailable",
      "text": "`isMongooseModelAvailable`",
      "level": 3
    },
    {
      "id": "mongooseadapteroptions",
      "text": "`MongooseAdapterOptions`",
      "level": 3
    },
    {
      "id": "mongooseclientsessionlike",
      "text": "`MongooseClientSessionLike`",
      "level": 3
    },
    {
      "id": "mongooseconnectionfactory",
      "text": "`MongooseConnectionFactory`",
      "level": 3
    },
    {
      "id": "mongooseconnectionlike",
      "text": "`MongooseConnectionLike`",
      "level": 3
    },
    {
      "id": "mongooseconnectionoptions",
      "text": "`MongooseConnectionOptions`",
      "level": 3
    },
    {
      "id": "mongoosefeatureoptions",
      "text": "`MongooseFeatureOptions`",
      "level": 3
    },
    {
      "id": "mongooseinstancedescriptor",
      "text": "`MongooseInstanceDescriptor`",
      "level": 3
    },
    {
      "id": "mongoosemodeldefinition",
      "text": "`MongooseModelDefinition`",
      "level": 3
    },
    {
      "id": "mongoosemodellike",
      "text": "`MongooseModelLike`",
      "level": 3
    },
    {
      "id": "mongooseschemalike",
      "text": "`MongooseSchemaLike`",
      "level": 3
    },
    {
      "id": "mongoosesource",
      "text": "`MongooseSource`",
      "level": 3
    },
    {
      "id": "registermongoosemodel",
      "text": "`registerMongooseModel`",
      "level": 3
    },
    {
      "id": "registermongoosemodels",
      "text": "`registerMongooseModels`",
      "level": 3
    }
  ],
  "sections": [
    {
      "title": "Packages Covered",
      "table": {
        "headers": [
          "Package",
          "AST Exports",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/database`",
            "47",
            "Implemented",
            "DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction."
          ],
          [
            "`@rovixjs-internal/db-drizzle`",
            "15",
            "Implemented",
            "Drizzle ORM lifecycle adapter, connection pools, and transaction integration."
          ],
          [
            "`@rovixjs-internal/db-prisma`",
            "15",
            "Implemented",
            "Prisma client lifecycle adapter, interactive transactions, and feature bindings."
          ],
          [
            "`@rovixjs-internal/db-mongoose`",
            "25",
            "Implemented",
            "Mongoose ODM connection registry, model features, and health diagnostics."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/database`",
      "text": "DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. Total AST-verified exports: **47**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`AggregateDatabaseHealth`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`clearDatabaseTokenCache`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`createDatabaseConnection`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`CreateDatabaseConnectionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`createDatabaseFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`createDatabaseHealthCheck`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`createDatabaseHealthChecker`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`createDatabaseRegistry`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`createDatabaseToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`createMockDatabaseAdapter`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`createUnavailableConnection`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`CreateUnavailableConnectionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseAdapter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseConnection`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseConnectionError`",
            "`class`",
            "Exported class from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseConnectionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseDisposalError`",
            "`class`",
            "Exported class from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseDuplicateConnectionError`",
            "`class`",
            "Exported class from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseError`",
            "`class`",
            "Exported class from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseErrorOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseFeatureOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseHealthCheck`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseHealthChecker`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseHealthStatus`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseHealthStatusType`",
            "`type`",
            "Exported type from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseInitializationError`",
            "`class`",
            "Exported class from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseKind`",
            "`type`",
            "Exported type from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseLifecycleState`",
            "`type`",
            "Exported type from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseNotFoundError`",
            "`class`",
            "Exported class from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseRegistration`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseRegistry`",
            "`class`",
            "Exported class from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseTransactional`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`DatabaseTransactionContext`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`defineDatabaseFeature`",
            "`const`",
            "Exported const from `@rovixjs-internal/database`."
          ],
          [
            "`getDatabaseConnectionToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`getDatabaseToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`IsolationLevel`",
            "`type`",
            "Exported type from `@rovixjs-internal/database`."
          ],
          [
            "`MockDatabaseAdapter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`MockDatabaseAdapterOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`MockDatabaseClient`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`normalizeConnectionName`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`redactDatabaseError`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`redactDatabaseSecrets`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`redactDatabaseUrl`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`registerDatabaseConnection`",
            "`function`",
            "Exported function from `@rovixjs-internal/database`."
          ],
          [
            "`RegisterDatabaseConnectionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ],
          [
            "`TransactionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/database`."
          ]
        ]
      }
    },
    {
      "title": "`AggregateDatabaseHealth`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-1",
        "language": "typescript",
        "filename": "api-database-1.ts",
        "content": "export interface AggregateDatabaseHealth {\n    readonly connections: readonly DatabaseHealthStatus[];\n    readonly healthyConnections: number;\n    readonly status: DatabaseHealthStatusType;\n    readonly timestamp: number;\n    readonly totalConnections: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connections`",
            "Required",
            "`readonly DatabaseHealthStatus[]`"
          ],
          [
            "`healthyConnections`",
            "Required",
            "`number`"
          ],
          [
            "`status`",
            "Required",
            "`DatabaseHealthStatusType`"
          ],
          [
            "`timestamp`",
            "Required",
            "`number`"
          ],
          [
            "`totalConnections`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`clearDatabaseTokenCache`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-2",
        "language": "typescript",
        "filename": "api-database-2.ts",
        "content": "export declare function clearDatabaseTokenCache(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`createDatabaseConnection`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-3",
        "language": "typescript",
        "filename": "api-database-3.ts",
        "content": "export declare function createDatabaseConnection<TClient>(options: CreateDatabaseConnectionOptions<TClient>): DatabaseConnection<TClient>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CreateDatabaseConnectionOptions<TClient>`"
          ]
        ]
      }
    },
    {
      "title": "`CreateDatabaseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-4",
        "language": "typescript",
        "filename": "api-database-4.ts",
        "content": "export interface CreateDatabaseConnectionOptions<TClient> {\n    readonly client: TClient;\n    readonly close: (signal?: AbortSignal) => Promise<void> | void;\n    readonly initialState?: DatabaseLifecycleState | undefined;\n    readonly kind: DatabaseKind;\n    readonly name: string;\n    readonly ping?: ((signal?: AbortSignal) => Promise<DatabaseHealthStatus> | DatabaseHealthStatus) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`TClient`"
          ],
          [
            "`close`",
            "Required",
            "`(signal?: AbortSignal) => Promise<void> | void`"
          ],
          [
            "`initialState`",
            "Optional",
            "`DatabaseLifecycleState | undefined`"
          ],
          [
            "`kind`",
            "Required",
            "`DatabaseKind`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`ping`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<DatabaseHealthStatus> | DatabaseHealthStatus) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`createDatabaseFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-5",
        "language": "typescript",
        "filename": "api-database-5.ts",
        "content": "export declare function createDatabaseFeature<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: DatabaseFeatureOptions<TClient, TOptions>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`DatabaseFeatureOptions<TClient, TOptions>`"
          ]
        ]
      }
    },
    {
      "title": "`createDatabaseHealthCheck`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-6",
        "language": "typescript",
        "filename": "api-database-6.ts",
        "content": "export declare function createDatabaseHealthCheck(connection: DatabaseConnection): DatabaseHealthCheck;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connection`",
            "Required",
            "`DatabaseConnection`"
          ]
        ]
      }
    },
    {
      "title": "`createDatabaseHealthChecker`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-7",
        "language": "typescript",
        "filename": "api-database-7.ts",
        "content": "export declare function createDatabaseHealthChecker(connections: readonly DatabaseConnection[]): DatabaseHealthChecker;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connections`",
            "Required",
            "`readonly DatabaseConnection[]`"
          ]
        ]
      }
    },
    {
      "title": "`createDatabaseRegistry`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-8",
        "language": "typescript",
        "filename": "api-database-8.ts",
        "content": "export declare function createDatabaseRegistry(): DatabaseRegistry;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`createDatabaseToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-9",
        "language": "typescript",
        "filename": "api-database-9.ts",
        "content": "export declare function createDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`createMockDatabaseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-10",
        "language": "typescript",
        "filename": "api-database-10.ts",
        "content": "export declare function createMockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(adapterOptions?: MockDatabaseAdapterOptions<TClient>): MockDatabaseAdapter<TClient, TOptions>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Optional",
            "`MockDatabaseAdapterOptions<TClient>`"
          ]
        ]
      }
    },
    {
      "title": "`createUnavailableConnection`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-11",
        "language": "typescript",
        "filename": "api-database-11.ts",
        "content": "export declare function createUnavailableConnection<TClient = unknown>(options: CreateUnavailableConnectionOptions): DatabaseConnection<TClient>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CreateUnavailableConnectionOptions`"
          ]
        ]
      }
    },
    {
      "title": "`CreateUnavailableConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-12",
        "language": "typescript",
        "filename": "api-database-12.ts",
        "content": "export interface CreateUnavailableConnectionOptions {\n    readonly adapterName?: string | undefined;\n    readonly cause?: unknown;\n    readonly kind: DatabaseKind;\n    readonly name: string;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapterName`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ],
          [
            "`kind`",
            "Required",
            "`DatabaseKind`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-13",
        "language": "typescript",
        "filename": "api-database-13.ts",
        "content": "export interface DatabaseAdapter<TClient = unknown, TOptions = DatabaseConnectionOptions> {\n    readonly kind: DatabaseKind;\n    readonly name: string;\n    connect(options: TOptions, signal?: AbortSignal): Promise<DatabaseConnection<TClient>>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`kind`",
            "Required",
            "`DatabaseKind`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`connect`",
            "Required",
            "`Promise<DatabaseConnection<TClient>>`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseConnection`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-14",
        "language": "typescript",
        "filename": "api-database-14.ts",
        "content": "export interface DatabaseConnection<TClient = unknown> {\n    readonly client: TClient;\n    readonly kind: DatabaseKind;\n    readonly name: string;\n    readonly state: DatabaseLifecycleState;\n    close(signal?: AbortSignal): Promise<void>;\n    ping(signal?: AbortSignal): Promise<DatabaseHealthStatus>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`TClient`"
          ],
          [
            "`kind`",
            "Required",
            "`DatabaseKind`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`state`",
            "Required",
            "`DatabaseLifecycleState`"
          ],
          [
            "`close`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`ping`",
            "Required",
            "`Promise<DatabaseHealthStatus>`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseConnectionError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-15",
        "language": "typescript",
        "filename": "api-database-15.ts",
        "content": "export declare class DatabaseConnectionError extends DatabaseError {\n    constructor(message: string, options?: Omit<DatabaseErrorOptions, \"code\">);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-16",
        "language": "typescript",
        "filename": "api-database-16.ts",
        "content": "export interface DatabaseConnectionOptions {\n    readonly connectTimeoutMs?: number | undefined;\n    readonly disconnectTimeoutMs?: number | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly url?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connectTimeoutMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`disconnectTimeoutMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`url`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseDisposalError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-17",
        "language": "typescript",
        "filename": "api-database-17.ts",
        "content": "export declare class DatabaseDisposalError extends DatabaseError {\n    constructor(message: string, options?: Omit<DatabaseErrorOptions, \"code\">);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseDuplicateConnectionError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-18",
        "language": "typescript",
        "filename": "api-database-18.ts",
        "content": "export declare class DatabaseDuplicateConnectionError extends DatabaseError {\n    constructor(connectionName: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-19",
        "language": "typescript",
        "filename": "api-database-19.ts",
        "content": "export declare class DatabaseError extends Error {\n    readonly code: string;\n    readonly connectionName?: string | undefined;\n    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;\n    constructor(message: string, options?: DatabaseErrorOptions);\n    toDiagnostic(): Readonly<Record<string, unknown>>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseErrorOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-20",
        "language": "typescript",
        "filename": "api-database-20.ts",
        "content": "export interface DatabaseErrorOptions {\n    readonly cause?: unknown;\n    readonly code?: string | undefined;\n    readonly connectionName?: string | undefined;\n    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ],
          [
            "`code`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`connectionName`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`diagnostic`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-21",
        "language": "typescript",
        "filename": "api-database-21.ts",
        "content": "export interface DatabaseFeatureOptions<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {\n    readonly adapter: DatabaseAdapter<TClient, TOptions>;\n    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;\n    readonly global?: boolean | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options: TOptions;\n    readonly token?: Token<TClient> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapter`",
            "Required",
            "`DatabaseAdapter<TClient, TOptions>`"
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TClient>> | undefined`"
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`options`",
            "Required",
            "`TOptions`"
          ],
          [
            "`token`",
            "Optional",
            "`Token<TClient> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseHealthCheck`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-22",
        "language": "typescript",
        "filename": "api-database-22.ts",
        "content": "export interface DatabaseHealthCheck {\n    readonly name: string;\n    check(signal?: AbortSignal): Promise<DatabaseHealthStatus>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`check`",
            "Required",
            "`Promise<DatabaseHealthStatus>`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseHealthChecker`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-23",
        "language": "typescript",
        "filename": "api-database-23.ts",
        "content": "export interface DatabaseHealthChecker {\n    check(name?: string, signal?: AbortSignal): Promise<DatabaseHealthStatus>;\n    checkAll(signal?: AbortSignal): Promise<AggregateDatabaseHealth>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`check`",
            "Required",
            "`Promise<DatabaseHealthStatus>`"
          ],
          [
            "`checkAll`",
            "Required",
            "`Promise<AggregateDatabaseHealth>`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseHealthStatus`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-24",
        "language": "typescript",
        "filename": "api-database-24.ts",
        "content": "export interface DatabaseHealthStatus {\n    readonly details?: Readonly<Record<string, unknown>> | undefined;\n    readonly error?: string | undefined;\n    readonly latencyMs: number;\n    readonly message?: string | undefined;\n    readonly name: string;\n    readonly status: DatabaseHealthStatusType;\n    readonly timestamp: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`details`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ],
          [
            "`error`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`latencyMs`",
            "Required",
            "`number`"
          ],
          [
            "`message`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`status`",
            "Required",
            "`DatabaseHealthStatusType`"
          ],
          [
            "`timestamp`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseHealthStatusType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-25",
        "language": "typescript",
        "filename": "api-database-25.ts",
        "content": "export type DatabaseHealthStatusType = \"healthy\" | \"unhealthy\" | \"unavailable\" | \"degraded\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseInitializationError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-26",
        "language": "typescript",
        "filename": "api-database-26.ts",
        "content": "export declare class DatabaseInitializationError extends DatabaseError {\n    constructor(message: string, options?: Omit<DatabaseErrorOptions, \"code\">);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseKind`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-27",
        "language": "typescript",
        "filename": "api-database-27.ts",
        "content": "export type DatabaseKind = \"sql\" | \"mongodb\" | \"custom\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseLifecycleState`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-28",
        "language": "typescript",
        "filename": "api-database-28.ts",
        "content": "export type DatabaseLifecycleState = \"disconnected\" | \"connecting\" | \"connected\" | \"disconnecting\" | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseNotFoundError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-29",
        "language": "typescript",
        "filename": "api-database-29.ts",
        "content": "export declare class DatabaseNotFoundError extends DatabaseError {\n    constructor(connectionName: string);\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseRegistration`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-30",
        "language": "typescript",
        "filename": "api-database-30.ts",
        "content": "export interface DatabaseRegistration<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {\n    readonly adapter: DatabaseAdapter<TClient, TOptions>;\n    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options: TOptions;\n    readonly token?: Token<TClient> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapter`",
            "Required",
            "`DatabaseAdapter<TClient, TOptions>`"
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TClient>> | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`options`",
            "Required",
            "`TOptions`"
          ],
          [
            "`token`",
            "Optional",
            "`Token<TClient> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseRegistry`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-31",
        "language": "typescript",
        "filename": "api-database-31.ts",
        "content": "export declare class DatabaseRegistry {\n    #private;\n    register<TClient, TOptions extends DatabaseConnectionOptions>(registration: DatabaseRegistration<TClient, TOptions>): this;\n    has(name: string): boolean;\n    get<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(name: string): DatabaseRegistration<TClient, TOptions>;\n    getNames(): readonly string[];\n    clear(): void;\n    toFeature(options?: {\n        readonly global?: boolean;\n        readonly name?: string;\n    }): FeatureDefinition;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DatabaseTransactional`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-32",
        "language": "typescript",
        "filename": "api-database-32.ts",
        "content": "export interface DatabaseTransactional<TClient = unknown, TResult = unknown> {\n    transaction<R = TResult>(handler: (tx: TClient) => Promise<R>, options?: TransactionOptions): Promise<R>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`transaction`",
            "Required",
            "`Promise<R>`"
          ]
        ]
      }
    },
    {
      "title": "`DatabaseTransactionContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-33",
        "language": "typescript",
        "filename": "api-database-33.ts",
        "content": "export interface DatabaseTransactionContext<TTransactionClient = unknown> {\n    readonly transaction: TTransactionClient;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`transaction`",
            "Required",
            "`TTransactionClient`"
          ]
        ]
      }
    },
    {
      "title": "`defineDatabaseFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-34",
        "language": "typescript",
        "filename": "api-database-34.ts",
        "content": "export declare const defineDatabaseFeature: typeof createDatabaseFeature;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getDatabaseConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-35",
        "language": "typescript",
        "filename": "api-database-35.ts",
        "content": "export declare function getDatabaseConnectionToken<TClient = unknown>(name?: string): Token<DatabaseConnection<TClient>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getDatabaseToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-36",
        "language": "typescript",
        "filename": "api-database-36.ts",
        "content": "export declare function getDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`IsolationLevel`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-37",
        "language": "typescript",
        "filename": "api-database-37.ts",
        "content": "export type IsolationLevel = \"read-uncommitted\" | \"read-committed\" | \"repeatable-read\" | \"serializable\" | \"snapshot\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MockDatabaseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-38",
        "language": "typescript",
        "filename": "api-database-38.ts",
        "content": "export interface MockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> extends DatabaseAdapter<TClient, TOptions> {\n    readonly closeCalls: number;\n    readonly connectCalls: number;\n    readonly lastConnectedOptions: TOptions | undefined;\n    readonly pingCalls: number;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`closeCalls`",
            "Required",
            "`number`"
          ],
          [
            "`connectCalls`",
            "Required",
            "`number`"
          ],
          [
            "`lastConnectedOptions`",
            "Required",
            "`TOptions | undefined`"
          ],
          [
            "`pingCalls`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`MockDatabaseAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-39",
        "language": "typescript",
        "filename": "api-database-39.ts",
        "content": "export interface MockDatabaseAdapterOptions<TClient = MockDatabaseClient> {\n    readonly client?: TClient | undefined;\n    readonly closeError?: Error | undefined;\n    readonly connectDelayMs?: number | undefined;\n    readonly connectError?: Error | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly pingDelayMs?: number | undefined;\n    readonly pingError?: Error | undefined;\n    readonly shouldFailClose?: boolean | undefined;\n    readonly shouldFailConnect?: boolean | undefined;\n    readonly shouldFailPing?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`TClient | undefined`"
          ],
          [
            "`closeError`",
            "Optional",
            "`Error | undefined`"
          ],
          [
            "`connectDelayMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`connectError`",
            "Optional",
            "`Error | undefined`"
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`pingDelayMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`pingError`",
            "Optional",
            "`Error | undefined`"
          ],
          [
            "`shouldFailClose`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`shouldFailConnect`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`shouldFailPing`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MockDatabaseClient`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-40",
        "language": "typescript",
        "filename": "api-database-40.ts",
        "content": "export interface MockDatabaseClient {\n    readonly isMock: true;\n    readonly name: string;\n    readonly queries: readonly string[];\n    query(sql: string): Promise<{\n        readonly rows: readonly unknown[];\n        readonly rowCount: number;\n    }>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`isMock`",
            "Required",
            "`true`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`queries`",
            "Required",
            "`readonly string[]`"
          ],
          [
            "`query`",
            "Required",
            "`Promise<{         readonly rows: readonly unknown[];         readonly rowCount: number;     }>`"
          ]
        ]
      }
    },
    {
      "title": "`normalizeConnectionName`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-41",
        "language": "typescript",
        "filename": "api-database-41.ts",
        "content": "export declare function normalizeConnectionName(name?: string): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`redactDatabaseError`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-42",
        "language": "typescript",
        "filename": "api-database-42.ts",
        "content": "export declare function redactDatabaseError(error: unknown): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`error`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`redactDatabaseSecrets`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-43",
        "language": "typescript",
        "filename": "api-database-43.ts",
        "content": "export declare function redactDatabaseSecrets(text: string): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`text`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`redactDatabaseUrl`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-44",
        "language": "typescript",
        "filename": "api-database-44.ts",
        "content": "export declare function redactDatabaseUrl(url: string | undefined): string | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`url`",
            "Required",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`registerDatabaseConnection`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-45",
        "language": "typescript",
        "filename": "api-database-45.ts",
        "content": "export declare function registerDatabaseConnection<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: RegisterDatabaseConnectionOptions<TClient, TOptions>): Promise<DatabaseConnection<TClient>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`RegisterDatabaseConnectionOptions<TClient, TOptions>`"
          ]
        ]
      }
    },
    {
      "title": "`RegisterDatabaseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-46",
        "language": "typescript",
        "filename": "api-database-46.ts",
        "content": "export interface RegisterDatabaseConnectionOptions<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {\n    readonly adapter: DatabaseAdapter<TClient, TOptions>;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options: TOptions;\n    readonly registerResource: (resource: {\n        readonly dispose: (signal: AbortSignal) => Promise<void> | void;\n        readonly name: string;\n    }) => void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapter`",
            "Required",
            "`DatabaseAdapter<TClient, TOptions>`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`options`",
            "Required",
            "`TOptions`"
          ],
          [
            "`registerResource`",
            "Required",
            "`(resource: {         readonly dispose: (signal: AbortSignal) => Promise<void> | void;         readonly nam...`"
          ]
        ]
      }
    },
    {
      "title": "`TransactionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-47",
        "language": "typescript",
        "filename": "api-database-47.ts",
        "content": "export interface TransactionOptions {\n    readonly isolationLevel?: IsolationLevel | undefined;\n    readonly maxWaitMs?: number | undefined;\n    readonly readOnly?: boolean | undefined;\n    readonly timeoutMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`isolationLevel`",
            "Optional",
            "`IsolationLevel | undefined`"
          ],
          [
            "`maxWaitMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`readOnly`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`timeoutMs`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/db-drizzle`",
      "text": "Drizzle ORM lifecycle adapter, connection pools, and transaction integration. Total AST-verified exports: **15**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`createDrizzleAdapter`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`createDrizzleFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`createUnavailableDrizzleClient`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`defineDrizzleFeature`",
            "`const`",
            "Exported const from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`DrizzleAdapterOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`DrizzleConnectionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`DrizzleDatabaseFactory`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`DrizzleDatabaseLike`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`DrizzleFeatureOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`DrizzleInstanceDescriptor`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`DrizzleSource`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`getDrizzleClient`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`getDrizzleConnectionToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`getDrizzleToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-drizzle`."
          ],
          [
            "`isDrizzleClientAvailable`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-drizzle`."
          ]
        ]
      }
    },
    {
      "title": "`createDrizzleAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-48",
        "language": "typescript",
        "filename": "api-database-48.ts",
        "content": "export declare function createDrizzleAdapter<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(adapterOptions: DrizzleAdapterOptions<TDatabase>): DatabaseAdapter<TDatabase, DrizzleConnectionOptions>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Required",
            "`DrizzleAdapterOptions<TDatabase>`"
          ]
        ]
      }
    },
    {
      "title": "`createDrizzleFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-49",
        "language": "typescript",
        "filename": "api-database-49.ts",
        "content": "export declare function createDrizzleFeature<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(options: DrizzleFeatureOptions<TDatabase>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`DrizzleFeatureOptions<TDatabase>`"
          ]
        ]
      }
    },
    {
      "title": "`createUnavailableDrizzleClient`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-50",
        "language": "typescript",
        "filename": "api-database-50.ts",
        "content": "export declare function createUnavailableDrizzleClient(name: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`defineDrizzleFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-51",
        "language": "typescript",
        "filename": "api-database-51.ts",
        "content": "export declare const defineDrizzleFeature: typeof createDrizzleFeature;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DrizzleAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-52",
        "language": "typescript",
        "filename": "api-database-52.ts",
        "content": "export interface DrizzleAdapterOptions<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {\n    readonly client?: unknown;\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly db: DrizzleSource<TDatabase>;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly ping?: ((db: TDatabase, signal?: AbortSignal) => unknown) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`unknown`"
          ],
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`"
          ],
          [
            "`db`",
            "Required",
            "`DrizzleSource<TDatabase>`"
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`ping`",
            "Optional",
            "`((db: TDatabase, signal?: AbortSignal) => unknown) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DrizzleConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-53",
        "language": "typescript",
        "filename": "api-database-53.ts",
        "content": "export interface DrizzleConnectionOptions extends DatabaseConnectionOptions {\n    readonly datasourceUrl?: string | undefined;\n    readonly options?: Readonly<Record<string, unknown>> | undefined;\n    readonly schema?: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`datasourceUrl`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`options`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ],
          [
            "`schema`",
            "Optional",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`DrizzleDatabaseFactory`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-54",
        "language": "typescript",
        "filename": "api-database-54.ts",
        "content": "export type DrizzleDatabaseFactory<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = (options?: DrizzleConnectionOptions) => Promise<TDatabase | DrizzleInstanceDescriptor<TDatabase>> | TDatabase | DrizzleInstanceDescriptor<TDatabase>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DrizzleDatabaseLike`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-55",
        "language": "typescript",
        "filename": "api-database-55.ts",
        "content": "export interface DrizzleDatabaseLike {\n    readonly $client?: unknown;\n    readonly execute?: ((query: unknown) => Promise<unknown>) | undefined;\n    readonly transaction?: ((...args: readonly unknown[]) => Promise<unknown>) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`$client`",
            "Optional",
            "`unknown`"
          ],
          [
            "`execute`",
            "Optional",
            "`((query: unknown) => Promise<unknown>) | undefined`"
          ],
          [
            "`transaction`",
            "Optional",
            "`((...args: readonly unknown[]) => Promise<unknown>) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DrizzleFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-56",
        "language": "typescript",
        "filename": "api-database-56.ts",
        "content": "export interface DrizzleFeatureOptions<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {\n    readonly client?: unknown;\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly connectionToken?: Token<DatabaseConnection<TDatabase>> | undefined;\n    readonly db: DrizzleSource<TDatabase>;\n    readonly global?: boolean | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options?: DrizzleConnectionOptions | undefined;\n    readonly ping?: ((db: TDatabase, signal?: AbortSignal) => unknown) | undefined;\n    readonly token?: Token<TDatabase> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`unknown`"
          ],
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`"
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TDatabase>> | undefined`"
          ],
          [
            "`db`",
            "Required",
            "`DrizzleSource<TDatabase>`"
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`options`",
            "Optional",
            "`DrizzleConnectionOptions | undefined`"
          ],
          [
            "`ping`",
            "Optional",
            "`((db: TDatabase, signal?: AbortSignal) => unknown) | undefined`"
          ],
          [
            "`token`",
            "Optional",
            "`Token<TDatabase> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`DrizzleInstanceDescriptor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-57",
        "language": "typescript",
        "filename": "api-database-57.ts",
        "content": "export interface DrizzleInstanceDescriptor<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {\n    readonly client?: unknown;\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly db: TDatabase;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`unknown`"
          ],
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`"
          ],
          [
            "`db`",
            "Required",
            "`TDatabase`"
          ]
        ]
      }
    },
    {
      "title": "`DrizzleSource`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-58",
        "language": "typescript",
        "filename": "api-database-58.ts",
        "content": "export type DrizzleSource<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = TDatabase | DrizzleInstanceDescriptor<TDatabase> | DrizzleDatabaseFactory<TDatabase>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getDrizzleClient`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-59",
        "language": "typescript",
        "filename": "api-database-59.ts",
        "content": "export declare function getDrizzleClient<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(container: Container, name?: string): TDatabase;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`"
          ],
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getDrizzleConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-60",
        "language": "typescript",
        "filename": "api-database-60.ts",
        "content": "export declare function getDrizzleConnectionToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<DatabaseConnection<TDatabase>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getDrizzleToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-61",
        "language": "typescript",
        "filename": "api-database-61.ts",
        "content": "export declare function getDrizzleToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<TDatabase>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isDrizzleClientAvailable`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-62",
        "language": "typescript",
        "filename": "api-database-62.ts",
        "content": "export declare function isDrizzleClientAvailable(client: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/db-prisma`",
      "text": "Prisma client lifecycle adapter, interactive transactions, and feature bindings. Total AST-verified exports: **15**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`createPrismaAdapter`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`createPrismaFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`createUnavailablePrismaClient`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`definePrismaFeature`",
            "`const`",
            "Exported const from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`getPrismaClient`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`getPrismaConnectionToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`getPrismaToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`isPrismaClientAvailable`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`PrismaAdapterOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`PrismaClientConstructor`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`PrismaClientFactory`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`PrismaClientLike`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`PrismaClientSource`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`PrismaConnectionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-prisma`."
          ],
          [
            "`PrismaFeatureOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-prisma`."
          ]
        ]
      }
    },
    {
      "title": "`createPrismaAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-63",
        "language": "typescript",
        "filename": "api-database-63.ts",
        "content": "export declare function createPrismaAdapter<TClient extends PrismaClientLike = PrismaClientLike>(adapterOptions: PrismaAdapterOptions<TClient>): DatabaseAdapter<TClient, PrismaConnectionOptions>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Required",
            "`PrismaAdapterOptions<TClient>`"
          ]
        ]
      }
    },
    {
      "title": "`createPrismaFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-64",
        "language": "typescript",
        "filename": "api-database-64.ts",
        "content": "export declare function createPrismaFeature<TClient extends PrismaClientLike = PrismaClientLike>(options: PrismaFeatureOptions<TClient>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`PrismaFeatureOptions<TClient>`"
          ]
        ]
      }
    },
    {
      "title": "`createUnavailablePrismaClient`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-65",
        "language": "typescript",
        "filename": "api-database-65.ts",
        "content": "export declare function createUnavailablePrismaClient(name: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`definePrismaFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-66",
        "language": "typescript",
        "filename": "api-database-66.ts",
        "content": "export declare const definePrismaFeature: typeof createPrismaFeature;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getPrismaClient`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-67",
        "language": "typescript",
        "filename": "api-database-67.ts",
        "content": "export declare function getPrismaClient<TClient extends PrismaClientLike = PrismaClientLike>(container: Container, name?: string): TClient;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`"
          ],
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getPrismaConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-68",
        "language": "typescript",
        "filename": "api-database-68.ts",
        "content": "export declare function getPrismaConnectionToken<TClient = PrismaClientLike>(name?: string): Token<DatabaseConnection<TClient>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getPrismaToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-69",
        "language": "typescript",
        "filename": "api-database-69.ts",
        "content": "export declare function getPrismaToken<TClient = PrismaClientLike>(name?: string): Token<TClient>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isPrismaClientAvailable`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-70",
        "language": "typescript",
        "filename": "api-database-70.ts",
        "content": "export declare function isPrismaClientAvailable(client: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`PrismaAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-71",
        "language": "typescript",
        "filename": "api-database-71.ts",
        "content": "export interface PrismaAdapterOptions<TClient extends PrismaClientLike = PrismaClientLike> {\n    readonly client: PrismaClientSource<TClient>;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly ping?: ((client: TClient, signal?: AbortSignal) => unknown) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`PrismaClientSource<TClient>`"
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`ping`",
            "Optional",
            "`((client: TClient, signal?: AbortSignal) => unknown) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`PrismaClientConstructor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-72",
        "language": "typescript",
        "filename": "api-database-72.ts",
        "content": "export type PrismaClientConstructor<TClient extends PrismaClientLike = PrismaClientLike> = new (options?: Record<string, unknown>) => TClient;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`PrismaClientFactory`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-73",
        "language": "typescript",
        "filename": "api-database-73.ts",
        "content": "export type PrismaClientFactory<TClient extends PrismaClientLike = PrismaClientLike> = (options?: Record<string, unknown>) => Promise<TClient> | TClient;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`PrismaClientLike`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-74",
        "language": "typescript",
        "filename": "api-database-74.ts",
        "content": "export interface PrismaClientLike {\n    $connect(): Promise<void>;\n    $disconnect(): Promise<void>;\n    $executeRawUnsafe?: ((query: string, ...values: readonly unknown[]) => Promise<number>) | undefined;\n    $queryRawUnsafe?: ((query: string, ...values: readonly unknown[]) => Promise<unknown>) | undefined;\n    $runCommandRaw?: ((command: Record<string, unknown>) => Promise<unknown>) | undefined;\n    $transaction?: ((...args: readonly unknown[]) => Promise<unknown>) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`$connect`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`$disconnect`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`$executeRawUnsafe`",
            "Optional",
            "`((query: string, ...values: readonly unknown[]) => Promise<number>) | undefined`"
          ],
          [
            "`$queryRawUnsafe`",
            "Optional",
            "`((query: string, ...values: readonly unknown[]) => Promise<unknown>) | undefined`"
          ],
          [
            "`$runCommandRaw`",
            "Optional",
            "`((command: Record<string, unknown>) => Promise<unknown>) | undefined`"
          ],
          [
            "`$transaction`",
            "Optional",
            "`((...args: readonly unknown[]) => Promise<unknown>) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`PrismaClientSource`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-75",
        "language": "typescript",
        "filename": "api-database-75.ts",
        "content": "export type PrismaClientSource<TClient extends PrismaClientLike = PrismaClientLike> = TClient | PrismaClientConstructor<TClient> | PrismaClientFactory<TClient>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`PrismaConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-76",
        "language": "typescript",
        "filename": "api-database-76.ts",
        "content": "export interface PrismaConnectionOptions extends DatabaseConnectionOptions {\n    readonly datasourceUrl?: string | undefined;\n    readonly log?: readonly (\"error\" | \"info\" | \"query\" | \"warn\")[] | undefined;\n    readonly options?: Readonly<Record<string, unknown>> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`datasourceUrl`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`log`",
            "Optional",
            "`readonly (\"error\" | \"info\" | \"query\" | \"warn\")[] | undefined`"
          ],
          [
            "`options`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`PrismaFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-77",
        "language": "typescript",
        "filename": "api-database-77.ts",
        "content": "export interface PrismaFeatureOptions<TClient extends PrismaClientLike = PrismaClientLike> {\n    readonly client: PrismaClientSource<TClient>;\n    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;\n    readonly global?: boolean | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options?: PrismaConnectionOptions | undefined;\n    readonly ping?: ((client: TClient, signal?: AbortSignal) => unknown) | undefined;\n    readonly token?: Token<TClient> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`PrismaClientSource<TClient>`"
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TClient>> | undefined`"
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`options`",
            "Optional",
            "`PrismaConnectionOptions | undefined`"
          ],
          [
            "`ping`",
            "Optional",
            "`((client: TClient, signal?: AbortSignal) => unknown) | undefined`"
          ],
          [
            "`token`",
            "Optional",
            "`Token<TClient> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/db-mongoose`",
      "text": "Mongoose ODM connection registry, model features, and health diagnostics. Total AST-verified exports: **25**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`createMongooseAdapter`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`createMongooseFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`createUnavailableMongooseClient`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`createUnavailableMongooseModel`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`defineMongooseFeature`",
            "`const`",
            "Exported const from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`getMongooseClient`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`getMongooseConnectionToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`getMongooseModel`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`getMongooseModelToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`getMongooseToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`isMongooseClientAvailable`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`isMongooseModelAvailable`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseAdapterOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseClientSessionLike`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseConnectionFactory`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseConnectionLike`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseConnectionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseFeatureOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseInstanceDescriptor`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseModelDefinition`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseModelLike`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseSchemaLike`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`MongooseSource`",
            "`type`",
            "Exported type from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`registerMongooseModel`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ],
          [
            "`registerMongooseModels`",
            "`function`",
            "Exported function from `@rovixjs-internal/db-mongoose`."
          ]
        ]
      }
    },
    {
      "title": "`createMongooseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-78",
        "language": "typescript",
        "filename": "api-database-78.ts",
        "content": "export declare function createMongooseAdapter<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(adapterOptions: MongooseAdapterOptions<TConnection>): DatabaseAdapter<TConnection, MongooseConnectionOptions>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Required",
            "`MongooseAdapterOptions<TConnection>`"
          ]
        ]
      }
    },
    {
      "title": "`createMongooseFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-79",
        "language": "typescript",
        "filename": "api-database-79.ts",
        "content": "export declare function createMongooseFeature<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(options: MongooseFeatureOptions<TConnection>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`MongooseFeatureOptions<TConnection>`"
          ]
        ]
      }
    },
    {
      "title": "`createUnavailableMongooseClient`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-80",
        "language": "typescript",
        "filename": "api-database-80.ts",
        "content": "export declare function createUnavailableMongooseClient(name: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`createUnavailableMongooseModel`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-81",
        "language": "typescript",
        "filename": "api-database-81.ts",
        "content": "export declare function createUnavailableMongooseModel(modelName: string, connectionName: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`modelName`",
            "Required",
            "`string`"
          ],
          [
            "`connectionName`",
            "Required",
            "`string`"
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`defineMongooseFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-82",
        "language": "typescript",
        "filename": "api-database-82.ts",
        "content": "export declare const defineMongooseFeature: typeof createMongooseFeature;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getMongooseClient`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-83",
        "language": "typescript",
        "filename": "api-database-83.ts",
        "content": "export declare function getMongooseClient<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(container: Container, name?: string): TConnection;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`"
          ],
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getMongooseConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-84",
        "language": "typescript",
        "filename": "api-database-84.ts",
        "content": "export declare function getMongooseConnectionToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<DatabaseConnection<TConnection>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getMongooseModel`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-85",
        "language": "typescript",
        "filename": "api-database-85.ts",
        "content": "export declare function getMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(container: Container, modelName: string, connectionName?: string): TModel;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`"
          ],
          [
            "`modelName`",
            "Required",
            "`string`"
          ],
          [
            "`connectionName`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getMongooseModelToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-86",
        "language": "typescript",
        "filename": "api-database-86.ts",
        "content": "export declare function getMongooseModelToken<TModel extends MongooseModelLike = MongooseModelLike>(modelName: string, connectionName?: string): Token<TModel>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`modelName`",
            "Required",
            "`string`"
          ],
          [
            "`connectionName`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`getMongooseToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-87",
        "language": "typescript",
        "filename": "api-database-87.ts",
        "content": "export declare function getMongooseToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<TConnection>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isMongooseClientAvailable`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-88",
        "language": "typescript",
        "filename": "api-database-88.ts",
        "content": "export declare function isMongooseClientAvailable(client: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`isMongooseModelAvailable`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-89",
        "language": "typescript",
        "filename": "api-database-89.ts",
        "content": "export declare function isMongooseModelAvailable(model: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`model`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-90",
        "language": "typescript",
        "filename": "api-database-90.ts",
        "content": "export interface MongooseAdapterOptions<TConnection extends MongooseConnectionLike = MongooseConnectionLike> {\n    readonly connection?: MongooseSource<TConnection> | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly manageConnection?: boolean | undefined;\n    readonly models?: readonly MongooseModelDefinition[] | undefined;\n    readonly name?: string | undefined;\n    readonly options?: MongooseConnectionOptions | undefined;\n    readonly ping?: ((connection: TConnection, signal?: AbortSignal) => Promise<DatabaseHealthStatus | undefined> | undefined) | undefined;\n    readonly uri?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connection`",
            "Optional",
            "`MongooseSource<TConnection> | undefined`"
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`"
          ],
          [
            "`manageConnection`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`models`",
            "Optional",
            "`readonly MongooseModelDefinition[] | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`options`",
            "Optional",
            "`MongooseConnectionOptions | undefined`"
          ],
          [
            "`ping`",
            "Optional",
            "`((connection: TConnection, signal?: AbortSignal) => Promise<DatabaseHealthStatus | undefined> | undefined...`"
          ],
          [
            "`uri`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseClientSessionLike`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-91",
        "language": "typescript",
        "filename": "api-database-91.ts",
        "content": "export interface MongooseClientSessionLike {\n    abortTransaction?(): Promise<unknown>;\n    commitTransaction?(): Promise<unknown>;\n    endSession?(): Promise<void> | void;\n    startTransaction?(options?: unknown): void;\n    withTransaction?<T>(fn: (session: this) => Promise<T>): Promise<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`abortTransaction`",
            "Optional",
            "`Promise<unknown>`"
          ],
          [
            "`commitTransaction`",
            "Optional",
            "`Promise<unknown>`"
          ],
          [
            "`endSession`",
            "Optional",
            "`Promise<void> | void`"
          ],
          [
            "`startTransaction`",
            "Optional",
            "`void`"
          ],
          [
            "`withTransaction`",
            "Optional",
            "`Promise<T>`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseConnectionFactory`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-92",
        "language": "typescript",
        "filename": "api-database-92.ts",
        "content": "export type MongooseConnectionFactory<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = (options?: MongooseConnectionOptions) => Promise<TConnection | MongooseInstanceDescriptor<TConnection>> | TConnection | MongooseInstanceDescriptor<TConnection>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MongooseConnectionLike`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-93",
        "language": "typescript",
        "filename": "api-database-93.ts",
        "content": "export interface MongooseConnectionLike {\n    asPromise?(): Promise<this>;\n    close(force?: boolean): Promise<void>;\n    readonly db?: {\n        admin?(): {\n            ping?(): Promise<unknown>;\n        };\n        command?(cmd: Readonly<Record<string, unknown>>): Promise<unknown>;\n    } | undefined;\n    destroy?(): Promise<void> | void;\n    model(name: string, schema?: unknown, collection?: string): MongooseModelLike;\n    readonly models: Record<string, MongooseModelLike>;\n    on?(event: string, listener: (...args: unknown[]) => void): this;\n    once?(event: string, listener: (...args: unknown[]) => void): this;\n    readonly readyState: number;\n    startSession?(options?: unknown): Promise<MongooseClientSessionLike>;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`asPromise`",
            "Optional",
            "`Promise<this>`"
          ],
          [
            "`close`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`db`",
            "Optional",
            "`{         admin?(): {             ping?(): Promise<unknown>;         };         command?(cmd: Readonly<Reco...`"
          ],
          [
            "`destroy`",
            "Optional",
            "`Promise<void> | void`"
          ],
          [
            "`model`",
            "Required",
            "`MongooseModelLike`"
          ],
          [
            "`models`",
            "Required",
            "`Record<string, MongooseModelLike>`"
          ],
          [
            "`on`",
            "Optional",
            "`this`"
          ],
          [
            "`once`",
            "Optional",
            "`this`"
          ],
          [
            "`readyState`",
            "Required",
            "`number`"
          ],
          [
            "`startSession`",
            "Optional",
            "`Promise<MongooseClientSessionLike>`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-94",
        "language": "typescript",
        "filename": "api-database-94.ts",
        "content": "export interface MongooseConnectionOptions extends DatabaseConnectionOptions {\n    readonly authSource?: string | undefined;\n    readonly autoIndex?: boolean | undefined;\n    readonly connectTimeoutMS?: number | undefined;\n    readonly dbName?: string | undefined;\n    readonly maxPoolSize?: number | undefined;\n    readonly minPoolSize?: number | undefined;\n    readonly pass?: string | undefined;\n    readonly serverSelectionTimeoutMS?: number | undefined;\n    readonly socketTimeoutMS?: number | undefined;\n    readonly uri?: string | undefined;\n    readonly user?: string | undefined;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`authSource`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`autoIndex`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`connectTimeoutMS`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`dbName`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`maxPoolSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`minPoolSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`pass`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`serverSelectionTimeoutMS`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`socketTimeoutMS`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`uri`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`user`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-95",
        "language": "typescript",
        "filename": "api-database-95.ts",
        "content": "export interface MongooseFeatureOptions<TConnection extends MongooseConnectionLike = MongooseConnectionLike> extends MongooseAdapterOptions<TConnection> {\n    readonly connectionToken?: Token | undefined;\n    readonly global?: boolean | undefined;\n    readonly optional?: boolean | undefined;\n    readonly token?: Token<TConnection> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connectionToken`",
            "Optional",
            "`Token | undefined`"
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`token`",
            "Optional",
            "`Token<TConnection> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseInstanceDescriptor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-96",
        "language": "typescript",
        "filename": "api-database-96.ts",
        "content": "export interface MongooseInstanceDescriptor<TConnection extends MongooseConnectionLike = MongooseConnectionLike> {\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly connection: TConnection;\n    readonly manageConnection?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`"
          ],
          [
            "`connection`",
            "Required",
            "`TConnection`"
          ],
          [
            "`manageConnection`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseModelDefinition`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-97",
        "language": "typescript",
        "filename": "api-database-97.ts",
        "content": "export interface MongooseModelDefinition<TModel extends MongooseModelLike = MongooseModelLike> {\n    readonly collection?: string | undefined;\n    readonly name: string;\n    readonly schema: MongooseSchemaLike;\n    readonly token?: Token<TModel> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`collection`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`name`",
            "Required",
            "`string`"
          ],
          [
            "`schema`",
            "Required",
            "`MongooseSchemaLike`"
          ],
          [
            "`token`",
            "Optional",
            "`Token<TModel> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseModelLike`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-98",
        "language": "typescript",
        "filename": "api-database-98.ts",
        "content": "export interface MongooseModelLike {\n    aggregate?(pipeline?: unknown, options?: unknown): unknown;\n    countDocuments?(filter?: unknown, options?: unknown): Promise<number>;\n    create?(docs: unknown, options?: unknown): Promise<unknown>;\n    deleteMany?(filter?: unknown, options?: unknown): Promise<unknown>;\n    deleteOne?(filter?: unknown, options?: unknown): Promise<unknown>;\n    find?(filter?: unknown, projection?: unknown, options?: unknown): unknown;\n    findById?(id: unknown, projection?: unknown, options?: unknown): unknown;\n    findOne?(filter?: unknown, projection?: unknown, options?: unknown): unknown;\n    readonly modelName: string;\n    readonly schema?: unknown;\n    updateMany?(filter?: unknown, update?: unknown, options?: unknown): Promise<unknown>;\n    updateOne?(filter?: unknown, update?: unknown, options?: unknown): Promise<unknown>;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`aggregate`",
            "Optional",
            "`unknown`"
          ],
          [
            "`countDocuments`",
            "Optional",
            "`Promise<number>`"
          ],
          [
            "`create`",
            "Optional",
            "`Promise<unknown>`"
          ],
          [
            "`deleteMany`",
            "Optional",
            "`Promise<unknown>`"
          ],
          [
            "`deleteOne`",
            "Optional",
            "`Promise<unknown>`"
          ],
          [
            "`find`",
            "Optional",
            "`unknown`"
          ],
          [
            "`findById`",
            "Optional",
            "`unknown`"
          ],
          [
            "`findOne`",
            "Optional",
            "`unknown`"
          ],
          [
            "`modelName`",
            "Required",
            "`string`"
          ],
          [
            "`schema`",
            "Optional",
            "`unknown`"
          ],
          [
            "`updateMany`",
            "Optional",
            "`Promise<unknown>`"
          ],
          [
            "`updateOne`",
            "Optional",
            "`Promise<unknown>`"
          ]
        ]
      }
    },
    {
      "title": "`MongooseSchemaLike`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-99",
        "language": "typescript",
        "filename": "api-database-99.ts",
        "content": "export type MongooseSchemaLike = unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MongooseSource`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-100",
        "language": "typescript",
        "filename": "api-database-100.ts",
        "content": "export type MongooseSource<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = string | TConnection | MongooseInstanceDescriptor<TConnection> | MongooseConnectionFactory<TConnection>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`registerMongooseModel`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-101",
        "language": "typescript",
        "filename": "api-database-101.ts",
        "content": "export declare function registerMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(connection: MongooseConnectionLike, definition: MongooseModelDefinition): TModel;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connection`",
            "Required",
            "`MongooseConnectionLike`"
          ],
          [
            "`definition`",
            "Required",
            "`MongooseModelDefinition`"
          ]
        ]
      }
    },
    {
      "title": "`registerMongooseModels`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-database-code-102",
        "language": "typescript",
        "filename": "api-database-102.ts",
        "content": "export declare function registerMongooseModels(connection: MongooseConnectionLike, definitions?: readonly MongooseModelDefinition[]): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type"
        ],
        "rows": [
          [
            "`connection`",
            "Required",
            "`MongooseConnectionLike`"
          ],
          [
            "`definitions`",
            "Optional",
            "`readonly MongooseModelDefinition[]`"
          ]
        ]
      }
    }
  ]
};

export default doc;
