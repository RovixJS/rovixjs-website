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
          "Canonical",
          "Re-exports",
          "Total AST",
          "Status",
          "Role"
        ],
        "rows": [
          [
            "`@rovixjs-internal/database`",
            "47",
            "0",
            "47",
            "Implemented",
            "DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction."
          ],
          [
            "`@rovixjs-internal/db-drizzle`",
            "15",
            "0",
            "15",
            "Implemented",
            "Drizzle ORM lifecycle adapter, connection pools, and transaction integration."
          ],
          [
            "`@rovixjs-internal/db-prisma`",
            "15",
            "0",
            "15",
            "Implemented",
            "Prisma client lifecycle adapter, interactive transactions, and feature bindings."
          ],
          [
            "`@rovixjs-internal/db-mongoose`",
            "25",
            "0",
            "25",
            "Implemented",
            "Mongoose ODM connection registry, model features, and health diagnostics."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/database`",
      "text": "DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. Total AST-verified exports: **47** (**47** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`AggregateDatabaseHealth`](#aggregatedatabasehealth)",
            "`interface`",
            "Public",
            "Frozen summary shape returned by DatabaseHealthChecker.checkAll()."
          ],
          [
            "[`clearDatabaseTokenCache`](#cleardatabasetokencache)",
            "`function`",
            "Internal / Plumbing",
            "Clears the module-level client and connection DI token caches."
          ],
          [
            "[`createDatabaseConnection`](#createdatabaseconnection)",
            "`function`",
            "Public",
            "Constructs a stateful DatabaseConnection wrapper around a native client with coalesced close() and safe ping() normalization."
          ],
          [
            "[`CreateDatabaseConnectionOptions`](#createdatabaseconnectionoptions)",
            "`interface`",
            "Public",
            "Configuration interface passed to createDatabaseConnection."
          ],
          [
            "[`createDatabaseFeature`](#createdatabasefeature)",
            "`function`",
            "Public",
            "Creates a Core FeatureDefinition registering singleton connection and client providers for any DatabaseAdapter."
          ],
          [
            "[`createDatabaseHealthCheck`](#createdatabasehealthcheck)",
            "`function`",
            "Public",
            "Adapts a single DatabaseConnection into a frozen DatabaseHealthCheck object."
          ],
          [
            "[`createDatabaseHealthChecker`](#createdatabasehealthchecker)",
            "`function`",
            "Public",
            "Builds a multi-connection health aggregator supporting single-connection check() and parallel checkAll()."
          ],
          [
            "[`createDatabaseRegistry`](#createdatabaseregistry)",
            "`function`",
            "Public",
            "Factory function instantiating a new isolated DatabaseRegistry."
          ],
          [
            "[`createDatabaseToken`](#createdatabasetoken)",
            "`function`",
            "Public",
            "Creates a brand-new uncached DI Token for a database client without reading or mutating the shared token cache."
          ],
          [
            "[`createMockDatabaseAdapter`](#createmockdatabaseadapter)",
            "`function`",
            "Public",
            "Creates an in-memory DatabaseAdapter test double with call counters, recorded SQL queries, delays, and failure injection."
          ],
          [
            "[`createUnavailableConnection`](#createunavailableconnection)",
            "`function`",
            "Internal / Plumbing",
            "Creates a frozen degraded-mode DatabaseConnection placeholder when an optional connection fails startup."
          ],
          [
            "[`CreateUnavailableConnectionOptions`](#createunavailableconnectionoptions)",
            "`interface`",
            "Internal / Plumbing",
            "Configuration interface passed to createUnavailableConnection."
          ],
          [
            "[`DatabaseAdapter`](#databaseadapter)",
            "`interface`",
            "Public",
            "Defines the contract for ORM/driver adapters that establish typed DatabaseConnection instances."
          ],
          [
            "[`DatabaseConnection`](#databaseconnection)",
            "`interface`",
            "Public",
            "Represents an active or degraded database connection wrapping a native ORM/driver client with lifecycle controls."
          ],
          [
            "[`DatabaseConnectionError`](#databaseconnectionerror)",
            "`class`",
            "Public",
            "DatabaseError subclass representing connection establishment, abort, or unavailable client access failures."
          ],
          [
            "[`DatabaseConnectionOptions`](#databaseconnectionoptions)",
            "`interface`",
            "Public",
            "Base connection configuration contract shared across database adapters and feature helpers."
          ],
          [
            "[`DatabaseDisposalError`](#databasedisposalerror)",
            "`class`",
            "Public",
            "DatabaseError subclass thrown when closing a DatabaseConnection fails."
          ],
          [
            "[`DatabaseDuplicateConnectionError`](#databaseduplicateconnectionerror)",
            "`class`",
            "Public",
            "DatabaseError subclass thrown when registering two connections with the same normalized name in DatabaseRegistry."
          ],
          [
            "[`DatabaseError`](#databaseerror)",
            "`class`",
            "Public",
            "Base error class for database subsystem failures with automatic message secret redaction and structured diagnostics."
          ],
          [
            "[`DatabaseErrorOptions`](#databaseerroroptions)",
            "`interface`",
            "Public",
            "Constructor options interface for DatabaseError."
          ],
          [
            "[`DatabaseFeatureOptions`](#databasefeatureoptions)",
            "`interface`",
            "Public",
            "Configuration interface for createDatabaseFeature and defineDatabaseFeature."
          ],
          [
            "[`DatabaseHealthCheck`](#databasehealthcheck)",
            "`interface`",
            "Public",
            "Single-connection health probe interface compatible with application health aggregation."
          ],
          [
            "[`DatabaseHealthChecker`](#databasehealthchecker)",
            "`interface`",
            "Public",
            "Interface for checking individual named database connections or all connections together."
          ],
          [
            "[`DatabaseHealthStatus`](#databasehealthstatus)",
            "`interface`",
            "Public",
            "Structured immutable health report returned by connection.ping() and health checkers."
          ],
          [
            "[`DatabaseHealthStatusType`](#databasehealthstatustype)",
            "`type`",
            "Public",
            "Union type of normalized database health states."
          ],
          [
            "[`DatabaseInitializationError`](#databaseinitializationerror)",
            "`class`",
            "Public",
            "DatabaseError subclass thrown when required database initialization or model/adapter setup fails."
          ],
          [
            "[`DatabaseKind`](#databasekind)",
            "`type`",
            "Public",
            "Discriminant union identifying the database family for an adapter or connection."
          ],
          [
            "[`DatabaseLifecycleState`](#databaselifecyclestate)",
            "`type`",
            "Public",
            "Union type modeling the connection lifecycle state machine."
          ],
          [
            "[`DatabaseNotFoundError`](#databasenotfounderror)",
            "`class`",
            "Public",
            "DatabaseError subclass thrown when looking up an unregistered connection name in DatabaseRegistry or DatabaseHealthChecker."
          ],
          [
            "[`DatabaseRegistration`](#databaseregistration)",
            "`interface`",
            "Public",
            "Entry specification passed to DatabaseRegistry.register()."
          ],
          [
            "[`DatabaseRegistry`](#databaseregistry)",
            "`class`",
            "Public",
            "Isolated registry for composing multiple named DatabaseAdapter registrations into a single Core FeatureDefinition."
          ],
          [
            "[`DatabaseTransactional`](#databasetransactional)",
            "`interface`",
            "Public",
            "Optional capability interface for clients or services supporting scoped async transactions."
          ],
          [
            "[`DatabaseTransactionContext`](#databasetransactioncontext)",
            "`interface`",
            "Public",
            "Contract describing an object holding an active native transaction client."
          ],
          [
            "[`defineDatabaseFeature`](#definedatabasefeature)",
            "`const`",
            "Public",
            "Reference alias for createDatabaseFeature matching Core's define* naming convention."
          ],
          [
            "[`getDatabaseConnectionToken`](#getdatabaseconnectiontoken)",
            "`function`",
            "Public",
            "Returns a memoized DI Token for the DatabaseConnection wrapper of a named connection."
          ],
          [
            "[`getDatabaseToken`](#getdatabasetoken)",
            "`function`",
            "Public",
            "Returns a memoized DI Token for the native client of a named database connection."
          ],
          [
            "[`IsolationLevel`](#isolationlevel)",
            "`type`",
            "Public",
            "Union of standard SQL/database transaction isolation levels."
          ],
          [
            "[`MockDatabaseAdapter`](#mockdatabaseadapter)",
            "`interface`",
            "Public",
            "Extended DatabaseAdapter interface exposing test inspection getters for connection, close, and ping invocations."
          ],
          [
            "[`MockDatabaseAdapterOptions`](#mockdatabaseadapteroptions)",
            "`interface`",
            "Public",
            "Configuration and fault-injection options for createMockDatabaseAdapter()."
          ],
          [
            "[`MockDatabaseClient`](#mockdatabaseclient)",
            "`interface`",
            "Public",
            "Default in-memory mock SQL client shape produced by createMockDatabaseAdapter."
          ],
          [
            "[`normalizeConnectionName`](#normalizeconnectionname)",
            "`function`",
            "Internal / Plumbing",
            "Validates and normalizes a database connection identifier."
          ],
          [
            "[`redactDatabaseError`](#redactdatabaseerror)",
            "`function`",
            "Public",
            "Normalizes an unknown thrown value into a single redacted error message string."
          ],
          [
            "[`redactDatabaseSecrets`](#redactdatabasesecrets)",
            "`function`",
            "Public",
            "Scrubs inline URI passwords, sensitive query parameters, and key=value credential pairs from text."
          ],
          [
            "[`redactDatabaseUrl`](#redactdatabaseurl)",
            "`function`",
            "Public",
            "Optional-safe wrapper around redactDatabaseSecrets for database connection URLs."
          ],
          [
            "[`registerDatabaseConnection`](#registerdatabaseconnection)",
            "`function`",
            "Public",
            "Imperatively connects a DatabaseAdapter and registers its close() hook with a Core resource cleanup callback."
          ],
          [
            "[`RegisterDatabaseConnectionOptions`](#registerdatabaseconnectionoptions)",
            "`interface`",
            "Public",
            "Configuration interface for imperative registerDatabaseConnection()."
          ],
          [
            "[`TransactionOptions`](#transactionoptions)",
            "`interface`",
            "Public",
            "Configuration options contract for executing a database transaction."
          ]
        ]
      }
    },
    {
      "title": "`AggregateDatabaseHealth`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { AggregateDatabaseHealth } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Frozen summary shape returned by DatabaseHealthChecker.checkAll().",
        "**Behavior & Lifecycle:** Contains frozen connections array, healthyConnections count, overall status, timestamp, and totalConnections.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-1",
        "language": "typescript",
        "filename": "api-database-1.ts",
        "content": "export interface AggregateDatabaseHealth {\n    readonly connections: readonly DatabaseHealthStatus[];\n    readonly healthyConnections: number;\n    readonly status: DatabaseHealthStatusType;\n    readonly timestamp: number;\n    readonly totalConnections: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connections`",
            "Required",
            "`readonly DatabaseHealthStatus[]`",
            "Individual DatabaseHealthStatus snapshots for each checked connection."
          ],
          [
            "`healthyConnections`",
            "Required",
            "`number`",
            "Count of connections reporting healthy status."
          ],
          [
            "`status`",
            "Required",
            "`DatabaseHealthStatusType`",
            "Overall aggregated health (up | degraded | down)."
          ],
          [
            "`timestamp`",
            "Required",
            "`number`",
            "Unix epoch timestamp in milliseconds when aggregation completed."
          ],
          [
            "`totalConnections`",
            "Required",
            "`number`",
            "Total registered database connections evaluated."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseHealthChecker`](#databasehealthchecker) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker) · [`DatabaseHealthStatus`](#databasehealthstatus)"
    },
    {
      "title": "`clearDatabaseTokenCache`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { clearDatabaseTokenCache } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Clears the module-level client and connection DI token caches.",
        "**Behavior & Lifecycle:** Calls clear() on both clientTokenCache and connectionTokenCache Maps so subsequent getDatabaseToken/getDatabaseConnectionToken calls mint fresh Token instances.",
        "**Returns:** void",
        "**Errors & Edge Cases:** Never throws."
      ],
      "code": {
        "id": "api-database-code-2",
        "language": "typescript",
        "filename": "api-database-2.ts",
        "content": "export declare function clearDatabaseTokenCache(): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken) · [`createDatabaseToken`](#createdatabasetoken)"
    },
    {
      "title": "`createDatabaseConnection`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDatabaseConnection } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Constructs a stateful DatabaseConnection wrapper around a native client with coalesced close() and safe ping() normalization.",
        "**Behavior & Lifecycle:** Defaults initialState to 'connected'. Coalesces concurrent close(signal?) calls via a cached closePromise; skips closing if already 'disconnected'; transitions through 'disconnecting' to 'disconnected' or 'failed'. In ping(signal?), returns 'unavailable' if state is 'disconnected' or 'failed', 'unhealthy' ('AbortError') if signal aborted, 'healthy' default if no custom ping, or runs options.ping(signal) with secret redaction on message and catch-all conversion to 'unhealthy'.",
        "**Returns:** DatabaseConnection<TClient> with live getters for client, kind, name, and state.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError during construction if options.name fails normalizeConnectionName; close() rejects with DatabaseDisposalError (redacted cause) and transitions state to 'failed' if options.close throws."
      ],
      "code": {
        "id": "api-database-code-3",
        "language": "typescript",
        "filename": "api-database-3.ts",
        "content": "export declare function createDatabaseConnection<TClient>(options: CreateDatabaseConnectionOptions<TClient>): DatabaseConnection<TClient>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CreateDatabaseConnectionOptions<TClient>`",
            "CreateDatabaseConnectionOptions providing client, close, kind, name, optional initialState, and optional ping."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-4",
        "language": "typescript",
        "filename": "api-database-4.ts",
        "content": "import { createDatabaseConnection } from \"@rovixjs-internal/database\";\n\nconst conn = createDatabaseConnection({\n  client: { ok: true },\n  kind: \"custom\",\n  name: \"cache\",\n  close: () => undefined,\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`CreateDatabaseConnectionOptions`](#createdatabaseconnectionoptions) · [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseDisposalError`](#databasedisposalerror)"
    },
    {
      "title": "`CreateDatabaseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CreateDatabaseConnectionOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration interface passed to createDatabaseConnection.",
        "**Behavior & Lifecycle:** Requires client, close callback, kind, and name; supports optional initialState and ping callback.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-5",
        "language": "typescript",
        "filename": "api-database-5.ts",
        "content": "export interface CreateDatabaseConnectionOptions<TClient> {\n    readonly client: TClient;\n    readonly close: (signal?: AbortSignal) => Promise<void> | void;\n    readonly initialState?: DatabaseLifecycleState | undefined;\n    readonly kind: DatabaseKind;\n    readonly name: string;\n    readonly ping?: ((signal?: AbortSignal) => Promise<DatabaseHealthStatus> | DatabaseHealthStatus) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`TClient`",
            "Underlying native client/pool instance exposed via DI."
          ],
          [
            "`close`",
            "Required",
            "`(signal?: AbortSignal) => Promise<void> | void`",
            "Teardown callback invoked during application shutdown to close connections or pools."
          ],
          [
            "`initialState`",
            "Optional",
            "`DatabaseLifecycleState | undefined`",
            "Optional initial lifecycle state overriding \"connected\"."
          ],
          [
            "`kind`",
            "Required",
            "`DatabaseKind`",
            "Normalized DatabaseKind identifier (\"prisma\" | \"drizzle\" | \"mongoose\" | \"custom\" | etc.)."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Unique connection identifier (normalized lowercase, e.g. \"default\")."
          ],
          [
            "`ping`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<DatabaseHealthStatus> | DatabaseHealthStatus) | undefined`",
            "Optional readiness probe callback executed by DatabaseHealthChecker."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createDatabaseConnection`](#createdatabaseconnection) · [`DatabaseConnection`](#databaseconnection) · [`DatabaseHealthStatus`](#databasehealthstatus)"
    },
    {
      "title": "`createDatabaseFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDatabaseFeature } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a Core FeatureDefinition registering singleton connection and client providers for any DatabaseAdapter.",
        "**Behavior & Lifecycle:** Normalizes name (options.name ?? options.options.name ?? 'default'). Connection provider calls adapter.connect({ ...options.options, name: connectionName }) and disposes via conn.close(signal); if optional (options.optional === true || options.options.optional === true), catches errors into createUnavailableConnection (so clientToken resolves to undefined). Client provider injects connectionToken and returns conn.client.",
        "**Returns:** FeatureDefinition named 'database:<connectionName>' exporting clientToken and connectionToken.",
        "**Errors & Edge Cases:** Throws synchronously on invalid connection name; at initialization throws DatabaseInitializationError (with redacted cause) if connection fails and optional is not true."
      ],
      "code": {
        "id": "api-database-code-6",
        "language": "typescript",
        "filename": "api-database-6.ts",
        "content": "export declare function createDatabaseFeature<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: DatabaseFeatureOptions<TClient, TOptions>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`DatabaseFeatureOptions<TClient, TOptions>`",
            "DatabaseFeatureOptions specifying adapter, options, optional name, optional flag, global flag (default true), and custom token/connectionToken."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-7",
        "language": "typescript",
        "filename": "api-database-7.ts",
        "content": "import { createDatabaseFeature, createMockDatabaseAdapter } from \"@rovixjs-internal/database\";\n\nconst feature = createDatabaseFeature({\n  adapter: createMockDatabaseAdapter({ name: \"notes\" }),\n  name: \"notes\",\n  options: { url: \"postgres://localhost:5432/notes\" },\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`defineDatabaseFeature`](#definedatabasefeature) · [`DatabaseFeatureOptions`](#databasefeatureoptions) · [`DatabaseRegistry`](#databaseregistry)"
    },
    {
      "title": "`createDatabaseHealthCheck`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDatabaseHealthCheck } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Adapts a single DatabaseConnection into a frozen DatabaseHealthCheck object.",
        "**Behavior & Lifecycle:** Delegates directly without catching or modifying connection.ping() results.",
        "**Returns:** Frozen DatabaseHealthCheck exposing name and check(signal?) delegating to connection.ping(signal).",
        "**Errors & Edge Cases:** Does not throw synchronously; propagates whatever connection.ping(signal) returns or rejects with."
      ],
      "code": {
        "id": "api-database-code-8",
        "language": "typescript",
        "filename": "api-database-8.ts",
        "content": "export declare function createDatabaseHealthCheck(connection: DatabaseConnection): DatabaseHealthCheck;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connection`",
            "Required",
            "`DatabaseConnection`",
            "DatabaseConnection instance to probe."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-9",
        "language": "typescript",
        "filename": "api-database-9.ts",
        "content": "import { createDatabaseConnection, createDatabaseHealthCheck } from \"@rovixjs-internal/database\";\n\nconst conn = createDatabaseConnection({ client: {}, kind: \"custom\", name: \"default\", close: () => {} });\nconst check = createDatabaseHealthCheck(conn);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseHealthCheck`](#databasehealthcheck) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker) · [`DatabaseConnection`](#databaseconnection)"
    },
    {
      "title": "`createDatabaseHealthChecker`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDatabaseHealthChecker } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a multi-connection health aggregator supporting single-connection check() and parallel checkAll().",
        "**Behavior & Lifecycle:** Indexes connections in a Map by conn.name for check() (last entry wins on duplicate names) while checkAll() pings every element of the connections array via Promise.all. Aggregate status is 'healthy' if empty or all healthy, 'unhealthy' if any item is 'unhealthy', or 'degraded' if any item is 'unavailable' or 'degraded'.",
        "**Returns:** Frozen DatabaseHealthChecker with check(name?, signal?) and checkAll(signal?).",
        "**Errors & Edge Cases:** check() throws TypeError/DatabaseError if name is invalid and throws DatabaseNotFoundError if the normalized name is absent from the connection Map."
      ],
      "code": {
        "id": "api-database-code-10",
        "language": "typescript",
        "filename": "api-database-10.ts",
        "content": "export declare function createDatabaseHealthChecker(connections: readonly DatabaseConnection[]): DatabaseHealthChecker;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connections`",
            "Required",
            "`readonly DatabaseConnection[]`",
            "Readonly array of DatabaseConnection instances to monitor."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-11",
        "language": "typescript",
        "filename": "api-database-11.ts",
        "content": "import { createApplication } from \"@rovixjs-internal/core\";\nimport {\n  createDatabaseFeature,\n  createDatabaseHealthChecker,\n  createMockDatabaseAdapter,\n  getDatabaseConnectionToken,\n} from \"@rovixjs-internal/database\";\n\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [createDatabaseFeature({ adapter: createMockDatabaseAdapter(), name: \"main\", options: {} })],\n});\nawait app.initialize();\nconst conn = app.container!.get(getDatabaseConnectionToken(\"main\"));\nconst report = await createDatabaseHealthChecker([conn]).checkAll();\nconsole.log(report.status);\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseHealthChecker`](#databasehealthchecker) · [`AggregateDatabaseHealth`](#aggregatedatabasehealth) · [`DatabaseNotFoundError`](#databasenotfounderror)"
    },
    {
      "title": "`createDatabaseRegistry`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDatabaseRegistry } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Factory function instantiating a new isolated DatabaseRegistry.",
        "**Behavior & Lifecycle:** Provides isolated per-application multi-connection registration without global state.",
        "**Returns:** A new empty DatabaseRegistry instance.",
        "**Errors & Edge Cases:** Never throws."
      ],
      "code": {
        "id": "api-database-code-12",
        "language": "typescript",
        "filename": "api-database-12.ts",
        "content": "export declare function createDatabaseRegistry(): DatabaseRegistry;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-13",
        "language": "typescript",
        "filename": "api-database-13.ts",
        "content": "import { createDatabaseRegistry, createMockDatabaseAdapter } from \"@rovixjs-internal/database\";\n\nconst dbFeature = createDatabaseRegistry()\n  .register({ name: \"primary\", adapter: createMockDatabaseAdapter(), options: {} })\n  .toFeature({ global: true });\nvoid dbFeature;",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseRegistry`](#databaseregistry) · [`DatabaseRegistration`](#databaseregistration)"
    },
    {
      "title": "`createDatabaseToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDatabaseToken } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a brand-new uncached DI Token for a database client without reading or mutating the shared token cache.",
        "**Behavior & Lifecycle:** Calls normalizeConnectionName(name) and delegates to Core createToken(); unlike getDatabaseToken, repeated calls with the same name return distinct object identities.",
        "**Returns:** A newly created frozen Token<TClient> with description 'database.client.<normalized>'.",
        "**Errors & Edge Cases:** Throws TypeError if name is not a string; throws DatabaseError (code 'INVALID_CONNECTION_NAME') if empty or invalid format."
      ],
      "code": {
        "id": "api-database-code-14",
        "language": "typescript",
        "filename": "api-database-14.ts",
        "content": "export declare function createDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default'), validated and trimmed via normalizeConnectionName."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`normalizeConnectionName`](#normalizeconnectionname) · [`clearDatabaseTokenCache`](#cleardatabasetokencache)"
    },
    {
      "title": "`createMockDatabaseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createMockDatabaseAdapter } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates an in-memory DatabaseAdapter test double with call counters, recorded SQL queries, delays, and failure injection.",
        "**Behavior & Lifecycle:** Default MockDatabaseClient records query(sql) strings and resolves { rowCount: 1, rows: [{ result: 1 }] }. connect() waits connectDelayMs if > 0 and delegates lifecycle to createDatabaseConnection; close() increments closeCalls; ping() waits pingDelayMs if > 0 and returns latencyMs 1.",
        "**Returns:** MockDatabaseAdapter<TClient, TOptions> tracking connectCalls, closeCalls, pingCalls, and lastConnectedOptions.",
        "**Errors & Edge Cases:** connect() throws DatabaseConnectionError if signal?.aborted === true or shouldFailConnect === true (or throws custom connectError); close() rejects with closeError or Error when shouldFailClose === true (wrapped by createDatabaseConnection into DatabaseDisposalError); ping() throws pingError or Error when shouldFailPing === true (converted by createDatabaseConnection to status 'unhealthy')."
      ],
      "code": {
        "id": "api-database-code-15",
        "language": "typescript",
        "filename": "api-database-15.ts",
        "content": "export declare function createMockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(adapterOptions?: MockDatabaseAdapterOptions<TClient>): MockDatabaseAdapter<TClient, TOptions>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Optional",
            "`MockDatabaseAdapterOptions<TClient>`",
            "Optional MockDatabaseAdapterOptions (defaults to {}) configuring name ('mock'), kind ('sql'), custom client, delays, and failure flags/errors."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-16",
        "language": "typescript",
        "filename": "api-database-16.ts",
        "content": "import { createMockDatabaseAdapter } from \"@rovixjs-internal/database\";\n\nconst adapter = createMockDatabaseAdapter({ name: \"test-db\" });\nconst conn = await adapter.connect({});\nawait conn.client.query(\"SELECT 1\");\nawait conn.close();",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`MockDatabaseAdapter`](#mockdatabaseadapter) · [`MockDatabaseAdapterOptions`](#mockdatabaseadapteroptions) · [`MockDatabaseClient`](#mockdatabaseclient)"
    },
    {
      "title": "`createUnavailableConnection`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createUnavailableConnection } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Creates a frozen degraded-mode DatabaseConnection placeholder when an optional connection fails startup.",
        "**Behavior & Lifecycle:** Normalizes options.name and redacts options.cause via redactDatabaseError; ping() resolves to frozen status with error 'ConnectionUnavailable', latencyMs 0, and current timestamp.",
        "**Returns:** Frozen DatabaseConnection<TClient> with state 'failed', client as undefined, no-op close(), and ping() resolving to status 'unavailable'.",
        "**Errors & Edge Cases:** Throws TypeError or DatabaseError if options.name fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-17",
        "language": "typescript",
        "filename": "api-database-17.ts",
        "content": "export declare function createUnavailableConnection<TClient = unknown>(options: CreateUnavailableConnectionOptions): DatabaseConnection<TClient>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`CreateUnavailableConnectionOptions`",
            "CreateUnavailableConnectionOptions specifying kind, name, optional cause, and optional unused adapterName."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`CreateUnavailableConnectionOptions`](#createunavailableconnectionoptions) · [`createDatabaseConnection`](#createdatabaseconnection) · [`createDatabaseFeature`](#createdatabasefeature)"
    },
    {
      "title": "`CreateUnavailableConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { CreateUnavailableConnectionOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Configuration interface passed to createUnavailableConnection.",
        "**Behavior & Lifecycle:** Requires kind and name, with optional cause and adapterName (adapterName is currently ignored in implementation).",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-18",
        "language": "typescript",
        "filename": "api-database-18.ts",
        "content": "export interface CreateUnavailableConnectionOptions {\n    readonly adapterName?: string | undefined;\n    readonly cause?: unknown;\n    readonly kind: DatabaseKind;\n    readonly name: string;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapterName`",
            "Optional",
            "`string | undefined`",
            "Adapter package identifier displayed in unavailable error diagnostics."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Original initialization error stored internally and sanitized on diagnostics."
          ],
          [
            "`kind`",
            "Required",
            "`DatabaseKind`",
            "DatabaseKind classification of the failed optional connection."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Normalized connection name for which a degraded fallback proxy was created."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseKind`](#databasekind)"
    },
    {
      "title": "`DatabaseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseAdapter } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Defines the contract for ORM/driver adapters that establish typed DatabaseConnection instances.",
        "**Behavior & Lifecycle:** Exposes readonly kind ('sql' | 'mongodb' | 'custom') and name, plus connect(options, signal?) returning Promise<DatabaseConnection<TClient>>.",
        "**Errors & Edge Cases:** Implementations typically throw DatabaseConnectionError or DatabaseInitializationError on startup failure or signal abort."
      ],
      "code": {
        "id": "api-database-code-19",
        "language": "typescript",
        "filename": "api-database-19.ts",
        "content": "export interface DatabaseAdapter<TClient = unknown, TOptions = DatabaseConnectionOptions> {\n    readonly kind: DatabaseKind;\n    readonly name: string;\n    connect(options: TOptions, signal?: AbortSignal): Promise<DatabaseConnection<TClient>>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`kind`",
            "Required",
            "`DatabaseKind`",
            "Engine/ORM adapter kind identifier."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Adapter identifier label used in logs and health checks."
          ],
          [
            "`connect`",
            "Required",
            "`(options: TOptions, signal?: AbortSignal) => Promise<DatabaseConnection<TClient>>`",
            "Asynchronous factory establishing and returning an active DatabaseConnection."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseConnection`](#databaseconnection) · [`DatabaseConnectionOptions`](#databaseconnectionoptions) · [`createMockDatabaseAdapter`](#createmockdatabaseadapter)"
    },
    {
      "title": "`DatabaseConnection`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseConnection } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Represents an active or degraded database connection wrapping a native ORM/driver client with lifecycle controls.",
        "**Behavior & Lifecycle:** Exposes client, kind, name, state ('disconnected' | 'connecting' | 'connected' | 'disconnecting' | 'failed'), close(signal?), and ping(signal?).",
        "**Errors & Edge Cases:** close(signal?) throws DatabaseDisposalError on teardown failure when implemented via createDatabaseConnection."
      ],
      "code": {
        "id": "api-database-code-20",
        "language": "typescript",
        "filename": "api-database-20.ts",
        "content": "export interface DatabaseConnection<TClient = unknown> {\n    readonly client: TClient;\n    readonly kind: DatabaseKind;\n    readonly name: string;\n    readonly state: DatabaseLifecycleState;\n    close(signal?: AbortSignal): Promise<void>;\n    ping(signal?: AbortSignal): Promise<DatabaseHealthStatus>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`TClient`",
            "Native database or ORM client instance."
          ],
          [
            "`kind`",
            "Required",
            "`DatabaseKind`",
            "Adapter kind classification."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Normalized connection name."
          ],
          [
            "`state`",
            "Required",
            "`DatabaseLifecycleState`",
            "Current DatabaseLifecycleState (connecting | connected | degraded | closing | closed | error)."
          ],
          [
            "`close`",
            "Required",
            "`(signal?: AbortSignal) => Promise<void>`",
            "Closes the database connection/pool cleanly with optional AbortSignal timeout."
          ],
          [
            "`ping`",
            "Required",
            "`(signal?: AbortSignal) => Promise<DatabaseHealthStatus>`",
            "Runs a live readiness health probe returning DatabaseHealthStatus."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createDatabaseConnection`](#createdatabaseconnection) · [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseLifecycleState`](#databaselifecyclestate)"
    },
    {
      "title": "`DatabaseConnectionError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DatabaseConnectionError } from \"@rovixjs-internal/database\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DatabaseError subclass representing connection establishment, abort, or unavailable client access failures.",
        "**Behavior & Lifecycle:** Fixes error code to 'DATABASE_CONNECTION_ERROR' and inherits toDiagnostic() from DatabaseError.",
        "**Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_CONNECTION_ERROR'."
      ],
      "code": {
        "id": "api-database-code-21",
        "language": "typescript",
        "filename": "api-database-21.ts",
        "content": "export declare class DatabaseConnectionError extends DatabaseError {\n    constructor(message: string, options?: Omit<DatabaseErrorOptions, \"code\">);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Error message redacted via DatabaseError constructor."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<DatabaseErrorOptions, \"code\">`",
            "Optional Omit<DatabaseErrorOptions, 'code'> providing cause, connectionName, or diagnostic."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseInitializationError`](#databaseinitializationerror) · [`createUnavailableConnection`](#createunavailableconnection)"
    },
    {
      "title": "`DatabaseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseConnectionOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Base connection configuration contract shared across database adapters and feature helpers.",
        "**Behavior & Lifecycle:** Supports optional name, url, optional degraded-startup flag, connectTimeoutMs, and disconnectTimeoutMs; core adapters do not internally enforce timeout timers beyond AbortSignal.",
        "**Errors & Edge Cases:** Invalid name values fail when passed through normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-22",
        "language": "typescript",
        "filename": "api-database-22.ts",
        "content": "export interface DatabaseConnectionOptions {\n    readonly connectTimeoutMs?: number | undefined;\n    readonly disconnectTimeoutMs?: number | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly url?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connectTimeoutMs`",
            "Optional",
            "`number | undefined`",
            "Timeout in milliseconds applied while establishing the initial connection."
          ],
          [
            "`disconnectTimeoutMs`",
            "Optional",
            "`number | undefined`",
            "Timeout in milliseconds enforced during graceful shutdown teardown."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Logical connection identifier (defaults to \"default\")."
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`",
            "When true, startup failure creates a degraded connection instead of aborting boot."
          ],
          [
            "`url`",
            "Optional",
            "`string | undefined`",
            "Optional database connection string (automatically redacted in errors/diagnostics)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseAdapter`](#databaseadapter) · [`createDatabaseFeature`](#createdatabasefeature) · [`normalizeConnectionName`](#normalizeconnectionname)"
    },
    {
      "title": "`DatabaseDisposalError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DatabaseDisposalError } from \"@rovixjs-internal/database\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DatabaseError subclass thrown when closing a DatabaseConnection fails.",
        "**Behavior & Lifecycle:** Fixes error code to 'DATABASE_DISPOSAL_ERROR'.",
        "**Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_DISPOSAL_ERROR'."
      ],
      "code": {
        "id": "api-database-code-23",
        "language": "typescript",
        "filename": "api-database-23.ts",
        "content": "export declare class DatabaseDisposalError extends DatabaseError {\n    constructor(message: string, options?: Omit<DatabaseErrorOptions, \"code\">);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Error message redacted via DatabaseError constructor."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<DatabaseErrorOptions, \"code\">`",
            "Optional Omit<DatabaseErrorOptions, 'code'> providing cause, connectionName, or diagnostic."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseError`](#databaseerror) · [`createDatabaseConnection`](#createdatabaseconnection)"
    },
    {
      "title": "`DatabaseDuplicateConnectionError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DatabaseDuplicateConnectionError } from \"@rovixjs-internal/database\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DatabaseError subclass thrown when registering two connections with the same normalized name in DatabaseRegistry.",
        "**Behavior & Lifecycle:** Formats message `Database connection \"<connectionName>\" is already registered.` with code 'DATABASE_DUPLICATE_CONNECTION'.",
        "**Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_DUPLICATE_CONNECTION'."
      ],
      "code": {
        "id": "api-database-code-24",
        "language": "typescript",
        "filename": "api-database-24.ts",
        "content": "export declare class DatabaseDuplicateConnectionError extends DatabaseError {\n    constructor(connectionName: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connectionName`",
            "Required",
            "`string`",
            "Normalized connection name that collided."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseRegistry`](#databaseregistry) · [`DatabaseNotFoundError`](#databasenotfounderror)"
    },
    {
      "title": "`DatabaseError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DatabaseError } from \"@rovixjs-internal/database\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Base error class for database subsystem failures with automatic message secret redaction and structured diagnostics.",
        "**Behavior & Lifecycle:** Sets this.name = new.target.name, forwards { cause } only when options.cause !== undefined, freezes a shallow copy of options.diagnostic (diagnostic keys/values are NOT auto-redacted), and provides toDiagnostic().",
        "**Errors & Edge Cases:** Base Error subclass; if message is non-string at runtime redactDatabaseSecrets coerces it to empty string."
      ],
      "code": {
        "id": "api-database-code-25",
        "language": "typescript",
        "filename": "api-database-25.ts",
        "content": "export declare class DatabaseError extends Error {\n    readonly code: string;\n    readonly connectionName?: string | undefined;\n    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;\n    constructor(message: string, options?: DatabaseErrorOptions);\n    toDiagnostic(): Readonly<Record<string, unknown>>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Error message string; redacted immediately via redactDatabaseSecrets before calling Error constructor."
          ],
          [
            "`options`",
            "Optional",
            "`DatabaseErrorOptions`",
            "Optional DatabaseErrorOptions with cause, code (defaults to 'DATABASE_ERROR'), connectionName, and diagnostic record."
          ]
        ]
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`code`",
            "readonly property (required)",
            "`string`",
            "Structured database error code (for example ROVIX_DB_CONNECTION_FAILED)."
          ],
          [
            "`connectionName`",
            "readonly property (optional)",
            "`string | undefined`",
            "Normalized connection name associated with the error when known."
          ],
          [
            "`diagnostic`",
            "readonly property (optional)",
            "`Readonly<Record<string, unknown>> | undefined`",
            "Redacted diagnostic metadata safe to inspect in structured logs."
          ],
          [
            "`toDiagnostic`",
            "method",
            "`toDiagnostic(): Readonly<Record<string, unknown>>`",
            "Returns sanitized diagnostic object with connection credentials stripped."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseErrorOptions`](#databaseerroroptions) · [`redactDatabaseSecrets`](#redactdatabasesecrets) · [`DatabaseConnectionError`](#databaseconnectionerror)"
    },
    {
      "title": "`DatabaseErrorOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseErrorOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Constructor options interface for DatabaseError.",
        "**Behavior & Lifecycle:** Allows cause, code, connectionName, and diagnostic metadata object.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-26",
        "language": "typescript",
        "filename": "api-database-26.ts",
        "content": "export interface DatabaseErrorOptions {\n    readonly cause?: unknown;\n    readonly code?: string | undefined;\n    readonly connectionName?: string | undefined;\n    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Original underlying database driver or connection error."
          ],
          [
            "`code`",
            "Optional",
            "`string | undefined`",
            "Optional machine-readable database error code override."
          ],
          [
            "`connectionName`",
            "Optional",
            "`string | undefined`",
            "Logical connection name associated with the failure."
          ],
          [
            "`diagnostic`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`",
            "Additional redacted diagnostic properties."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseConnectionError`](#databaseconnectionerror) · [`DatabaseInitializationError`](#databaseinitializationerror)"
    },
    {
      "title": "`DatabaseFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseFeatureOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration interface for createDatabaseFeature and defineDatabaseFeature.",
        "**Behavior & Lifecycle:** Accepts adapter, options, optional name, optional flag, global (defaults true), token, and connectionToken.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-27",
        "language": "typescript",
        "filename": "api-database-27.ts",
        "content": "export interface DatabaseFeatureOptions<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {\n    readonly adapter: DatabaseAdapter<TClient, TOptions>;\n    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;\n    readonly global?: boolean | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options: TOptions;\n    readonly token?: Token<TClient> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapter`",
            "Required",
            "`DatabaseAdapter<TClient, TOptions>`",
            "DatabaseAdapter implementation handling connect, ping, and close."
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TClient>> | undefined`",
            "Optional override token receiving the full DatabaseConnection wrapper."
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`",
            "Exposes database client and connection tokens globally to all features when true."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Logical connection name and feature suffix (defaults to \"default\")."
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`",
            "Marks this connection non-fatal during startup initialization when true."
          ],
          [
            "`options`",
            "Required",
            "`TOptions`",
            "Driver/adapter-specific connection options forwarded to adapter.connect()."
          ],
          [
            "`token`",
            "Optional",
            "`Token<TClient> | undefined`",
            "Optional override DI token receiving the raw client directly."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createDatabaseFeature`](#createdatabasefeature) · [`DatabaseAdapter`](#databaseadapter) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)"
    },
    {
      "title": "`DatabaseHealthCheck`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseHealthCheck } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Single-connection health probe interface compatible with application health aggregation.",
        "**Behavior & Lifecycle:** Exposes readonly name and check(signal?) returning Promise<DatabaseHealthStatus>.",
        "**Errors & Edge Cases:** None defined on the interface; createDatabaseHealthCheck delegates to connection.ping(signal)."
      ],
      "code": {
        "id": "api-database-code-28",
        "language": "typescript",
        "filename": "api-database-28.ts",
        "content": "export interface DatabaseHealthCheck {\n    readonly name: string;\n    check(signal?: AbortSignal): Promise<DatabaseHealthStatus>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`",
            "Normalized connection name reported by this health check."
          ],
          [
            "`check`",
            "Required",
            "`(signal?: AbortSignal) => Promise<DatabaseHealthStatus>`",
            "Executes connection.ping() with timing and error normalization."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createDatabaseHealthCheck`](#createdatabasehealthcheck) · [`DatabaseHealthStatus`](#databasehealthstatus) · [`DatabaseHealthChecker`](#databasehealthchecker)"
    },
    {
      "title": "`DatabaseHealthChecker`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseHealthChecker } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Interface for checking individual named database connections or all connections together.",
        "**Behavior & Lifecycle:** Defines check(name?, signal?) and checkAll(signal?).",
        "**Errors & Edge Cases:** Implementations may throw DatabaseNotFoundError when check() targets an unknown name."
      ],
      "code": {
        "id": "api-database-code-29",
        "language": "typescript",
        "filename": "api-database-29.ts",
        "content": "export interface DatabaseHealthChecker {\n    check(name?: string, signal?: AbortSignal): Promise<DatabaseHealthStatus>;\n    checkAll(signal?: AbortSignal): Promise<AggregateDatabaseHealth>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`check`",
            "Required",
            "`(name?: string, signal?: AbortSignal) => Promise<DatabaseHealthStatus>`",
            "Runs a single named connection health check (defaults to \"default\")."
          ],
          [
            "`checkAll`",
            "Required",
            "`(signal?: AbortSignal) => Promise<AggregateDatabaseHealth>`",
            "Runs health checks across all registered connections and computes AggregateDatabaseHealth."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createDatabaseHealthChecker`](#createdatabasehealthchecker) · [`AggregateDatabaseHealth`](#aggregatedatabasehealth) · [`DatabaseHealthStatus`](#databasehealthstatus)"
    },
    {
      "title": "`DatabaseHealthStatus`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseHealthStatus } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structured immutable health report returned by connection.ping() and health checkers.",
        "**Behavior & Lifecycle:** Contains name, status, latencyMs, timestamp, and optional details, error, and message fields.",
        "**Errors & Edge Cases:** Message strings returned through createDatabaseConnection.ping() are passed through redactDatabaseSecrets."
      ],
      "code": {
        "id": "api-database-code-30",
        "language": "typescript",
        "filename": "api-database-30.ts",
        "content": "export interface DatabaseHealthStatus {\n    readonly details?: Readonly<Record<string, unknown>> | undefined;\n    readonly error?: string | undefined;\n    readonly latencyMs: number;\n    readonly message?: string | undefined;\n    readonly name: string;\n    readonly status: DatabaseHealthStatusType;\n    readonly timestamp: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`details`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`",
            "Optional sanitized metadata returned by the adapter ping probe."
          ],
          [
            "`error`",
            "Optional",
            "`string | undefined`",
            "Redacted error summary string when status is \"down\" or \"degraded\"."
          ],
          [
            "`latencyMs`",
            "Required",
            "`number`",
            "Elapsed readiness probe latency in milliseconds."
          ],
          [
            "`message`",
            "Optional",
            "`string | undefined`",
            "Optional status description string."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Normalized connection name evaluated."
          ],
          [
            "`status`",
            "Required",
            "`DatabaseHealthStatusType`",
            "Computed connection health (\"up\" | \"degraded\" | \"down\")."
          ],
          [
            "`timestamp`",
            "Required",
            "`number`",
            "Unix epoch timestamp in milliseconds when check completed."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseHealthStatusType`](#databasehealthstatustype) · [`createDatabaseHealthCheck`](#createdatabasehealthcheck) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker)"
    },
    {
      "title": "`DatabaseHealthStatusType`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseHealthStatusType } from \"@rovixjs-internal/database\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union type of normalized database health states.",
        "**Behavior & Lifecycle:** Permits 'healthy', 'unhealthy', 'unavailable', or 'degraded'.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-31",
        "language": "typescript",
        "filename": "api-database-31.ts",
        "content": "export type DatabaseHealthStatusType = \"healthy\" | \"unhealthy\" | \"unavailable\" | \"degraded\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseHealthStatus`](#databasehealthstatus) · [`AggregateDatabaseHealth`](#aggregatedatabasehealth) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker)"
    },
    {
      "title": "`DatabaseInitializationError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DatabaseInitializationError } from \"@rovixjs-internal/database\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DatabaseError subclass thrown when required database initialization or model/adapter setup fails.",
        "**Behavior & Lifecycle:** Fixes error code to 'DATABASE_INITIALIZATION_ERROR'.",
        "**Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_INITIALIZATION_ERROR'."
      ],
      "code": {
        "id": "api-database-code-32",
        "language": "typescript",
        "filename": "api-database-32.ts",
        "content": "export declare class DatabaseInitializationError extends DatabaseError {\n    constructor(message: string, options?: Omit<DatabaseErrorOptions, \"code\">);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`message`",
            "Required",
            "`string`",
            "Error message redacted via DatabaseError constructor."
          ],
          [
            "`options`",
            "Optional",
            "`Omit<DatabaseErrorOptions, \"code\">`",
            "Optional Omit<DatabaseErrorOptions, 'code'> providing cause, connectionName, or diagnostic."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseError`](#databaseerror) · [`createDatabaseFeature`](#createdatabasefeature) · [`registerDatabaseConnection`](#registerdatabaseconnection)"
    },
    {
      "title": "`DatabaseKind`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseKind } from \"@rovixjs-internal/database\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Discriminant union identifying the database family for an adapter or connection.",
        "**Behavior & Lifecycle:** Permits 'sql', 'mongodb', or 'custom'.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-33",
        "language": "typescript",
        "filename": "api-database-33.ts",
        "content": "export type DatabaseKind = \"sql\" | \"mongodb\" | \"custom\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseAdapter`](#databaseadapter) · [`DatabaseConnection`](#databaseconnection) · [`CreateDatabaseConnectionOptions`](#createdatabaseconnectionoptions)"
    },
    {
      "title": "`DatabaseLifecycleState`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseLifecycleState } from \"@rovixjs-internal/database\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union type modeling the connection lifecycle state machine.",
        "**Behavior & Lifecycle:** Permits 'disconnected', 'connecting', 'connected', 'disconnecting', and 'failed'.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-34",
        "language": "typescript",
        "filename": "api-database-34.ts",
        "content": "export type DatabaseLifecycleState = \"disconnected\" | \"connecting\" | \"connected\" | \"disconnecting\" | \"failed\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseConnection`](#databaseconnection) · [`createDatabaseConnection`](#createdatabaseconnection) · [`createUnavailableConnection`](#createunavailableconnection)"
    },
    {
      "title": "`DatabaseNotFoundError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DatabaseNotFoundError } from \"@rovixjs-internal/database\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** DatabaseError subclass thrown when looking up an unregistered connection name in DatabaseRegistry or DatabaseHealthChecker.",
        "**Behavior & Lifecycle:** Formats message `Database connection \"<connectionName>\" was not found.` with code 'DATABASE_NOT_FOUND'.",
        "**Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_NOT_FOUND'."
      ],
      "code": {
        "id": "api-database-code-35",
        "language": "typescript",
        "filename": "api-database-35.ts",
        "content": "export declare class DatabaseNotFoundError extends DatabaseError {\n    constructor(connectionName: string);\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Constructor Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connectionName`",
            "Required",
            "`string`",
            "Normalized connection name that could not be found."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseRegistry`](#databaseregistry) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker)"
    },
    {
      "title": "`DatabaseRegistration`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseRegistration } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Entry specification passed to DatabaseRegistry.register().",
        "**Behavior & Lifecycle:** Pairs an adapter and options with optional name, optional flag, and custom client/connection DI tokens.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-36",
        "language": "typescript",
        "filename": "api-database-36.ts",
        "content": "export interface DatabaseRegistration<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {\n    readonly adapter: DatabaseAdapter<TClient, TOptions>;\n    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options: TOptions;\n    readonly token?: Token<TClient> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapter`",
            "Required",
            "`DatabaseAdapter<TClient, TOptions>`",
            "DatabaseAdapter registered for this named connection."
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TClient>> | undefined`",
            "Optional explicit token binding for the DatabaseConnection wrapper."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Optional connection name overriding options.name (defaults to \"default\")."
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`",
            "Allows application boot to continue in degraded state if connecting fails."
          ],
          [
            "`options`",
            "Required",
            "`TOptions`",
            "Connection options passed to adapter.connect()."
          ],
          [
            "`token`",
            "Optional",
            "`Token<TClient> | undefined`",
            "Optional explicit DI token binding for the native client."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseRegistry`](#databaseregistry) · [`createDatabaseRegistry`](#createdatabaseregistry)"
    },
    {
      "title": "`DatabaseRegistry`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { DatabaseRegistry } from \"@rovixjs-internal/database\";`",
        "**Kind:** `class` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Isolated registry for composing multiple named DatabaseAdapter registrations into a single Core FeatureDefinition.",
        "**Behavior & Lifecycle:** Stores registrations in a private Map keyed by normalized name; exposes fluent register(), has(), get(), getNames() (frozen), clear(), and toFeature({ global?, name? }) (defaults global: true, name: 'database:registry'). Each registered entry compiles to singleton connection and client providers with dispose hooks and optional degraded fallback via createUnavailableConnection.",
        "**Errors & Edge Cases:** register() throws DatabaseDuplicateConnectionError on duplicate normalized names; get() throws DatabaseNotFoundError when missing; register/has/get throw TypeError or DatabaseError on invalid connection names; connection initialization throws DatabaseInitializationError when non-optional."
      ],
      "code": {
        "id": "api-database-code-37",
        "language": "typescript",
        "filename": "api-database-37.ts",
        "content": "export declare class DatabaseRegistry {\n    #private;\n    register<TClient, TOptions extends DatabaseConnectionOptions>(registration: DatabaseRegistration<TClient, TOptions>): this;\n    has(name: string): boolean;\n    get<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(name: string): DatabaseRegistration<TClient, TOptions>;\n    getNames(): readonly string[];\n    clear(): void;\n    toFeature(options?: {\n        readonly global?: boolean;\n        readonly name?: string;\n    }): FeatureDefinition;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Kind",
          "Type / Signature",
          "Description"
        ],
        "rows": [
          [
            "`register`",
            "method",
            "`register<TClient, TOptions extends DatabaseConnectionOptions>(registration: DatabaseRegistration<TClient, TOptions>): this`",
            "Registers a named DatabaseRegistration entry fluently and validates uniqueness."
          ],
          [
            "`has`",
            "method",
            "`has(name: string): boolean`",
            "Checks whether a normalized connection name is registered."
          ],
          [
            "`get`",
            "method",
            "`get<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(name: string): DatabaseRegistration<TClient, TOptions>`",
            "Retrieves a registered DatabaseRegistration by name or throws DatabaseNotFoundError."
          ],
          [
            "`getNames`",
            "method",
            "`getNames(): readonly string[]`",
            "Returns a frozen list of all registered connection names."
          ],
          [
            "`clear`",
            "method",
            "`clear(): void`",
            "Removes all registrations from the registry instance."
          ],
          [
            "`toFeature`",
            "method",
            "`toFeature(options?: { readonly global?: boolean; readonly name?: string; }): FeatureDefinition`",
            "Compiles all registered connections into a single Core FeatureDefinition."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-38",
        "language": "typescript",
        "filename": "api-database-38.ts",
        "content": "import { DatabaseRegistry, createMockDatabaseAdapter, MockDatabaseClient } from \"@rovixjs-internal/database\";\n\nconst registry = new DatabaseRegistry().register({\n  adapter: createMockDatabaseAdapter<MockDatabaseClient>({ name: \"mock\" }),\n  name: \"primary\",\n  options: { url: \"postgres://localhost:5432/app\" },\n});\nconst dbFeature = registry.toFeature({ global: true });",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`createDatabaseRegistry`](#createdatabaseregistry) · [`DatabaseRegistration`](#databaseregistration) · [`DatabaseDuplicateConnectionError`](#databaseduplicateconnectionerror)"
    },
    {
      "title": "`DatabaseTransactional`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseTransactional } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Optional capability interface for clients or services supporting scoped async transactions.",
        "**Behavior & Lifecycle:** Defines transaction<R>(handler, options?); note that official ORM adapters expose native client transactions directly rather than wrapping them with this interface.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-39",
        "language": "typescript",
        "filename": "api-database-39.ts",
        "content": "export interface DatabaseTransactional<TClient = unknown, TResult = unknown> {\n    transaction<R = TResult>(handler: (tx: TClient) => Promise<R>, options?: TransactionOptions): Promise<R>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`transaction`",
            "Required",
            "`<R = TResult>(handler: (tx: TClient) => Promise<R>, options?: TransactionOptions) => Promise<R>`",
            "Executes an async unit-of-work callback with a scoped transactional client."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`TransactionOptions`](#transactionoptions) · [`IsolationLevel`](#isolationlevel) · [`DatabaseTransactionContext`](#databasetransactioncontext)"
    },
    {
      "title": "`DatabaseTransactionContext`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DatabaseTransactionContext } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Contract describing an object holding an active native transaction client.",
        "**Behavior & Lifecycle:** Exposes readonly transaction: TTransactionClient without imposing query wrappers per ADR-017.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-40",
        "language": "typescript",
        "filename": "api-database-40.ts",
        "content": "export interface DatabaseTransactionContext<TTransactionClient = unknown> {\n    readonly transaction: TTransactionClient;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`transaction`",
            "Required",
            "`TTransactionClient`",
            "Active transaction-scoped database/ORM client instance."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DatabaseTransactional`](#databasetransactional) · [`TransactionOptions`](#transactionoptions) · [`IsolationLevel`](#isolationlevel)"
    },
    {
      "title": "`defineDatabaseFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defineDatabaseFeature } from \"@rovixjs-internal/database\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reference alias for createDatabaseFeature matching Core's define* naming convention.",
        "**Behavior & Lifecycle:** Identical runtime reference to createDatabaseFeature (export const defineDatabaseFeature = createDatabaseFeature).",
        "**Returns:** FeatureDefinition for the configured database connection.",
        "**Errors & Edge Cases:** Identical to createDatabaseFeature."
      ],
      "code": {
        "id": "api-database-code-41",
        "language": "typescript",
        "filename": "api-database-41.ts",
        "content": "export declare const defineDatabaseFeature: typeof createDatabaseFeature;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`createDatabaseFeature`](#createdatabasefeature) · [`DatabaseFeatureOptions`](#databasefeatureoptions)"
    },
    {
      "title": "`getDatabaseConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getDatabaseConnectionToken } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns a memoized DI Token for the DatabaseConnection wrapper of a named connection.",
        "**Behavior & Lifecycle:** Normalizes name and looks up/populates the module-level connectionTokenCache Map so callers share identical Token references.",
        "**Returns:** Cached Token<DatabaseConnection<TClient>> keyed by 'database.connection.<normalized>'.",
        "**Errors & Edge Cases:** Throws TypeError if name is not a string; throws DatabaseError (code 'INVALID_CONNECTION_NAME') if invalid."
      ],
      "code": {
        "id": "api-database-code-42",
        "language": "typescript",
        "filename": "api-database-42.ts",
        "content": "export declare function getDatabaseConnectionToken<TClient = unknown>(name?: string): Token<DatabaseConnection<TClient>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`clearDatabaseTokenCache`](#cleardatabasetokencache) · [`DatabaseConnection`](#databaseconnection)"
    },
    {
      "title": "`getDatabaseToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getDatabaseToken } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns a memoized DI Token for the native client of a named database connection.",
        "**Behavior & Lifecycle:** Normalizes name and stores the Token in the module-level clientTokenCache Map; shared by db-drizzle, db-prisma, and db-mongoose client token helpers.",
        "**Returns:** Cached Token<TClient> keyed by 'database.client.<normalized>'.",
        "**Errors & Edge Cases:** Throws TypeError if name is not a string; throws DatabaseError (code 'INVALID_CONNECTION_NAME') if invalid."
      ],
      "code": {
        "id": "api-database-code-43",
        "language": "typescript",
        "filename": "api-database-43.ts",
        "content": "export declare function getDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-44",
        "language": "typescript",
        "filename": "api-database-44.ts",
        "content": "import { getDatabaseToken } from \"@rovixjs-internal/database\";\n\nconst DB_TOKEN = getDatabaseToken<{ query(sql: string): Promise<unknown> }>(\"primary\");",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken) · [`createDatabaseToken`](#createdatabasetoken) · [`clearDatabaseTokenCache`](#cleardatabasetokencache)"
    },
    {
      "title": "`IsolationLevel`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { IsolationLevel } from \"@rovixjs-internal/database\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of standard SQL/database transaction isolation levels.",
        "**Behavior & Lifecycle:** Permits 'read-uncommitted', 'read-committed', 'repeatable-read', 'serializable', and 'snapshot'.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-45",
        "language": "typescript",
        "filename": "api-database-45.ts",
        "content": "export type IsolationLevel = \"read-uncommitted\" | \"read-committed\" | \"repeatable-read\" | \"serializable\" | \"snapshot\";",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`TransactionOptions`](#transactionoptions) · [`DatabaseTransactional`](#databasetransactional)"
    },
    {
      "title": "`MockDatabaseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MockDatabaseAdapter } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Extended DatabaseAdapter interface exposing test inspection getters for connection, close, and ping invocations.",
        "**Behavior & Lifecycle:** Exposes readonly closeCalls, connectCalls, pingCalls, and lastConnectedOptions alongside DatabaseAdapter members.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-46",
        "language": "typescript",
        "filename": "api-database-46.ts",
        "content": "export interface MockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> extends DatabaseAdapter<TClient, TOptions> {\n    readonly closeCalls: number;\n    readonly connectCalls: number;\n    readonly lastConnectedOptions: TOptions | undefined;\n    readonly pingCalls: number;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`closeCalls`",
            "Required",
            "`number`",
            "Recorded count of close() calls triggered during shutdown tests."
          ],
          [
            "`connectCalls`",
            "Required",
            "`number`",
            "Recorded count of connect() calls triggered during boot tests."
          ],
          [
            "`lastConnectedOptions`",
            "Required",
            "`TOptions | undefined`",
            "Most recent connection options received by connect()."
          ],
          [
            "`pingCalls`",
            "Required",
            "`number`",
            "Recorded count of readiness ping() calls during health check tests."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createMockDatabaseAdapter`](#createmockdatabaseadapter) · [`MockDatabaseAdapterOptions`](#mockdatabaseadapteroptions) · [`MockDatabaseClient`](#mockdatabaseclient)"
    },
    {
      "title": "`MockDatabaseAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MockDatabaseAdapterOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration and fault-injection options for createMockDatabaseAdapter().",
        "**Behavior & Lifecycle:** Allows overriding client, name, kind, artificial connectDelayMs/pingDelayMs delays, and shouldFailConnect/shouldFailClose/shouldFailPing flags with custom Error objects.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-47",
        "language": "typescript",
        "filename": "api-database-47.ts",
        "content": "export interface MockDatabaseAdapterOptions<TClient = MockDatabaseClient> {\n    readonly client?: TClient | undefined;\n    readonly closeError?: Error | undefined;\n    readonly connectDelayMs?: number | undefined;\n    readonly connectError?: Error | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly pingDelayMs?: number | undefined;\n    readonly pingError?: Error | undefined;\n    readonly shouldFailClose?: boolean | undefined;\n    readonly shouldFailConnect?: boolean | undefined;\n    readonly shouldFailPing?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`TClient | undefined`",
            "Optional custom mock client object returned when connect() resolves."
          ],
          [
            "`closeError`",
            "Optional",
            "`Error | undefined`",
            "Custom Error thrown on close() when simulating teardown failure."
          ],
          [
            "`connectDelayMs`",
            "Optional",
            "`number | undefined`",
            "Simulated async connection latency in milliseconds."
          ],
          [
            "`connectError`",
            "Optional",
            "`Error | undefined`",
            "Custom Error thrown on connect() when testing startup rollback."
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`",
            "Custom DatabaseKind label reported by the mock adapter."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Mock adapter name (default \"mock\")."
          ],
          [
            "`pingDelayMs`",
            "Optional",
            "`number | undefined`",
            "Simulated health probe latency in milliseconds."
          ],
          [
            "`pingError`",
            "Optional",
            "`Error | undefined`",
            "Custom Error thrown on ping() to test degraded readiness states."
          ],
          [
            "`shouldFailClose`",
            "Optional",
            "`boolean | undefined`",
            "When true, makes close() reject automatically."
          ],
          [
            "`shouldFailConnect`",
            "Optional",
            "`boolean | undefined`",
            "When true, makes connect() reject automatically."
          ],
          [
            "`shouldFailPing`",
            "Optional",
            "`boolean | undefined`",
            "When true, makes ping() report down/reject automatically."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createMockDatabaseAdapter`](#createmockdatabaseadapter) · [`MockDatabaseAdapter`](#mockdatabaseadapter)"
    },
    {
      "title": "`MockDatabaseClient`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MockDatabaseClient } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Default in-memory mock SQL client shape produced by createMockDatabaseAdapter.",
        "**Behavior & Lifecycle:** Exposes isMock: true, name, frozen queries history getter, and query(sql) returning Promise<{ rows, rowCount }>.",
        "**Errors & Edge Cases:** Never rejects on default mock client."
      ],
      "code": {
        "id": "api-database-code-48",
        "language": "typescript",
        "filename": "api-database-48.ts",
        "content": "export interface MockDatabaseClient {\n    readonly isMock: true;\n    readonly name: string;\n    readonly queries: readonly string[];\n    query(sql: string): Promise<{\n        readonly rows: readonly unknown[];\n        readonly rowCount: number;\n    }>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`isMock`",
            "Required",
            "`true`",
            "Literal true discriminant identifying MockDatabaseClient test doubles."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Logical connection name bound to this mock client."
          ],
          [
            "`queries`",
            "Required",
            "`readonly string[]`",
            "Ordered log of SQL/command strings executed against query()."
          ],
          [
            "`query`",
            "Required",
            "`(sql: string) => Promise<{ readonly rows: readonly unknown[]; readonly rowCount: number; }>`",
            "Records sql and returns an empty rows/rowCount result for deterministic tests."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createMockDatabaseAdapter`](#createmockdatabaseadapter) · [`MockDatabaseAdapter`](#mockdatabaseadapter)"
    },
    {
      "title": "`normalizeConnectionName`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { normalizeConnectionName } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Validates and normalizes a database connection identifier.",
        "**Behavior & Lifecycle:** Trims leading/trailing whitespace before testing length and allowed character set (1-64 alphanumeric, hyphen, or underscore characters).",
        "**Returns:** Trimmed connection name matching /^[a-zA-Z0-9_-]{1,64}$/.",
        "**Errors & Edge Cases:** Throws TypeError if typeof name !== 'string'; throws DatabaseError with code 'INVALID_CONNECTION_NAME' if trimmed string is empty or fails regex."
      ],
      "code": {
        "id": "api-database-code-49",
        "language": "typescript",
        "filename": "api-database-49.ts",
        "content": "export declare function normalizeConnectionName(name?: string): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name string (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken) · [`DatabaseError`](#databaseerror)"
    },
    {
      "title": "`redactDatabaseError`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { redactDatabaseError } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Normalizes an unknown thrown value into a single redacted error message string.",
        "**Behavior & Lifecycle:** Extracts error.message for Error instances or objects with a string message property and runs redactDatabaseSecrets; converts numbers/booleans via String(); returns 'Unknown database error' for null, undefined, symbols, or objects without string message.",
        "**Returns:** Redacted error string, or 'Unknown database error' for null/undefined/unrecognized values.",
        "**Errors & Edge Cases:** Does not throw for standard inputs; does not guard against throwing getters on custom error objects."
      ],
      "code": {
        "id": "api-database-code-50",
        "language": "typescript",
        "filename": "api-database-50.ts",
        "content": "export declare function redactDatabaseError(error: unknown): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`error`",
            "Required",
            "`unknown`",
            "Unknown error value (Error, string, number, boolean, { message: string }, null/undefined, or other)."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-51",
        "language": "typescript",
        "filename": "api-database-51.ts",
        "content": "import { redactDatabaseError } from \"@rovixjs-internal/database\";\n\nconst safeMessage = redactDatabaseError(new Error(\"connect postgres://user:pass@db:5432/app failed\"));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`redactDatabaseSecrets`](#redactdatabasesecrets) · [`redactDatabaseUrl`](#redactdatabaseurl) · [`DatabaseError`](#databaseerror)"
    },
    {
      "title": "`redactDatabaseSecrets`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { redactDatabaseSecrets } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Scrubs inline URI passwords, sensitive query parameters, and key=value credential pairs from text.",
        "**Behavior & Lifecycle:** Applies 3 regexes in sequence: URI credentials (scheme://user:pass@host -> scheme://user:***@host), query params (?|& followed by password|pwd|secret|token|apiKey|api_key|auth|credential=), and key=value pairs (with '=' separator, not ':').",
        "**Returns:** Sanitized string with credentials replaced by '***', or '' if input is non-string or empty.",
        "**Errors & Edge Cases:** Never throws; returns '' for non-string inputs."
      ],
      "code": {
        "id": "api-database-code-52",
        "language": "typescript",
        "filename": "api-database-52.ts",
        "content": "export declare function redactDatabaseSecrets(text: string): string;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`text`",
            "Required",
            "`string`",
            "Input string potentially containing database connection strings or secrets."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-53",
        "language": "typescript",
        "filename": "api-database-53.ts",
        "content": "import { redactDatabaseSecrets } from \"@rovixjs-internal/database\";\n\nconsole.log(redactDatabaseSecrets(\"postgresql://alice:s3cr3t@db.local:5432/app\"));",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`redactDatabaseUrl`](#redactdatabaseurl) · [`redactDatabaseError`](#redactdatabaseerror) · [`DatabaseError`](#databaseerror)"
    },
    {
      "title": "`redactDatabaseUrl`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { redactDatabaseUrl } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Optional-safe wrapper around redactDatabaseSecrets for database connection URLs.",
        "**Behavior & Lifecycle:** Preserves undefined while delegating string values directly to redactDatabaseSecrets.",
        "**Returns:** undefined when url is undefined; otherwise the redacted URL string.",
        "**Errors & Edge Cases:** Never throws."
      ],
      "code": {
        "id": "api-database-code-54",
        "language": "typescript",
        "filename": "api-database-54.ts",
        "content": "export declare function redactDatabaseUrl(url: string | undefined): string | undefined;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`url`",
            "Required",
            "`string | undefined`",
            "Connection URL string or undefined."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-55",
        "language": "typescript",
        "filename": "api-database-55.ts",
        "content": "import { redactDatabaseUrl } from \"@rovixjs-internal/database\";\n\nconst safe = redactDatabaseUrl(\"postgresql://admin:s3cret@localhost:5432/app\");",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`redactDatabaseSecrets`](#redactdatabasesecrets) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)"
    },
    {
      "title": "`registerDatabaseConnection`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { registerDatabaseConnection } from \"@rovixjs-internal/database\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Imperatively connects a DatabaseAdapter and registers its close() hook with a Core resource cleanup callback.",
        "**Behavior & Lifecycle:** Calls adapter.connect({ ...options.options, name: connectionName }) and registers { name: 'db:<connectionName>', dispose: (signal) => connection.close(signal) } with options.registerResource. When optional startup fails, returns createUnavailableConnection without calling registerResource.",
        "**Returns:** Promise resolving to DatabaseConnection<TClient> (or an unavailable placeholder connection when optional is true).",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; throws DatabaseInitializationError with redacted cause if connect() fails and optional is false."
      ],
      "code": {
        "id": "api-database-code-56",
        "language": "typescript",
        "filename": "api-database-56.ts",
        "content": "export declare function registerDatabaseConnection<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: RegisterDatabaseConnectionOptions<TClient, TOptions>): Promise<DatabaseConnection<TClient>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`RegisterDatabaseConnectionOptions<TClient, TOptions>`",
            "RegisterDatabaseConnectionOptions providing adapter, options, registerResource callback, optional name, and optional flag."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`RegisterDatabaseConnectionOptions`](#registerdatabaseconnectionoptions) · [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseInitializationError`](#databaseinitializationerror)"
    },
    {
      "title": "`RegisterDatabaseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { RegisterDatabaseConnectionOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration interface for imperative registerDatabaseConnection().",
        "**Behavior & Lifecycle:** Accepts adapter, options, registerResource callback, optional name, and optional degraded-startup flag.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-57",
        "language": "typescript",
        "filename": "api-database-57.ts",
        "content": "export interface RegisterDatabaseConnectionOptions<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {\n    readonly adapter: DatabaseAdapter<TClient, TOptions>;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options: TOptions;\n    readonly registerResource: (resource: {\n        readonly dispose: (signal: AbortSignal) => Promise<void> | void;\n        readonly name: string;\n    }) => void;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapter`",
            "Required",
            "`DatabaseAdapter<TClient, TOptions>`",
            "DatabaseAdapter used to open the managed connection."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Optional connection name override."
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`",
            "Allows degraded placeholder connection on startup error when true."
          ],
          [
            "`options`",
            "Required",
            "`TOptions`",
            "Connection options passed to adapter.connect()."
          ],
          [
            "`registerResource`",
            "Required",
            "`(resource: { readonly dispose: (signal: AbortSignal) => Promise<void> | void; readonly name: string; }) => void`",
            "Lifecycle hook callback accepting the connection's close disposer."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`registerDatabaseConnection`](#registerdatabaseconnection) · [`DatabaseAdapter`](#databaseadapter)"
    },
    {
      "title": "`TransactionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { TransactionOptions } from \"@rovixjs-internal/database\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options contract for executing a database transaction.",
        "**Behavior & Lifecycle:** Accepts optional isolationLevel, maxWaitMs, readOnly, and timeoutMs.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-58",
        "language": "typescript",
        "filename": "api-database-58.ts",
        "content": "export interface TransactionOptions {\n    readonly isolationLevel?: IsolationLevel | undefined;\n    readonly maxWaitMs?: number | undefined;\n    readonly readOnly?: boolean | undefined;\n    readonly timeoutMs?: number | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`isolationLevel`",
            "Optional",
            "`IsolationLevel | undefined`",
            "Requested SQL isolation level (read uncommitted | read committed | repeatable read | serializable)."
          ],
          [
            "`maxWaitMs`",
            "Optional",
            "`number | undefined`",
            "Maximum wait time in milliseconds to acquire a transaction connection."
          ],
          [
            "`readOnly`",
            "Optional",
            "`boolean | undefined`",
            "Requests a read-only transaction when supported by the underlying engine."
          ],
          [
            "`timeoutMs`",
            "Optional",
            "`number | undefined`",
            "Maximum transaction execution duration in milliseconds."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`IsolationLevel`](#isolationlevel) · [`DatabaseTransactional`](#databasetransactional) · [`DatabaseTransactionContext`](#databasetransactioncontext)"
    },
    {
      "title": "`@rovixjs-internal/db-drizzle`",
      "text": "Drizzle ORM lifecycle adapter, connection pools, and transaction integration. Total AST-verified exports: **15** (**15** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`createDrizzleAdapter`](#createdrizzleadapter)",
            "`function`",
            "Public",
            "Creates a frozen DatabaseAdapter that manages Drizzle instance resolution, driver pool closing, and SQL health pings."
          ],
          [
            "[`createDrizzleFeature`](#createdrizzlefeature)",
            "`function`",
            "Public",
            "Builds a Core FeatureDefinition that wires a Drizzle adapter into DI with optional degraded-client fallback."
          ],
          [
            "[`createUnavailableDrizzleClient`](#createunavailabledrizzleclient)",
            "`function`",
            "Internal / Plumbing",
            "Creates a Proxy placeholder representing an unavailable Drizzle client when an optional connection fails startup."
          ],
          [
            "[`defineDrizzleFeature`](#definedrizzlefeature)",
            "`const`",
            "Public",
            "Reference alias for createDrizzleFeature matching Core's define* feature naming convention."
          ],
          [
            "[`DrizzleAdapterOptions`](#drizzleadapteroptions)",
            "`interface`",
            "Public",
            "Configuration interface for createDrizzleAdapter()."
          ],
          [
            "[`DrizzleConnectionOptions`](#drizzleconnectionoptions)",
            "`interface`",
            "Public",
            "Connection options passed when connecting a Drizzle adapter or initializing a Drizzle feature."
          ],
          [
            "[`DrizzleDatabaseFactory`](#drizzledatabasefactory)",
            "`type`",
            "Public",
            "Sync or async factory function creating a Drizzle database instance or descriptor from DrizzleConnectionOptions."
          ],
          [
            "[`DrizzleDatabaseLike`](#drizzledatabaselike)",
            "`interface`",
            "Public",
            "Structural interface representing a native Drizzle ORM database instance without importing drizzle-orm types."
          ],
          [
            "[`DrizzleFeatureOptions`](#drizzlefeatureoptions)",
            "`interface`",
            "Public",
            "Configuration options for createDrizzleFeature() and defineDrizzleFeature()."
          ],
          [
            "[`DrizzleInstanceDescriptor`](#drizzleinstancedescriptor)",
            "`interface`",
            "Public",
            "Descriptor object pairing a Drizzle database instance with its underlying driver client and close callback."
          ],
          [
            "[`DrizzleSource`](#drizzlesource)",
            "`type`",
            "Public",
            "Union of accepted Drizzle sources: raw instance, DrizzleInstanceDescriptor, or DrizzleDatabaseFactory."
          ],
          [
            "[`getDrizzleClient`](#getdrizzleclient)",
            "`function`",
            "Public",
            "Resolves a Drizzle database client from a Core DI Container and verifies it is not an unavailable fallback proxy."
          ],
          [
            "[`getDrizzleConnectionToken`](#getdrizzleconnectiontoken)",
            "`function`",
            "Public",
            "Returns the shared memoized DI Token for a named Drizzle DatabaseConnection."
          ],
          [
            "[`getDrizzleToken`](#getdrizzletoken)",
            "`function`",
            "Public",
            "Returns the shared memoized DI Token for a named Drizzle database client."
          ],
          [
            "[`isDrizzleClientAvailable`](#isdrizzleclientavailable)",
            "`function`",
            "Public",
            "Type/availability guard checking whether a resolved Drizzle client is usable rather than nullish or an unavailable proxy."
          ]
        ]
      }
    },
    {
      "title": "`createDrizzleAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDrizzleAdapter } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a frozen DatabaseAdapter that manages Drizzle instance resolution, driver pool closing, and SQL health pings.",
        "**Behavior & Lifecycle:** Resolves factory/descriptor/instance sources. On close, prefers explicit close hook, else inspects client/$client/_.client/session.client/db for end(), close(), or destroy(), racing with signal and falling back to destroy() if signal aborts. On ping, uses custom ping if it returns an object with 'status', else dynamically tries import('drizzle-orm') for sql.raw('SELECT 1') / sql`SELECT 1` (silently falling back to 'SELECT 1' if drizzle-orm is absent), then tries db.execute(), db.run(sqlQuery), or raw driver query()/execute()/unsafe()/callable-template/exec()/prepare().",
        "**Returns:** Frozen DatabaseAdapter<TDatabase, DrizzleConnectionOptions>.",
        "**Errors & Edge Cases:** Throws DatabaseConnectionError if signal is already aborted or if source factory throws/rejects; ping/close errors are normalized by createDatabaseConnection (unhealthy / DatabaseDisposalError)."
      ],
      "code": {
        "id": "api-database-code-59",
        "language": "typescript",
        "filename": "api-database-59.ts",
        "content": "export declare function createDrizzleAdapter<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(adapterOptions: DrizzleAdapterOptions<TDatabase>): DatabaseAdapter<TDatabase, DrizzleConnectionOptions>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Required",
            "`DrizzleAdapterOptions<TDatabase>`",
            "DrizzleAdapterOptions specifying db source and optional client, close, ping, kind ('sql'), and name ('drizzle')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-60",
        "language": "typescript",
        "filename": "api-database-60.ts",
        "content": "import { createDrizzleAdapter } from \"@rovixjs-internal/db-drizzle\";\n\nconst adapter = createDrizzleAdapter({\n  name: \"default\",\n  db: () => ({ execute: async () => ({ rows: [] }), close: async () => undefined }),\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`DrizzleAdapterOptions`](#drizzleadapteroptions) · [`createDrizzleFeature`](#createdrizzlefeature) · [`createDatabaseConnection`](#createdatabaseconnection)"
    },
    {
      "title": "`createDrizzleFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createDrizzleFeature } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a Core FeatureDefinition that wires a Drizzle adapter into DI with optional degraded-client fallback.",
        "**Behavior & Lifecycle:** Registers singleton connectionProvider (with dispose calling conn.close(signal)) and singleton clientProvider. When optional is true and connect() fails, connectionProvider returns createUnavailableConnection and clientProvider returns createUnavailableDrizzleClient(connectionName, connectionError).",
        "**Returns:** FeatureDefinition named 'database:<connectionName>' exporting clientToken and connectionToken.",
        "**Errors & Edge Cases:** Throws synchronously on invalid connection name; throws DatabaseInitializationError with redacted cause when connect() fails and optional is false."
      ],
      "code": {
        "id": "api-database-code-61",
        "language": "typescript",
        "filename": "api-database-61.ts",
        "content": "export declare function createDrizzleFeature<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(options: DrizzleFeatureOptions<TDatabase>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`DrizzleFeatureOptions<TDatabase>`",
            "DrizzleFeatureOptions configuring db source, optional name, optional flag, global (default true), options, and custom tokens."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-62",
        "language": "typescript",
        "filename": "api-database-62.ts",
        "content": "import { createDrizzleFeature, getDrizzleClient } from \"@rovixjs-internal/db-drizzle\";\nimport { createApplication } from \"@rovixjs-internal/core\";\n\nconst fakeDb = { async execute() { return []; } };\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [createDrizzleFeature({ db: fakeDb, name: \"primary\", close: async () => {} })],\n});\nawait app.initialize();\nconst db = getDrizzleClient(app.container!, \"primary\");\nvoid db;\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "**Related APIs:** [`defineDrizzleFeature`](#definedrizzlefeature) · [`createDrizzleAdapter`](#createdrizzleadapter) · [`createUnavailableDrizzleClient`](#createunavailabledrizzleclient)"
    },
    {
      "title": "`createUnavailableDrizzleClient`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createUnavailableDrizzleClient } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Creates a Proxy placeholder representing an unavailable Drizzle client when an optional connection fails startup.",
        "**Behavior & Lifecycle:** Returns undefined for Promise traps ('then', 'catch', 'finally') and unknown symbols, true for the unavailable symbol, string label on toString(), and { name, unavailable: true } on toJSON().",
        "**Returns:** Callable Proxy tagged with Symbol.for('rovix.drizzle.unavailable') = true.",
        "**Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on function invocation (apply) or any other property access."
      ],
      "code": {
        "id": "api-database-code-63",
        "language": "typescript",
        "filename": "api-database-63.ts",
        "content": "export declare function createUnavailableDrizzleClient(name: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`",
            "Connection name included in error messages and JSON metadata."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional initialization error redacted into thrown DatabaseConnectionError messages."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`isDrizzleClientAvailable`](#isdrizzleclientavailable) · [`getDrizzleClient`](#getdrizzleclient) · [`createDrizzleFeature`](#createdrizzlefeature)"
    },
    {
      "title": "`defineDrizzleFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defineDrizzleFeature } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reference alias for createDrizzleFeature matching Core's define* feature naming convention.",
        "**Behavior & Lifecycle:** Identical runtime reference to createDrizzleFeature.",
        "**Returns:** FeatureDefinition for the Drizzle connection.",
        "**Errors & Edge Cases:** Identical to createDrizzleFeature."
      ],
      "code": {
        "id": "api-database-code-64",
        "language": "typescript",
        "filename": "api-database-64.ts",
        "content": "export declare const defineDrizzleFeature: typeof createDrizzleFeature;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`createDrizzleFeature`](#createdrizzlefeature) · [`DrizzleFeatureOptions`](#drizzlefeatureoptions)"
    },
    {
      "title": "`DrizzleAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DrizzleAdapterOptions } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration interface for createDrizzleAdapter().",
        "**Behavior & Lifecycle:** Accepts db (DrizzleSource), optional raw driver client, close hook, custom ping hook, kind (defaults 'sql'), and name (defaults 'drizzle').",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-65",
        "language": "typescript",
        "filename": "api-database-65.ts",
        "content": "export interface DrizzleAdapterOptions<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {\n    readonly client?: unknown;\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly db: DrizzleSource<TDatabase>;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly ping?: ((db: TDatabase, signal?: AbortSignal) => unknown) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`unknown`",
            "Optional underlying SQL driver pool (used for auto-cleanup if descriptor omits close)."
          ],
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`",
            "Explicit pool teardown callback invoked at application shutdown."
          ],
          [
            "`db`",
            "Required",
            "`DrizzleSource<TDatabase>`",
            "Drizzle database instance, DrizzleInstanceDescriptor Descriptor, or lazy factory function."
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`",
            "Custom DatabaseKind override (default \"drizzle\")."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Logical connection name (default \"default\")."
          ],
          [
            "`ping`",
            "Optional",
            "`((db: TDatabase, signal?: AbortSignal) => unknown) | undefined`",
            "Custom readiness probe executed against the resolved Drizzle instance."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createDrizzleAdapter`](#createdrizzleadapter) · [`DrizzleSource`](#drizzlesource) · [`DrizzleFeatureOptions`](#drizzlefeatureoptions)"
    },
    {
      "title": "`DrizzleConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DrizzleConnectionOptions } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Connection options passed when connecting a Drizzle adapter or initializing a Drizzle feature.",
        "**Behavior & Lifecycle:** Extends DatabaseConnectionOptions with datasourceUrl, driver options map, and schema.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-66",
        "language": "typescript",
        "filename": "api-database-66.ts",
        "content": "export interface DrizzleConnectionOptions extends DatabaseConnectionOptions {\n    readonly datasourceUrl?: string | undefined;\n    readonly options?: Readonly<Record<string, unknown>> | undefined;\n    readonly schema?: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`datasourceUrl`",
            "Optional",
            "`string | undefined`",
            "Optional connection URL string passed through connection options cleanly."
          ],
          [
            "`options`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`",
            "Arbitrary adapter/pool configuration metadata."
          ],
          [
            "`schema`",
            "Optional",
            "`unknown`",
            "Optional Drizzle schema module object used when constructing Drizzle instances."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DrizzleAdapterOptions`](#drizzleadapteroptions) · [`DrizzleDatabaseFactory`](#drizzledatabasefactory) · [`DrizzleFeatureOptions`](#drizzlefeatureoptions)"
    },
    {
      "title": "`DrizzleDatabaseFactory`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DrizzleDatabaseFactory } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Sync or async factory function creating a Drizzle database instance or descriptor from DrizzleConnectionOptions.",
        "**Behavior & Lifecycle:** Allows lazily constructing driver pools and attaching explicit close handlers alongside the Drizzle instance.",
        "**Returns:** TDatabase or DrizzleInstanceDescriptor<TDatabase> (or a Promise resolving to either).",
        "**Errors & Edge Cases:** Any thrown/rejected error is caught by createDrizzleAdapter and wrapped in DatabaseConnectionError."
      ],
      "code": {
        "id": "api-database-code-67",
        "language": "typescript",
        "filename": "api-database-67.ts",
        "content": "export type DrizzleDatabaseFactory<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = (options?: DrizzleConnectionOptions) => Promise<TDatabase | DrizzleInstanceDescriptor<TDatabase>> | TDatabase | DrizzleInstanceDescriptor<TDatabase>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DrizzleInstanceDescriptor`](#drizzleinstancedescriptor) · [`DrizzleSource`](#drizzlesource) · [`createDrizzleAdapter`](#createdrizzleadapter)"
    },
    {
      "title": "`DrizzleDatabaseLike`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DrizzleDatabaseLike } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structural interface representing a native Drizzle ORM database instance without importing drizzle-orm types.",
        "**Behavior & Lifecycle:** Optionally exposes $client, execute(query), and transaction(...args).",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-68",
        "language": "typescript",
        "filename": "api-database-68.ts",
        "content": "export interface DrizzleDatabaseLike {\n    readonly $client?: unknown;\n    execute?(query: unknown): Promise<unknown>;\n    transaction?(...args: readonly unknown[]): Promise<unknown>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`$client`",
            "Optional",
            "`unknown`",
            "Optional reference to underlying database driver pool exposed by Drizzle."
          ],
          [
            "`execute`",
            "Optional",
            "`(query: unknown) => Promise<unknown>`",
            "Optional raw SQL execution method used for default readiness probes."
          ],
          [
            "`transaction`",
            "Optional",
            "`(...args: readonly unknown[]) => Promise<unknown>`",
            "Optional Drizzle transaction helper method."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DrizzleSource`](#drizzlesource) · [`createDrizzleAdapter`](#createdrizzleadapter) · [`getDrizzleClient`](#getdrizzleclient)"
    },
    {
      "title": "`DrizzleFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DrizzleFeatureOptions } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options for createDrizzleFeature() and defineDrizzleFeature().",
        "**Behavior & Lifecycle:** Combines DrizzleAdapterOptions fields with feature DI settings (global default true, optional, options, token, connectionToken).",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-69",
        "language": "typescript",
        "filename": "api-database-69.ts",
        "content": "export interface DrizzleFeatureOptions<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {\n    readonly client?: unknown;\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly connectionToken?: Token<DatabaseConnection<TDatabase>> | undefined;\n    readonly db: DrizzleSource<TDatabase>;\n    readonly global?: boolean | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options?: DrizzleConnectionOptions | undefined;\n    readonly ping?: ((db: TDatabase, signal?: AbortSignal) => unknown) | undefined;\n    readonly token?: Token<TDatabase> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`unknown`",
            "Optional underlying pool/driver reference for cleanup."
          ],
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`",
            "Teardown callback executed when shutting down the Drizzle pool."
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TDatabase>> | undefined`",
            "Optional explicit DI token binding the full DatabaseConnection."
          ],
          [
            "`db`",
            "Required",
            "`DrizzleSource<TDatabase>`",
            "Drizzle client instance, factory, or { db, client?, close? } descriptor."
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`",
            "Exposes Drizzle tokens globally to all features when true (default true)."
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`",
            "Optional DatabaseKind override."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Logical connection name (default \"default\")."
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`",
            "Allows startup with a degraded proxy when Drizzle connection fails."
          ],
          [
            "`options`",
            "Optional",
            "`DrizzleConnectionOptions | undefined`",
            "Optional DrizzleConnectionOptions forwarded during initialization."
          ],
          [
            "`ping`",
            "Optional",
            "`((db: TDatabase, signal?: AbortSignal) => unknown) | undefined`",
            "Optional readiness probe callback."
          ],
          [
            "`token`",
            "Optional",
            "`Token<TDatabase> | undefined`",
            "Optional explicit DI token overriding getDrizzleToken(name)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createDrizzleFeature`](#createdrizzlefeature) · [`defineDrizzleFeature`](#definedrizzlefeature) · [`DrizzleAdapterOptions`](#drizzleadapteroptions)"
    },
    {
      "title": "`DrizzleInstanceDescriptor`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DrizzleInstanceDescriptor } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Descriptor object pairing a Drizzle database instance with its underlying driver client and close callback.",
        "**Behavior & Lifecycle:** Exposes db plus optional client and close(signal?) overrides used by createDrizzleAdapter teardown and ping fallback.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-70",
        "language": "typescript",
        "filename": "api-database-70.ts",
        "content": "export interface DrizzleInstanceDescriptor<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {\n    readonly client?: unknown;\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly db: TDatabase;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Optional",
            "`unknown`",
            "Optional underlying driver pool handle associated with db."
          ],
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`",
            "Cleanup function closing the underlying connection pool cleanly."
          ],
          [
            "`db`",
            "Required",
            "`TDatabase`",
            "Constructed Drizzle ORM database instance."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`DrizzleDatabaseFactory`](#drizzledatabasefactory) · [`DrizzleSource`](#drizzlesource) · [`createDrizzleAdapter`](#createdrizzleadapter)"
    },
    {
      "title": "`DrizzleSource`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { DrizzleSource } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of accepted Drizzle sources: raw instance, DrizzleInstanceDescriptor, or DrizzleDatabaseFactory.",
        "**Behavior & Lifecycle:** Resolved uniformly by createDrizzleAdapter during connect().",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-71",
        "language": "typescript",
        "filename": "api-database-71.ts",
        "content": "export type DrizzleSource<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = TDatabase | DrizzleInstanceDescriptor<TDatabase> | DrizzleDatabaseFactory<TDatabase>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`DrizzleDatabaseLike`](#drizzledatabaselike) · [`DrizzleInstanceDescriptor`](#drizzleinstancedescriptor) · [`DrizzleDatabaseFactory`](#drizzledatabasefactory)"
    },
    {
      "title": "`getDrizzleClient`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getDrizzleClient } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolves a Drizzle database client from a Core DI Container and verifies it is not an unavailable fallback proxy.",
        "**Behavior & Lifecycle:** Looks up getDrizzleToken<TDatabase>(name) via container.get(token) and checks isDrizzleClientAvailable(client).",
        "**Returns:** Resolved live TDatabase instance.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; propagates container.get() missing-provider errors; throws DatabaseConnectionError if client is null/undefined or an unavailable proxy."
      ],
      "code": {
        "id": "api-database-code-72",
        "language": "typescript",
        "filename": "api-database-72.ts",
        "content": "export declare function getDrizzleClient<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(container: Container, name?: string): TDatabase;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`",
            "Core DI Container to resolve the client token from."
          ],
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-73",
        "language": "typescript",
        "filename": "api-database-73.ts",
        "content": "import { getDrizzleClient, type DrizzleDatabaseLike } from \"@rovixjs-internal/db-drizzle\";\nimport type { Container } from \"@rovixjs-internal/core\";\n\nfunction resolveDb(container: Container) {\n  return getDrizzleClient<DrizzleDatabaseLike>(container, \"default\");\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`isDrizzleClientAvailable`](#isdrizzleclientavailable) · [`getDrizzleToken`](#getdrizzletoken) · [`createUnavailableDrizzleClient`](#createunavailabledrizzleclient)"
    },
    {
      "title": "`getDrizzleConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getDrizzleConnectionToken } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns the shared memoized DI Token for a named Drizzle DatabaseConnection.",
        "**Behavior & Lifecycle:** Delegates directly to getDatabaseConnectionToken<TDatabase>(name).",
        "**Returns:** Token<DatabaseConnection<TDatabase>> from @rovixjs-internal/database cache.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-74",
        "language": "typescript",
        "filename": "api-database-74.ts",
        "content": "export declare function getDrizzleConnectionToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<DatabaseConnection<TDatabase>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getDrizzleToken`](#getdrizzletoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken)"
    },
    {
      "title": "`getDrizzleToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getDrizzleToken } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns the shared memoized DI Token for a named Drizzle database client.",
        "**Behavior & Lifecycle:** Delegates directly to getDatabaseToken<TDatabase>(name).",
        "**Returns:** Token<TDatabase> from @rovixjs-internal/database cache.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-75",
        "language": "typescript",
        "filename": "api-database-75.ts",
        "content": "export declare function getDrizzleToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<TDatabase>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-76",
        "language": "typescript",
        "filename": "api-database-76.ts",
        "content": "import { getDrizzleToken, type DrizzleDatabaseLike } from \"@rovixjs-internal/db-drizzle\";\n\nconst DRIZZLE_DB = getDrizzleToken<DrizzleDatabaseLike>(\"default\");",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`getDrizzleConnectionToken`](#getdrizzleconnectiontoken) · [`getDatabaseToken`](#getdatabasetoken) · [`getDrizzleClient`](#getdrizzleclient)"
    },
    {
      "title": "`isDrizzleClientAvailable`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isDrizzleClientAvailable } from \"@rovixjs-internal/db-drizzle\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Type/availability guard checking whether a resolved Drizzle client is usable rather than nullish or an unavailable proxy.",
        "**Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailableDrizzleClient do not throw.",
        "**Returns:** false if client is null, undefined, or tagged with Symbol.for('rovix.drizzle.unavailable') === true; otherwise true.",
        "**Errors & Edge Cases:** Never throws for plain objects or createUnavailableDrizzleClient proxies."
      ],
      "code": {
        "id": "api-database-code-77",
        "language": "typescript",
        "filename": "api-database-77.ts",
        "content": "export declare function isDrizzleClientAvailable(client: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`unknown`",
            "Resolved Drizzle client value to inspect."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-78",
        "language": "typescript",
        "filename": "api-database-78.ts",
        "content": "import { isDrizzleClientAvailable } from \"@rovixjs-internal/db-drizzle\";\n\nconst ready = isDrizzleClientAvailable({ execute: async () => [] });",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`createUnavailableDrizzleClient`](#createunavailabledrizzleclient) · [`getDrizzleClient`](#getdrizzleclient)"
    },
    {
      "title": "`@rovixjs-internal/db-prisma`",
      "text": "Prisma client lifecycle adapter, interactive transactions, and feature bindings. Total AST-verified exports: **15** (**15** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`createPrismaAdapter`](#createprismaadapter)",
            "`function`",
            "Public",
            "Creates a frozen DatabaseAdapter managing Prisma client instantiation, $connect(), health pings, and $disconnect()."
          ],
          [
            "[`createPrismaFeature`](#createprismafeature)",
            "`function`",
            "Public",
            "Builds a Core FeatureDefinition wiring Prisma connection and client providers into DI with optional fallback."
          ],
          [
            "[`createUnavailablePrismaClient`](#createunavailableprismaclient)",
            "`function`",
            "Internal / Plumbing",
            "Creates a Proxy placeholder representing an unavailable Prisma client when an optional connection fails startup."
          ],
          [
            "[`definePrismaFeature`](#defineprismafeature)",
            "`const`",
            "Public",
            "Reference alias for createPrismaFeature matching Core's define* naming convention."
          ],
          [
            "[`getPrismaClient`](#getprismaclient)",
            "`function`",
            "Public",
            "Resolves a Prisma client from a Core DI Container and ensures it is not an unavailable fallback proxy."
          ],
          [
            "[`getPrismaConnectionToken`](#getprismaconnectiontoken)",
            "`function`",
            "Public",
            "Returns the shared memoized DI Token for a named Prisma DatabaseConnection."
          ],
          [
            "[`getPrismaToken`](#getprismatoken)",
            "`function`",
            "Public",
            "Returns the shared memoized DI Token for a named Prisma client."
          ],
          [
            "[`isPrismaClientAvailable`](#isprismaclientavailable)",
            "`function`",
            "Public",
            "Checks whether a resolved Prisma client is usable rather than nullish or an unavailable proxy."
          ],
          [
            "[`PrismaAdapterOptions`](#prismaadapteroptions)",
            "`interface`",
            "Public",
            "Configuration options for createPrismaAdapter()."
          ],
          [
            "[`PrismaClientConstructor`](#prismaclientconstructor)",
            "`type`",
            "Public",
            "Constructor signature compatible with PrismaClient classes."
          ],
          [
            "[`PrismaClientFactory`](#prismaclientfactory)",
            "`type`",
            "Public",
            "Sync or async factory function signature returning a PrismaClientLike instance."
          ],
          [
            "[`PrismaClientLike`](#prismaclientlike)",
            "`interface`",
            "Public",
            "Structural interface matching @prisma/client without requiring it as a hard runtime dependency."
          ],
          [
            "[`PrismaClientSource`](#prismaclientsource)",
            "`type`",
            "Public",
            "Union of accepted Prisma client inputs: instance, constructor class, or factory function."
          ],
          [
            "[`PrismaConnectionOptions`](#prismaconnectionoptions)",
            "`interface`",
            "Public",
            "Connection configuration options passed to Prisma client constructors/factories and adapter.connect()."
          ],
          [
            "[`PrismaFeatureOptions`](#prismafeatureoptions)",
            "`interface`",
            "Public",
            "Configuration options for createPrismaFeature() and definePrismaFeature()."
          ]
        ]
      }
    },
    {
      "title": "`createPrismaAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createPrismaAdapter } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a frozen DatabaseAdapter managing Prisma client instantiation, $connect(), health pings, and $disconnect().",
        "**Behavior & Lifecycle:** Does not import @prisma/client; constructs/calls source using merged { datasourceUrl, log, ...options } (url takes precedence over datasourceUrl; falls back to new Constructor if factory call throws), then awaits client.$connect() raced with signal. close() calls client.$disconnect() raced with signal. ping() runs custom ping (if returning object with 'status'), else for kind==='mongodb' tries $runCommandRaw({ ping: 1 }), else tries $queryRawUnsafe('SELECT 1'), $runCommandRaw({ ping: 1 }), or $connect().",
        "**Returns:** Frozen DatabaseAdapter<TClient, PrismaConnectionOptions>.",
        "**Errors & Edge Cases:** Throws DatabaseConnectionError on aborted connect signal, client resolution failure, or $connect() failure (all messages redacted via redactDatabaseError); ping/close failures are normalized by createDatabaseConnection."
      ],
      "code": {
        "id": "api-database-code-79",
        "language": "typescript",
        "filename": "api-database-79.ts",
        "content": "export declare function createPrismaAdapter<TClient extends PrismaClientLike = PrismaClientLike>(adapterOptions: PrismaAdapterOptions<TClient>): DatabaseAdapter<TClient, PrismaConnectionOptions>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Required",
            "`PrismaAdapterOptions<TClient>`",
            "PrismaAdapterOptions providing client source and optional kind ('sql'), name ('prisma'), and ping callback."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-80",
        "language": "typescript",
        "filename": "api-database-80.ts",
        "content": "import { createPrismaAdapter } from \"@rovixjs-internal/db-prisma\";\n\nconst adapter = createPrismaAdapter({\n  name: \"default\",\n  client: () => ({ $connect: async () => {}, $disconnect: async () => {} }),\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`PrismaAdapterOptions`](#prismaadapteroptions) · [`createPrismaFeature`](#createprismafeature) · [`createDatabaseConnection`](#createdatabaseconnection)"
    },
    {
      "title": "`createPrismaFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createPrismaFeature } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a Core FeatureDefinition wiring Prisma connection and client providers into DI with optional fallback.",
        "**Behavior & Lifecycle:** Registers singleton connectionProvider (dispose calls conn.close(signal)) and clientProvider. On optional connect failure, stores createUnavailableConnection and resolves clientToken to createUnavailablePrismaClient(connectionName, connectionError).",
        "**Returns:** FeatureDefinition named 'database:<connectionName>' exporting clientToken and connectionToken.",
        "**Errors & Edge Cases:** Throws synchronously on invalid connection name; throws DatabaseInitializationError with redacted cause on non-optional startup failure."
      ],
      "code": {
        "id": "api-database-code-81",
        "language": "typescript",
        "filename": "api-database-81.ts",
        "content": "export declare function createPrismaFeature<TClient extends PrismaClientLike = PrismaClientLike>(options: PrismaFeatureOptions<TClient>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`PrismaFeatureOptions<TClient>`",
            "PrismaFeatureOptions specifying client source, optional name, optional flag, global (default true), options, and custom tokens."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-82",
        "language": "typescript",
        "filename": "api-database-82.ts",
        "content": "import { createPrismaFeature, getPrismaClient } from \"@rovixjs-internal/db-prisma\";\nimport { createApplication } from \"@rovixjs-internal/core\";\n\nconst mockPrisma = { async $connect() {}, async $disconnect() {}, async $queryRawUnsafe() { return [1]; } };\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [createPrismaFeature({ client: mockPrisma, name: \"primary\" })],\n});\nawait app.initialize();\nconst client = getPrismaClient(app.container!, \"primary\");\nvoid client;\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "**Related APIs:** [`definePrismaFeature`](#defineprismafeature) · [`createPrismaAdapter`](#createprismaadapter) · [`createUnavailablePrismaClient`](#createunavailableprismaclient)"
    },
    {
      "title": "`createUnavailablePrismaClient`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createUnavailablePrismaClient } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Creates a Proxy placeholder representing an unavailable Prisma client when an optional connection fails startup.",
        "**Behavior & Lifecycle:** Returns undefined for Promise traps ('then', 'catch', 'finally') and unknown symbols, true for the unavailable symbol, string label on toString(), and { name, unavailable: true } on toJSON(). Unlike Drizzle/Mongoose proxies, the target is a plain object rather than a function.",
        "**Returns:** Plain-object Proxy tagged with Symbol.for('rovix.prisma.unavailable') = true.",
        "**Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on accessing any other property (e.g. model delegates, $queryRawUnsafe)."
      ],
      "code": {
        "id": "api-database-code-83",
        "language": "typescript",
        "filename": "api-database-83.ts",
        "content": "export declare function createUnavailablePrismaClient(name: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`",
            "Connection name included in error messages and JSON metadata."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional initialization error redacted into thrown DatabaseConnectionError messages."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`isPrismaClientAvailable`](#isprismaclientavailable) · [`getPrismaClient`](#getprismaclient) · [`createPrismaFeature`](#createprismafeature)"
    },
    {
      "title": "`definePrismaFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { definePrismaFeature } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reference alias for createPrismaFeature matching Core's define* naming convention.",
        "**Behavior & Lifecycle:** Identical runtime reference to createPrismaFeature.",
        "**Returns:** FeatureDefinition for the Prisma connection.",
        "**Errors & Edge Cases:** Identical to createPrismaFeature."
      ],
      "code": {
        "id": "api-database-code-84",
        "language": "typescript",
        "filename": "api-database-84.ts",
        "content": "export declare const definePrismaFeature: typeof createPrismaFeature;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`createPrismaFeature`](#createprismafeature) · [`PrismaFeatureOptions`](#prismafeatureoptions)"
    },
    {
      "title": "`getPrismaClient`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getPrismaClient } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolves a Prisma client from a Core DI Container and ensures it is not an unavailable fallback proxy.",
        "**Behavior & Lifecycle:** Resolves getPrismaToken<TClient>(name) via container.get(token) and guards with isPrismaClientAvailable(client).",
        "**Returns:** Resolved live TClient instance.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; propagates missing-provider error from container.get(); throws DatabaseConnectionError if client is nullish or unavailable."
      ],
      "code": {
        "id": "api-database-code-85",
        "language": "typescript",
        "filename": "api-database-85.ts",
        "content": "export declare function getPrismaClient<TClient extends PrismaClientLike = PrismaClientLike>(container: Container, name?: string): TClient;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`",
            "Core DI Container to resolve the client token from."
          ],
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-86",
        "language": "typescript",
        "filename": "api-database-86.ts",
        "content": "import { getPrismaClient, type PrismaClientLike } from \"@rovixjs-internal/db-prisma\";\nimport type { Container } from \"@rovixjs-internal/core\";\n\nfunction resolvePrisma(container: Container) {\n  return getPrismaClient<PrismaClientLike>(container, \"default\");\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`isPrismaClientAvailable`](#isprismaclientavailable) · [`getPrismaToken`](#getprismatoken) · [`createUnavailablePrismaClient`](#createunavailableprismaclient)"
    },
    {
      "title": "`getPrismaConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getPrismaConnectionToken } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns the shared memoized DI Token for a named Prisma DatabaseConnection.",
        "**Behavior & Lifecycle:** Delegates directly to getDatabaseConnectionToken<TClient>(name).",
        "**Returns:** Token<DatabaseConnection<TClient>> from @rovixjs-internal/database cache.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-87",
        "language": "typescript",
        "filename": "api-database-87.ts",
        "content": "export declare function getPrismaConnectionToken<TClient = PrismaClientLike>(name?: string): Token<DatabaseConnection<TClient>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getPrismaToken`](#getprismatoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken)"
    },
    {
      "title": "`getPrismaToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getPrismaToken } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns the shared memoized DI Token for a named Prisma client.",
        "**Behavior & Lifecycle:** Delegates directly to getDatabaseToken<TClient>(name).",
        "**Returns:** Token<TClient> from @rovixjs-internal/database cache.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-88",
        "language": "typescript",
        "filename": "api-database-88.ts",
        "content": "export declare function getPrismaToken<TClient = PrismaClientLike>(name?: string): Token<TClient>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-89",
        "language": "typescript",
        "filename": "api-database-89.ts",
        "content": "import { getPrismaToken, type PrismaClientLike } from \"@rovixjs-internal/db-prisma\";\n\nconst prismaToken = getPrismaToken<PrismaClientLike>(\"default\");",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`getPrismaConnectionToken`](#getprismaconnectiontoken) · [`getDatabaseToken`](#getdatabasetoken) · [`getPrismaClient`](#getprismaclient)"
    },
    {
      "title": "`isPrismaClientAvailable`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isPrismaClientAvailable } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether a resolved Prisma client is usable rather than nullish or an unavailable proxy.",
        "**Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailablePrismaClient do not throw.",
        "**Returns:** false if client is null, undefined, or tagged with Symbol.for('rovix.prisma.unavailable') === true; otherwise true.",
        "**Errors & Edge Cases:** Never throws for standard objects or createUnavailablePrismaClient proxies."
      ],
      "code": {
        "id": "api-database-code-90",
        "language": "typescript",
        "filename": "api-database-90.ts",
        "content": "export declare function isPrismaClientAvailable(client: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`unknown`",
            "Resolved Prisma client value to inspect."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-91",
        "language": "typescript",
        "filename": "api-database-91.ts",
        "content": "import { isPrismaClientAvailable } from \"@rovixjs-internal/db-prisma\";\n\nconst ok = isPrismaClientAvailable({ $connect: async () => {}, $disconnect: async () => {} });",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`createUnavailablePrismaClient`](#createunavailableprismaclient) · [`getPrismaClient`](#getprismaclient)"
    },
    {
      "title": "`PrismaAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PrismaAdapterOptions } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options for createPrismaAdapter().",
        "**Behavior & Lifecycle:** Accepts client (PrismaClientSource), optional kind (defaults 'sql'), optional name (defaults 'prisma'), and optional ping callback.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-92",
        "language": "typescript",
        "filename": "api-database-92.ts",
        "content": "export interface PrismaAdapterOptions<TClient extends PrismaClientLike = PrismaClientLike> {\n    readonly client: PrismaClientSource<TClient>;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly ping?: ((client: TClient, signal?: AbortSignal) => unknown) | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`PrismaClientSource<TClient>`",
            "PrismaClient instance or factory callback (optionally receiving PrismaConnectionOptions)."
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`",
            "Custom DatabaseKind override (default \"prisma\")."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Logical connection name (default \"default\")."
          ],
          [
            "`ping`",
            "Optional",
            "`((client: TClient, signal?: AbortSignal) => unknown) | undefined`",
            "Custom readiness probe function replacing default $queryRawUnsafe SELECT 1 / $runCommandRaw."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createPrismaAdapter`](#createprismaadapter) · [`PrismaClientSource`](#prismaclientsource) · [`PrismaFeatureOptions`](#prismafeatureoptions)"
    },
    {
      "title": "`PrismaClientConstructor`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PrismaClientConstructor } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Constructor signature compatible with PrismaClient classes.",
        "**Behavior & Lifecycle:** Detected by createPrismaAdapter when prototype.$connect is a function or when calling without 'new' throws.",
        "**Returns:** A TClient instance matching PrismaClientLike.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-93",
        "language": "typescript",
        "filename": "api-database-93.ts",
        "content": "export type PrismaClientConstructor<TClient extends PrismaClientLike = PrismaClientLike> = new (options?: Record<string, unknown>) => TClient;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`PrismaClientSource`](#prismaclientsource) · [`PrismaClientFactory`](#prismaclientfactory) · [`createPrismaAdapter`](#createprismaadapter)"
    },
    {
      "title": "`PrismaClientFactory`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PrismaClientFactory } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Sync or async factory function signature returning a PrismaClientLike instance.",
        "**Behavior & Lifecycle:** Invoked by createPrismaAdapter during connect() when source is a non-constructor function.",
        "**Returns:** TClient or Promise<TClient>.",
        "**Errors & Edge Cases:** Thrown/rejected errors are wrapped in DatabaseConnectionError."
      ],
      "code": {
        "id": "api-database-code-94",
        "language": "typescript",
        "filename": "api-database-94.ts",
        "content": "export type PrismaClientFactory<TClient extends PrismaClientLike = PrismaClientLike> = (options?: Record<string, unknown>) => Promise<TClient> | TClient;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`PrismaClientSource`](#prismaclientsource) · [`PrismaClientConstructor`](#prismaclientconstructor) · [`createPrismaAdapter`](#createprismaadapter)"
    },
    {
      "title": "`PrismaClientLike`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PrismaClientLike } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structural interface matching @prisma/client without requiring it as a hard runtime dependency.",
        "**Behavior & Lifecycle:** Requires $connect() and $disconnect(), with optional $executeRawUnsafe, $queryRawUnsafe, $runCommandRaw, and $transaction.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-95",
        "language": "typescript",
        "filename": "api-database-95.ts",
        "content": "export interface PrismaClientLike {\n    $connect(): Promise<void>;\n    $disconnect(): Promise<void>;\n    $executeRawUnsafe?(query: string, ...values: readonly unknown[]): Promise<number>;\n    $queryRawUnsafe?(query: string, ...values: readonly unknown[]): Promise<unknown>;\n    $runCommandRaw?(command: Record<string, unknown>): Promise<unknown>;\n    $transaction?(...args: readonly unknown[]): Promise<unknown>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`$connect`",
            "Required",
            "`() => Promise<void>`",
            "Connects the Prisma client engine cleanly on startup."
          ],
          [
            "`$disconnect`",
            "Required",
            "`() => Promise<void>`",
            "Disconnects the Prisma client engine cleanly on shutdown."
          ],
          [
            "`$executeRawUnsafe`",
            "Optional",
            "`(query: string, ...values: readonly unknown[]) => Promise<number>`",
            "Optional raw SQL mutation helper supported by relational Prisma clients."
          ],
          [
            "`$queryRawUnsafe`",
            "Optional",
            "`(query: string, ...values: readonly unknown[]) => Promise<unknown>`",
            "Optional raw SQL query method used by default health check probes."
          ],
          [
            "`$runCommandRaw`",
            "Optional",
            "`(command: Record<string, unknown>) => Promise<unknown>`",
            "Optional MongoDB raw command helper supported on Prisma MongoDB clients."
          ],
          [
            "`$transaction`",
            "Optional",
            "`(...args: readonly unknown[]) => Promise<unknown>`",
            "Optional interactive or batch transaction helper exposed by PrismaClient."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`PrismaClientSource`](#prismaclientsource) · [`createPrismaAdapter`](#createprismaadapter) · [`getPrismaClient`](#getprismaclient)"
    },
    {
      "title": "`PrismaClientSource`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PrismaClientSource } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of accepted Prisma client inputs: instance, constructor class, or factory function.",
        "**Behavior & Lifecycle:** Resolved uniformly by createPrismaAdapter without importing @prisma/client internally.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-96",
        "language": "typescript",
        "filename": "api-database-96.ts",
        "content": "export type PrismaClientSource<TClient extends PrismaClientLike = PrismaClientLike> = TClient | PrismaClientConstructor<TClient> | PrismaClientFactory<TClient>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`PrismaClientLike`](#prismaclientlike) · [`PrismaClientConstructor`](#prismaclientconstructor) · [`PrismaClientFactory`](#prismaclientfactory)"
    },
    {
      "title": "`PrismaConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PrismaConnectionOptions } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Connection configuration options passed to Prisma client constructors/factories and adapter.connect().",
        "**Behavior & Lifecycle:** Extends DatabaseConnectionOptions with datasourceUrl, log levels ('error' | 'info' | 'query' | 'warn'), and extra client options; url overrides datasourceUrl if both are provided.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-97",
        "language": "typescript",
        "filename": "api-database-97.ts",
        "content": "export interface PrismaConnectionOptions extends DatabaseConnectionOptions {\n    readonly datasourceUrl?: string | undefined;\n    readonly log?: readonly (\"error\" | \"info\" | \"query\" | \"warn\")[] | undefined;\n    readonly options?: Readonly<Record<string, unknown>> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`datasourceUrl`",
            "Optional",
            "`string | undefined`",
            "Optional datasource connection URL passed into client factory callbacks."
          ],
          [
            "`log`",
            "Optional",
            "`readonly (\"error\" | \"info\" | \"query\" | \"warn\")[] | undefined`",
            "Optional Prisma query/info/warn/error logging configuration array."
          ],
          [
            "`options`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`",
            "Extra driver/client configuration options object."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`PrismaAdapterOptions`](#prismaadapteroptions) · [`PrismaFeatureOptions`](#prismafeatureoptions) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)"
    },
    {
      "title": "`PrismaFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { PrismaFeatureOptions } from \"@rovixjs-internal/db-prisma\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options for createPrismaFeature() and definePrismaFeature().",
        "**Behavior & Lifecycle:** Combines PrismaAdapterOptions with feature DI settings (global default true, optional, options, token, connectionToken).",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-98",
        "language": "typescript",
        "filename": "api-database-98.ts",
        "content": "export interface PrismaFeatureOptions<TClient extends PrismaClientLike = PrismaClientLike> {\n    readonly client: PrismaClientSource<TClient>;\n    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;\n    readonly global?: boolean | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly name?: string | undefined;\n    readonly optional?: boolean | undefined;\n    readonly options?: PrismaConnectionOptions | undefined;\n    readonly ping?: ((client: TClient, signal?: AbortSignal) => unknown) | undefined;\n    readonly token?: Token<TClient> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`PrismaClientSource<TClient>`",
            "PrismaClient instance or async/sync factory function."
          ],
          [
            "`connectionToken`",
            "Optional",
            "`Token<DatabaseConnection<TClient>> | undefined`",
            "Optional explicit DI token binding the DatabaseConnection wrapper."
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`",
            "Exposes Prisma tokens across all features when true (default true)."
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`",
            "Optional DatabaseKind override."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Logical connection name (default \"default\")."
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`",
            "Allows degraded fallback when database startup fails."
          ],
          [
            "`options`",
            "Optional",
            "`PrismaConnectionOptions | undefined`",
            "Optional PrismaConnectionOptions passed into client factory."
          ],
          [
            "`ping`",
            "Optional",
            "`((client: TClient, signal?: AbortSignal) => unknown) | undefined`",
            "Optional custom health probe callback."
          ],
          [
            "`token`",
            "Optional",
            "`Token<TClient> | undefined`",
            "Optional explicit DI token overriding getPrismaToken(name)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createPrismaFeature`](#createprismafeature) · [`definePrismaFeature`](#defineprismafeature) · [`PrismaAdapterOptions`](#prismaadapteroptions)"
    },
    {
      "title": "`@rovixjs-internal/db-mongoose`",
      "text": "Mongoose ODM connection registry, model features, and health diagnostics. Total AST-verified exports: **25** (**25** canonical, **0** re-exports).",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Stability",
          "Summary"
        ],
        "rows": [
          [
            "[`createMongooseAdapter`](#createmongooseadapter)",
            "`function`",
            "Public",
            "Creates a frozen DatabaseAdapter managing isolated Mongoose connections, model registration with rollback, ping checks, and closing."
          ],
          [
            "[`createMongooseFeature`](#createmongoosefeature)",
            "`function`",
            "Public",
            "Builds a Core FeatureDefinition wiring Mongoose connection, client, and per-model singleton providers into DI."
          ],
          [
            "[`createUnavailableMongooseClient`](#createunavailablemongooseclient)",
            "`function`",
            "Internal / Plumbing",
            "Creates a Proxy placeholder representing an unavailable Mongoose connection when an optional connection fails startup."
          ],
          [
            "[`createUnavailableMongooseModel`](#createunavailablemongoosemodel)",
            "`function`",
            "Internal / Plumbing",
            "Creates a Proxy placeholder representing an unavailable Mongoose model when its optional parent connection fails startup."
          ],
          [
            "[`defineMongooseFeature`](#definemongoosefeature)",
            "`const`",
            "Public",
            "Reference alias for createMongooseFeature matching Core's define* feature naming convention."
          ],
          [
            "[`getMongooseClient`](#getmongooseclient)",
            "`function`",
            "Public",
            "Resolves a Mongoose connection client from a Core DI Container and verifies it is available."
          ],
          [
            "[`getMongooseConnectionToken`](#getmongooseconnectiontoken)",
            "`function`",
            "Public",
            "Returns the shared memoized DI Token for a named Mongoose DatabaseConnection wrapper."
          ],
          [
            "[`getMongooseModel`](#getmongoosemodel)",
            "`function`",
            "Public",
            "Resolves a registered Mongoose model from a Core DI Container and verifies it is not an unavailable proxy."
          ],
          [
            "[`getMongooseModelToken`](#getmongoosemodeltoken)",
            "`function`",
            "Public",
            "Returns a memoized DI Token uniquely keyed by normalized connection name and trimmed model name."
          ],
          [
            "[`getMongooseToken`](#getmongoosetoken)",
            "`function`",
            "Public",
            "Returns the shared memoized DI Token for a named MongooseConnectionLike client."
          ],
          [
            "[`isMongooseClientAvailable`](#ismongooseclientavailable)",
            "`function`",
            "Public",
            "Checks whether a resolved Mongoose connection client is usable rather than nullish or an unavailable proxy."
          ],
          [
            "[`isMongooseModelAvailable`](#ismongoosemodelavailable)",
            "`function`",
            "Public",
            "Checks whether a resolved Mongoose model is usable rather than nullish or an unavailable proxy."
          ],
          [
            "[`MongooseAdapterOptions`](#mongooseadapteroptions)",
            "`interface`",
            "Public",
            "Configuration options for createMongooseAdapter()."
          ],
          [
            "[`MongooseClientSessionLike`](#mongooseclientsessionlike)",
            "`interface`",
            "Public",
            "Structural interface matching a Mongoose ClientSession for transaction operations."
          ],
          [
            "[`MongooseConnectionFactory`](#mongooseconnectionfactory)",
            "`type`",
            "Public",
            "Sync or async factory function creating a MongooseConnectionLike or MongooseInstanceDescriptor."
          ],
          [
            "[`MongooseConnectionLike`](#mongooseconnectionlike)",
            "`interface`",
            "Public",
            "Structural interface representing an isolated Mongoose Connection instance without importing mongoose types."
          ],
          [
            "[`MongooseConnectionOptions`](#mongooseconnectionoptions)",
            "`interface`",
            "Public",
            "Connection configuration interface extending DatabaseConnectionOptions with MongoDB/Mongoose driver settings."
          ],
          [
            "[`MongooseFeatureOptions`](#mongoosefeatureoptions)",
            "`interface`",
            "Public",
            "Configuration options for createMongooseFeature() and defineMongooseFeature()."
          ],
          [
            "[`MongooseInstanceDescriptor`](#mongooseinstancedescriptor)",
            "`interface`",
            "Public",
            "Descriptor object pairing a Mongoose connection with an optional close hook and manageConnection ownership flag."
          ],
          [
            "[`MongooseModelDefinition`](#mongoosemodeldefinition)",
            "`interface`",
            "Public",
            "Model registration metadata pairing a model name and schema with optional collection name and custom DI token."
          ],
          [
            "[`MongooseModelLike`](#mongoosemodellike)",
            "`interface`",
            "Public",
            "Structural interface matching a compiled Mongoose Model."
          ],
          [
            "[`MongooseSchemaLike`](#mongooseschemalike)",
            "`type`",
            "Public",
            "Structural alias (unknown) representing a Mongoose Schema passed in MongooseModelDefinition."
          ],
          [
            "[`MongooseSource`](#mongoosesource)",
            "`type`",
            "Public",
            "Union of accepted Mongoose connection sources: URI string, connection instance, descriptor, or factory."
          ],
          [
            "[`registerMongooseModel`](#registermongoosemodel)",
            "`function`",
            "Public",
            "Idempotently retrieves or registers a single Mongoose model on an isolated connection."
          ],
          [
            "[`registerMongooseModels`](#registermongoosemodels)",
            "`function`",
            "Public",
            "Batch-registers an array of MongooseModelDefinition entries onto a Mongoose connection."
          ]
        ]
      }
    },
    {
      "title": "`createMongooseAdapter`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createMongooseAdapter } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Creates a frozen DatabaseAdapter managing isolated Mongoose connections, model registration with rollback, ping checks, and closing.",
        "**Behavior & Lifecycle:** Resolves source from adapterOptions.connection ?? adapterOptions.uri ?? options.uri ?? options.url. Dynamically imports 'mongoose' and calls createConnection() (not global connect()) only for string URI sources, awaiting asPromise() if available (and if an existing connection has readyState === 2). Defaults manageConnection to true for factories/URIs and false for existing connections/descriptors. Registers adapterOptions.models on connect, rolling back with connection.close() if managed and registration fails. Close uses custom close, no-op if unmanaged, or conn.close() with emergency conn.destroy() on signal abort. Ping checks custom ping, readyState === 1 ('NotConnected' otherwise), db.command({ ping: 1 }), or db.admin().ping().",
        "**Returns:** Frozen DatabaseAdapter<TConnection, MongooseConnectionOptions>.",
        "**Errors & Edge Cases:** Throws DatabaseConnectionError if signal already aborted (note: without connectionName), if source is missing, if dynamic 'mongoose' import/createConnection fails, or if connection fails; throws DatabaseInitializationError if model registration fails; ping() catches errors itself into status 'unhealthy' with redacted message."
      ],
      "code": {
        "id": "api-database-code-99",
        "language": "typescript",
        "filename": "api-database-99.ts",
        "content": "export declare function createMongooseAdapter<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(adapterOptions: MongooseAdapterOptions<TConnection>): DatabaseAdapter<TConnection, MongooseConnectionOptions>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`adapterOptions`",
            "Required",
            "`MongooseAdapterOptions<TConnection>`",
            "MongooseAdapterOptions configuring connection/uri, models, manageConnection, ping, kind ('mongodb'), and name ('mongoose')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-100",
        "language": "typescript",
        "filename": "api-database-100.ts",
        "content": "import { createMongooseAdapter } from \"@rovixjs-internal/db-mongoose\";\n\nconst adapter = createMongooseAdapter({\n  name: \"default\",\n  uri: \"mongodb://127.0.0.1:27017/app\",\n});",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`MongooseAdapterOptions`](#mongooseadapteroptions) · [`createMongooseFeature`](#createmongoosefeature) · [`registerMongooseModels`](#registermongoosemodels)"
    },
    {
      "title": "`createMongooseFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createMongooseFeature } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Builds a Core FeatureDefinition wiring Mongoose connection, client, and per-model singleton providers into DI.",
        "**Behavior & Lifecycle:** Creates connectionProvider (with dispose), clientProvider (returning createUnavailableMongooseClient when conn.state === 'failed'), and one singleton provider per options.models entry (using def.token ?? getMongooseModelToken(def.name, connectionName)), returning createUnavailableMongooseModel when !isMongooseClientAvailable(client) or calling registerMongooseModel otherwise.",
        "**Returns:** FeatureDefinition named 'database:mongoose:<connectionName>' exporting clientToken, connectionToken, and all model tokens.",
        "**Errors & Edge Cases:** Throws synchronously on invalid connection name; throws DatabaseInitializationError with redacted cause if connect() fails when optional is false."
      ],
      "code": {
        "id": "api-database-code-101",
        "language": "typescript",
        "filename": "api-database-101.ts",
        "content": "export declare function createMongooseFeature<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(options: MongooseFeatureOptions<TConnection>): FeatureDefinition;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`options`",
            "Required",
            "`MongooseFeatureOptions<TConnection>`",
            "MongooseFeatureOptions configuring connection/uri, models, optional name, optional flag, global (default true), and custom tokens."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-102",
        "language": "typescript",
        "filename": "api-database-102.ts",
        "content": "import { createMongooseFeature, getMongooseClient, type MongooseConnectionLike } from \"@rovixjs-internal/db-mongoose\";\nimport { createApplication } from \"@rovixjs-internal/core\";\n\nconst mockConnection: MongooseConnectionLike = {\n  models: {},\n  readyState: 1,\n  async close() {},\n  db: { admin: () => ({ ping: async () => ({ ok: 1 }) }) },\n  model: (name: string) => ({ modelName: name }),\n};\nconst app = createApplication({\n  configuration: { input: {}, validate: (v) => v },\n  features: [createMongooseFeature({ connection: mockConnection, name: \"primary\" })],\n});\nawait app.initialize();\nconst client = getMongooseClient(app.container!, \"primary\");\nvoid client;\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "verificationNotes": "Executable Markdown code example compiled and run against RovixJS runtime"
      }
    },
    {
      "text": "**Related APIs:** [`defineMongooseFeature`](#definemongoosefeature) · [`createMongooseAdapter`](#createmongooseadapter) · [`getMongooseModel`](#getmongoosemodel)"
    },
    {
      "title": "`createUnavailableMongooseClient`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createUnavailableMongooseClient } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Creates a Proxy placeholder representing an unavailable Mongoose connection when an optional connection fails startup.",
        "**Behavior & Lifecycle:** Returns undefined for Promise traps ('then', 'catch', 'finally') and unknown symbols, true for unavailable symbol, label on toString(), and { name, unavailable: true } on toJSON().",
        "**Returns:** Callable Proxy tagged with Symbol.for('rovix.mongoose.unavailable') = true.",
        "**Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on apply or any other property access."
      ],
      "code": {
        "id": "api-database-code-103",
        "language": "typescript",
        "filename": "api-database-103.ts",
        "content": "export declare function createUnavailableMongooseClient(name: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Required",
            "`string`",
            "Connection name included in errors and JSON output."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional initialization error redacted into thrown DatabaseConnectionError messages."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`isMongooseClientAvailable`](#ismongooseclientavailable) · [`getMongooseClient`](#getmongooseclient) · [`createUnavailableMongooseModel`](#createunavailablemongoosemodel)"
    },
    {
      "title": "`createUnavailableMongooseModel`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { createUnavailableMongooseModel } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented",
        "**Purpose:** Creates a Proxy placeholder representing an unavailable Mongoose model when its optional parent connection fails startup.",
        "**Behavior & Lifecycle:** Exposes modelName, toString() -> 'UnavailableMongooseModel(<conn>.<model>)', toJSON() -> { connectionName, modelName, unavailable: true }, true for the unavailable symbol, and undefined for then/catch/finally and other symbols.",
        "**Returns:** Callable Proxy tagged with Symbol.for('rovix.mongoose.unavailable') = true.",
        "**Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on apply or any other property access (such as find() or create())."
      ],
      "code": {
        "id": "api-database-code-104",
        "language": "typescript",
        "filename": "api-database-104.ts",
        "content": "export declare function createUnavailableMongooseModel(modelName: string, connectionName: string, cause?: unknown): unknown;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`modelName`",
            "Required",
            "`string`",
            "Registered Mongoose model name."
          ],
          [
            "`connectionName`",
            "Required",
            "`string`",
            "Parent connection name."
          ],
          [
            "`cause`",
            "Optional",
            "`unknown`",
            "Optional initialization error redacted into thrown DatabaseConnectionError messages."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`isMongooseModelAvailable`](#ismongoosemodelavailable) · [`getMongooseModel`](#getmongoosemodel) · [`createUnavailableMongooseClient`](#createunavailablemongooseclient)"
    },
    {
      "title": "`defineMongooseFeature`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { defineMongooseFeature } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `const` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Reference alias for createMongooseFeature matching Core's define* feature naming convention.",
        "**Behavior & Lifecycle:** Identical runtime reference to createMongooseFeature.",
        "**Returns:** FeatureDefinition for the Mongoose connection and models.",
        "**Errors & Edge Cases:** Identical to createMongooseFeature."
      ],
      "code": {
        "id": "api-database-code-105",
        "language": "typescript",
        "filename": "api-database-105.ts",
        "content": "export declare const defineMongooseFeature: typeof createMongooseFeature;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`createMongooseFeature`](#createmongoosefeature) · [`MongooseFeatureOptions`](#mongoosefeatureoptions)"
    },
    {
      "title": "`getMongooseClient`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getMongooseClient } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolves a Mongoose connection client from a Core DI Container and verifies it is available.",
        "**Behavior & Lifecycle:** Fetches getMongooseToken<TConnection>(name) via container.get() and checks isMongooseClientAvailable(client).",
        "**Returns:** Resolved live TConnection instance.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; propagates missing-provider error from container; throws DatabaseConnectionError if client is nullish or unavailable."
      ],
      "code": {
        "id": "api-database-code-106",
        "language": "typescript",
        "filename": "api-database-106.ts",
        "content": "export declare function getMongooseClient<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(container: Container, name?: string): TConnection;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`",
            "Core DI Container to resolve the connection client from."
          ],
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`isMongooseClientAvailable`](#ismongooseclientavailable) · [`getMongooseToken`](#getmongoosetoken) · [`getMongooseModel`](#getmongoosemodel)"
    },
    {
      "title": "`getMongooseConnectionToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getMongooseConnectionToken } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns the shared memoized DI Token for a named Mongoose DatabaseConnection wrapper.",
        "**Behavior & Lifecycle:** Delegates directly to getDatabaseConnectionToken<TConnection>(name).",
        "**Returns:** Token<DatabaseConnection<TConnection>> from @rovixjs-internal/database cache.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-107",
        "language": "typescript",
        "filename": "api-database-107.ts",
        "content": "export declare function getMongooseConnectionToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<DatabaseConnection<TConnection>>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getMongooseToken`](#getmongoosetoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken)"
    },
    {
      "title": "`getMongooseModel`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getMongooseModel } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Resolves a registered Mongoose model from a Core DI Container and verifies it is not an unavailable proxy.",
        "**Behavior & Lifecycle:** Fetches getMongooseModelToken<TModel>(modelName, connectionName) via container.get() and checks isMongooseModelAvailable(model).",
        "**Returns:** Resolved live TModel instance.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid connectionName; propagates missing-provider error from container; throws DatabaseConnectionError if model is nullish or unavailable."
      ],
      "code": {
        "id": "api-database-code-108",
        "language": "typescript",
        "filename": "api-database-108.ts",
        "content": "export declare function getMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(container: Container, modelName: string, connectionName?: string): TModel;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`container`",
            "Required",
            "`Container`",
            "Core DI Container to resolve the model token from."
          ],
          [
            "`modelName`",
            "Required",
            "`string`",
            "Model name registered in the Mongoose feature."
          ],
          [
            "`connectionName`",
            "Optional",
            "`string`",
            "Parent connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-109",
        "language": "typescript",
        "filename": "api-database-109.ts",
        "content": "import { getMongooseModel, type MongooseModelLike } from \"@rovixjs-internal/db-mongoose\";\nimport type { Container } from \"@rovixjs-internal/core\";\n\nfunction resolveUserModel(container: Container): MongooseModelLike {\n  return getMongooseModel(container, \"User\", \"default\");\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`isMongooseModelAvailable`](#ismongoosemodelavailable) · [`getMongooseModelToken`](#getmongoosemodeltoken) · [`createUnavailableMongooseModel`](#createunavailablemongoosemodel)"
    },
    {
      "title": "`getMongooseModelToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getMongooseModelToken } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns a memoized DI Token uniquely keyed by normalized connection name and trimmed model name.",
        "**Behavior & Lifecycle:** Normalizes connectionName via normalizeConnectionName and caches tokens in module-level modelTokenCache Map (note: empty modelName is not explicitly rejected unless combined description fails, though description always starts with 'database.mongoose.model.').",
        "**Returns:** Cached Token<TModel> described as 'database.mongoose.model.<normalizedConn>.<normalizedModel>'.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError if connectionName fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-110",
        "language": "typescript",
        "filename": "api-database-110.ts",
        "content": "export declare function getMongooseModelToken<TModel extends MongooseModelLike = MongooseModelLike>(modelName: string, connectionName?: string): Token<TModel>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`modelName`",
            "Required",
            "`string`",
            "Mongoose model name (trimmed with .trim())."
          ],
          [
            "`connectionName`",
            "Optional",
            "`string`",
            "Parent connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`getMongooseModel`](#getmongoosemodel) · [`createMongooseFeature`](#createmongoosefeature) · [`MongooseModelDefinition`](#mongoosemodeldefinition)"
    },
    {
      "title": "`getMongooseToken`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { getMongooseToken } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Returns the shared memoized DI Token for a named MongooseConnectionLike client.",
        "**Behavior & Lifecycle:** Delegates directly to getDatabaseToken<TConnection>(name).",
        "**Returns:** Token<TConnection> from @rovixjs-internal/database cache.",
        "**Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName."
      ],
      "code": {
        "id": "api-database-code-111",
        "language": "typescript",
        "filename": "api-database-111.ts",
        "content": "export declare function getMongooseToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<TConnection>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`name`",
            "Optional",
            "`string`",
            "Connection name (defaults to 'default')."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-112",
        "language": "typescript",
        "filename": "api-database-112.ts",
        "content": "import { getMongooseToken } from \"@rovixjs-internal/db-mongoose\";\n\nconst MONGO_CONN = getMongooseToken(\"default\");",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`getMongooseConnectionToken`](#getmongooseconnectiontoken) · [`getDatabaseToken`](#getdatabasetoken) · [`getMongooseClient`](#getmongooseclient)"
    },
    {
      "title": "`isMongooseClientAvailable`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isMongooseClientAvailable } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether a resolved Mongoose connection client is usable rather than nullish or an unavailable proxy.",
        "**Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailableMongooseClient do not throw.",
        "**Returns:** false if client is null, undefined, or tagged with Symbol.for('rovix.mongoose.unavailable') === true; otherwise true.",
        "**Errors & Edge Cases:** Never throws for plain objects or createUnavailableMongooseClient proxies."
      ],
      "code": {
        "id": "api-database-code-113",
        "language": "typescript",
        "filename": "api-database-113.ts",
        "content": "export declare function isMongooseClientAvailable(client: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`client`",
            "Required",
            "`unknown`",
            "Resolved Mongoose connection client to inspect."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createUnavailableMongooseClient`](#createunavailablemongooseclient) · [`getMongooseClient`](#getmongooseclient)"
    },
    {
      "title": "`isMongooseModelAvailable`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { isMongooseModelAvailable } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Checks whether a resolved Mongoose model is usable rather than nullish or an unavailable proxy.",
        "**Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailableMongooseModel do not throw.",
        "**Returns:** false if model is null, undefined, or tagged with Symbol.for('rovix.mongoose.unavailable') === true; otherwise true.",
        "**Errors & Edge Cases:** Never throws for plain objects or createUnavailableMongooseModel proxies."
      ],
      "code": {
        "id": "api-database-code-114",
        "language": "typescript",
        "filename": "api-database-114.ts",
        "content": "export declare function isMongooseModelAvailable(model: unknown): boolean;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`model`",
            "Required",
            "`unknown`",
            "Resolved Mongoose model to inspect."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createUnavailableMongooseModel`](#createunavailablemongoosemodel) · [`getMongooseModel`](#getmongoosemodel)"
    },
    {
      "title": "`MongooseAdapterOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseAdapterOptions } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options for createMongooseAdapter().",
        "**Behavior & Lifecycle:** Accepts connection (MongooseSource), uri, options, models, manageConnection flag, ping hook, kind (defaults 'mongodb'), and name (defaults 'mongoose').",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-115",
        "language": "typescript",
        "filename": "api-database-115.ts",
        "content": "export interface MongooseAdapterOptions<TConnection extends MongooseConnectionLike = MongooseConnectionLike> {\n    readonly connection?: MongooseSource<TConnection> | undefined;\n    readonly kind?: DatabaseKind | undefined;\n    readonly manageConnection?: boolean | undefined;\n    readonly models?: readonly MongooseModelDefinition[] | undefined;\n    readonly name?: string | undefined;\n    readonly options?: MongooseConnectionOptions | undefined;\n    readonly ping?: ((connection: TConnection, signal?: AbortSignal) => Promise<DatabaseHealthStatus | undefined> | undefined) | undefined;\n    readonly uri?: string | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connection`",
            "Optional",
            "`MongooseSource<TConnection> | undefined`",
            "Existing Mongoose connection instance or MongooseInstanceDescriptor/factory."
          ],
          [
            "`kind`",
            "Optional",
            "`DatabaseKind | undefined`",
            "Custom DatabaseKind override (default \"mongoose\")."
          ],
          [
            "`manageConnection`",
            "Optional",
            "`boolean | undefined`",
            "Controls whether close() automatically disconnects this Mongoose connection."
          ],
          [
            "`models`",
            "Optional",
            "`readonly MongooseModelDefinition[] | undefined`",
            "Pre-registered MongooseModelDefinition entries bound onto this connection with rollback."
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`",
            "Logical connection name (default \"default\")."
          ],
          [
            "`options`",
            "Optional",
            "`MongooseConnectionOptions | undefined`",
            "Mongoose connect options passed to mongoose.createConnection()."
          ],
          [
            "`ping`",
            "Optional",
            "`((connection: TConnection, signal?: AbortSignal) => Promise<DatabaseHealthStatus | undefined> | undefined) | undefined`",
            "Optional custom readiness check replacing default db.admin().ping() check."
          ],
          [
            "`uri`",
            "Optional",
            "`string | undefined`",
            "Optional MongoDB connection URI used when creating a managed connection."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createMongooseAdapter`](#createmongooseadapter) · [`MongooseSource`](#mongoosesource) · [`MongooseFeatureOptions`](#mongoosefeatureoptions)"
    },
    {
      "title": "`MongooseClientSessionLike`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseClientSessionLike } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structural interface matching a Mongoose ClientSession for transaction operations.",
        "**Behavior & Lifecycle:** Defines optional startTransaction, commitTransaction, abortTransaction, endSession, and withTransaction.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-116",
        "language": "typescript",
        "filename": "api-database-116.ts",
        "content": "export interface MongooseClientSessionLike {\n    abortTransaction?(): Promise<unknown>;\n    commitTransaction?(): Promise<unknown>;\n    endSession?(): Promise<void> | void;\n    startTransaction?(options?: unknown): void;\n    withTransaction?<T>(fn: (session: this) => Promise<T>): Promise<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`abortTransaction`",
            "Optional",
            "`() => Promise<unknown>`",
            "Aborts the active MongoDB transaction session."
          ],
          [
            "`commitTransaction`",
            "Optional",
            "`() => Promise<unknown>`",
            "Commits changes performed inside the transaction session."
          ],
          [
            "`endSession`",
            "Optional",
            "`() => Promise<void> | void`",
            "Releases session resources cleanly after completion."
          ],
          [
            "`startTransaction`",
            "Optional",
            "`(options?: unknown) => void`",
            "Begins a multi-document transaction on this session."
          ],
          [
            "`withTransaction`",
            "Optional",
            "`<T>(fn: (session: this) => Promise<T>) => Promise<T>`",
            "Executes an async callback inside a retryable MongoDB transaction."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MongooseConnectionLike`](#mongooseconnectionlike)"
    },
    {
      "title": "`MongooseConnectionFactory`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseConnectionFactory } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Sync or async factory function creating a MongooseConnectionLike or MongooseInstanceDescriptor.",
        "**Behavior & Lifecycle:** Invoked during adapter.connect() and raced against the connection AbortSignal.",
        "**Returns:** TConnection or MongooseInstanceDescriptor<TConnection> (or Promise of either).",
        "**Errors & Edge Cases:** Thrown/rejected errors are wrapped in DatabaseConnectionError."
      ],
      "code": {
        "id": "api-database-code-117",
        "language": "typescript",
        "filename": "api-database-117.ts",
        "content": "export type MongooseConnectionFactory<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = (options?: MongooseConnectionOptions) => Promise<TConnection | MongooseInstanceDescriptor<TConnection>> | TConnection | MongooseInstanceDescriptor<TConnection>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`MongooseSource`](#mongoosesource) · [`MongooseInstanceDescriptor`](#mongooseinstancedescriptor) · [`createMongooseAdapter`](#createmongooseadapter)"
    },
    {
      "title": "`MongooseConnectionLike`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseConnectionLike } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structural interface representing an isolated Mongoose Connection instance without importing mongoose types.",
        "**Behavior & Lifecycle:** Requires close(force?), model(name, schema?, collection?), models map, and readyState; optionally exposes asPromise(), db, destroy(), on(), once(), and startSession().",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-118",
        "language": "typescript",
        "filename": "api-database-118.ts",
        "content": "export interface MongooseConnectionLike {\n    asPromise?(): Promise<this>;\n    close(force?: boolean): Promise<void>;\n    readonly db?: {\n        admin?(): {\n            ping?(): Promise<unknown>;\n        };\n        command?(cmd: Readonly<Record<string, unknown>>): Promise<unknown>;\n    } | undefined;\n    destroy?(): Promise<void> | void;\n    model(name: string, schema?: unknown, collection?: string): MongooseModelLike;\n    readonly models: Record<string, MongooseModelLike>;\n    on?(event: string, listener: (...args: unknown[]) => void): this;\n    once?(event: string, listener: (...args: unknown[]) => void): this;\n    readonly readyState: number;\n    startSession?(options?: unknown): Promise<MongooseClientSessionLike>;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`asPromise`",
            "Optional",
            "`() => Promise<this>`",
            "Optional Mongoose 6+/8+ promise resolving when initial connection finishes."
          ],
          [
            "`close`",
            "Required",
            "`(force?: boolean) => Promise<void>`",
            "Closes this isolated connection cleanly on shutdown."
          ],
          [
            "`db`",
            "Optional",
            "`{ admin?(): { ping?(): Promise<unknown>; }; command?(cmd: Readonly<Record<string, unknown>>): Promise<unknown>; } | undefined`",
            "Optional underlying MongoDB Db handle exposing admin().ping() or command()."
          ],
          [
            "`destroy`",
            "Optional",
            "`() => Promise<void> | void`",
            "Optional forceful connection teardown fallback."
          ],
          [
            "`model`",
            "Required",
            "`(name: string, schema?: unknown, collection?: string) => MongooseModelLike`",
            "Registers or retrieves a Mongoose model scoped to this connection."
          ],
          [
            "`models`",
            "Required",
            "`Record<string, MongooseModelLike>`",
            "Map of currently compiled model instances bound on this connection."
          ],
          [
            "`on`",
            "Optional",
            "`(event: string, listener: (...args: unknown[]) => void) => this`",
            "Subscribes an event listener on the connection EventEmitter."
          ],
          [
            "`once`",
            "Optional",
            "`(event: string, listener: (...args: unknown[]) => void) => this`",
            "Subscribes a one-shot event listener on the connection."
          ],
          [
            "`readyState`",
            "Required",
            "`number`",
            "Numeric Mongoose connection state (0 disconnected, 1 connected, 2 connecting, 3 disconnecting)."
          ],
          [
            "`startSession`",
            "Optional",
            "`(options?: unknown) => Promise<MongooseClientSessionLike>`",
            "Starts a MongoDB ClientSession for ACID replica-set transactions."
          ],
          [
            "`[index]`",
            "Index",
            "`[key: string]: unknown`",
            "Permits additional native Mongoose Connection properties."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MongooseModelLike`](#mongoosemodellike) · [`createMongooseAdapter`](#createmongooseadapter) · [`registerMongooseModel`](#registermongoosemodel)"
    },
    {
      "title": "`MongooseConnectionOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseConnectionOptions } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Connection configuration interface extending DatabaseConnectionOptions with MongoDB/Mongoose driver settings.",
        "**Behavior & Lifecycle:** Adds uri, dbName, user, pass, authSource, autoIndex, pool size limits, timeout fields, and an index signature for extra Mongoose options.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-119",
        "language": "typescript",
        "filename": "api-database-119.ts",
        "content": "export interface MongooseConnectionOptions extends DatabaseConnectionOptions {\n    readonly authSource?: string | undefined;\n    readonly autoIndex?: boolean | undefined;\n    readonly connectTimeoutMS?: number | undefined;\n    readonly dbName?: string | undefined;\n    readonly maxPoolSize?: number | undefined;\n    readonly minPoolSize?: number | undefined;\n    readonly pass?: string | undefined;\n    readonly serverSelectionTimeoutMS?: number | undefined;\n    readonly socketTimeoutMS?: number | undefined;\n    readonly uri?: string | undefined;\n    readonly user?: string | undefined;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`authSource`",
            "Optional",
            "`string | undefined`",
            "Authentication database name used with SCRAM credentials."
          ],
          [
            "`autoIndex`",
            "Optional",
            "`boolean | undefined`",
            "Controls automatic index builds by Mongoose on startup."
          ],
          [
            "`connectTimeoutMS`",
            "Optional",
            "`number | undefined`",
            "TCP socket connection timeout in milliseconds."
          ],
          [
            "`dbName`",
            "Optional",
            "`string | undefined`",
            "Override MongoDB database name selected on the connection."
          ],
          [
            "`maxPoolSize`",
            "Optional",
            "`number | undefined`",
            "Maximum socket pool size opened per Node worker."
          ],
          [
            "`minPoolSize`",
            "Optional",
            "`number | undefined`",
            "Minimum idle connections retained in the pool."
          ],
          [
            "`pass`",
            "Optional",
            "`string | undefined`",
            "Database authentication password (redacted from error diagnostics)."
          ],
          [
            "`serverSelectionTimeoutMS`",
            "Optional",
            "`number | undefined`",
            "Server selection timeout in milliseconds before failing."
          ],
          [
            "`socketTimeoutMS`",
            "Optional",
            "`number | undefined`",
            "Inactivity socket read/write timeout in milliseconds."
          ],
          [
            "`uri`",
            "Optional",
            "`string | undefined`",
            "MongoDB connection string (redacted automatically in diagnostics)."
          ],
          [
            "`user`",
            "Optional",
            "`string | undefined`",
            "Database authentication username."
          ],
          [
            "`[index]`",
            "Index",
            "`[key: string]: unknown`",
            "Additional driver-supported Mongoose ConnectOptions keys."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MongooseAdapterOptions`](#mongooseadapteroptions) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)"
    },
    {
      "title": "`MongooseFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseFeatureOptions } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Configuration options for createMongooseFeature() and defineMongooseFeature().",
        "**Behavior & Lifecycle:** Extends MongooseAdapterOptions with global (defaults true), optional degraded-startup flag, token, and connectionToken.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-120",
        "language": "typescript",
        "filename": "api-database-120.ts",
        "content": "export interface MongooseFeatureOptions<TConnection extends MongooseConnectionLike = MongooseConnectionLike> extends MongooseAdapterOptions<TConnection> {\n    readonly connectionToken?: Token | undefined;\n    readonly global?: boolean | undefined;\n    readonly optional?: boolean | undefined;\n    readonly token?: Token<TConnection> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connectionToken`",
            "Optional",
            "`Token | undefined`",
            "Optional explicit DI token binding the DatabaseConnection wrapper."
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`",
            "Exposes connection and model tokens globally across features when true (default true)."
          ],
          [
            "`optional`",
            "Optional",
            "`boolean | undefined`",
            "Allows degraded startup placeholder when MongoDB is unreachable."
          ],
          [
            "`token`",
            "Optional",
            "`Token<TConnection> | undefined`",
            "Optional explicit DI token overriding getMongooseToken(name)."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`createMongooseFeature`](#createmongoosefeature) · [`defineMongooseFeature`](#definemongoosefeature) · [`MongooseAdapterOptions`](#mongooseadapteroptions)"
    },
    {
      "title": "`MongooseInstanceDescriptor`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseInstanceDescriptor } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Descriptor object pairing a Mongoose connection with an optional close hook and manageConnection ownership flag.",
        "**Behavior & Lifecycle:** Lets callers control whether adapter.close() closes the underlying connection (manageConnection) or delegates to a custom close callback.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-121",
        "language": "typescript",
        "filename": "api-database-121.ts",
        "content": "export interface MongooseInstanceDescriptor<TConnection extends MongooseConnectionLike = MongooseConnectionLike> {\n    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;\n    readonly connection: TConnection;\n    readonly manageConnection?: boolean | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`close`",
            "Optional",
            "`((signal?: AbortSignal) => Promise<void> | void) | undefined`",
            "Custom cleanup callback invoked during shutdown."
          ],
          [
            "`connection`",
            "Required",
            "`TConnection`",
            "Constructed isolated Mongoose connection object."
          ],
          [
            "`manageConnection`",
            "Optional",
            "`boolean | undefined`",
            "Overrides whether RovixJS closes this connection at shutdown."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MongooseConnectionFactory`](#mongooseconnectionfactory) · [`MongooseSource`](#mongoosesource) · [`createMongooseAdapter`](#createmongooseadapter)"
    },
    {
      "title": "`MongooseModelDefinition`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseModelDefinition } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Model registration metadata pairing a model name and schema with optional collection name and custom DI token.",
        "**Behavior & Lifecycle:** Consumed by registerMongooseModel(), registerMongooseModels(), and createMongooseFeature() to register models and export model DI tokens.",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-122",
        "language": "typescript",
        "filename": "api-database-122.ts",
        "content": "export interface MongooseModelDefinition<TModel extends MongooseModelLike = MongooseModelLike> {\n    readonly collection?: string | undefined;\n    readonly name: string;\n    readonly schema: MongooseSchemaLike;\n    readonly token?: Token<TModel> | undefined;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`collection`",
            "Optional",
            "`string | undefined`",
            "Optional explicit MongoDB collection name overriding pluralized model name."
          ],
          [
            "`name`",
            "Required",
            "`string`",
            "Registered Mongoose model name."
          ],
          [
            "`schema`",
            "Required",
            "`MongooseSchemaLike`",
            "Mongoose Schema instance passed to connection.model()."
          ],
          [
            "`token`",
            "Optional",
            "`Token<TModel> | undefined`",
            "Optional custom DI token bound to the compiled model instance."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`registerMongooseModel`](#registermongoosemodel) · [`createMongooseFeature`](#createmongoosefeature) · [`getMongooseModelToken`](#getmongoosemodeltoken)"
    },
    {
      "title": "`MongooseModelLike`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseModelLike } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `interface` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structural interface matching a compiled Mongoose Model.",
        "**Behavior & Lifecycle:** Requires readonly modelName and optionally defines schema and common query/write methods (find, findOne, findById, create, updateOne, updateMany, deleteOne, deleteMany, countDocuments, aggregate).",
        "**Errors & Edge Cases:** None (compile-time interface)."
      ],
      "code": {
        "id": "api-database-code-123",
        "language": "typescript",
        "filename": "api-database-123.ts",
        "content": "export interface MongooseModelLike {\n    aggregate?(pipeline?: unknown, options?: unknown): unknown;\n    countDocuments?(filter?: unknown, options?: unknown): Promise<number>;\n    create?(docs: unknown, options?: unknown): Promise<unknown>;\n    deleteMany?(filter?: unknown, options?: unknown): Promise<unknown>;\n    deleteOne?(filter?: unknown, options?: unknown): Promise<unknown>;\n    find?(filter?: unknown, projection?: unknown, options?: unknown): unknown;\n    findById?(id: unknown, projection?: unknown, options?: unknown): unknown;\n    findOne?(filter?: unknown, projection?: unknown, options?: unknown): unknown;\n    readonly modelName: string;\n    readonly schema?: unknown;\n    updateMany?(filter?: unknown, update?: unknown, options?: unknown): Promise<unknown>;\n    updateOne?(filter?: unknown, update?: unknown, options?: unknown): Promise<unknown>;\n    readonly [key: string]: unknown;\n}",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Members:**",
      "table": {
        "headers": [
          "Member",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`aggregate`",
            "Optional",
            "`(pipeline?: unknown, options?: unknown) => unknown`",
            "Executes a MongoDB aggregation pipeline on this model's collection."
          ],
          [
            "`countDocuments`",
            "Optional",
            "`(filter?: unknown, options?: unknown) => Promise<number>`",
            "Counts matching documents in the collection."
          ],
          [
            "`create`",
            "Optional",
            "`(docs: unknown, options?: unknown) => Promise<unknown>`",
            "Inserts one or more documents and runs schema validation."
          ],
          [
            "`deleteMany`",
            "Optional",
            "`(filter?: unknown, options?: unknown) => Promise<unknown>`",
            "Deletes all documents matching filter."
          ],
          [
            "`deleteOne`",
            "Optional",
            "`(filter?: unknown, options?: unknown) => Promise<unknown>`",
            "Deletes the first document matching filter."
          ],
          [
            "`find`",
            "Optional",
            "`(filter?: unknown, projection?: unknown, options?: unknown) => unknown`",
            "Queries matching documents returning a query cursor or array."
          ],
          [
            "`findById`",
            "Optional",
            "`(id: unknown, projection?: unknown, options?: unknown) => unknown`",
            "Finds a single document by primary _id."
          ],
          [
            "`findOne`",
            "Optional",
            "`(filter?: unknown, projection?: unknown, options?: unknown) => unknown`",
            "Finds the first document matching filter."
          ],
          [
            "`modelName`",
            "Required",
            "`string`",
            "Registered Mongoose model name string."
          ],
          [
            "`schema`",
            "Optional",
            "`unknown`",
            "Associated Mongoose schema object."
          ],
          [
            "`updateMany`",
            "Optional",
            "`(filter?: unknown, update?: unknown, options?: unknown) => Promise<unknown>`",
            "Updates all documents matching filter."
          ],
          [
            "`updateOne`",
            "Optional",
            "`(filter?: unknown, update?: unknown, options?: unknown) => Promise<unknown>`",
            "Updates the first document matching filter."
          ],
          [
            "`[index]`",
            "Index",
            "`[key: string]: unknown`",
            "Additional custom static methods or properties defined on the Mongoose model."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`MongooseModelDefinition`](#mongoosemodeldefinition) · [`registerMongooseModel`](#registermongoosemodel) · [`getMongooseModel`](#getmongoosemodel)"
    },
    {
      "title": "`MongooseSchemaLike`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseSchemaLike } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Structural alias (unknown) representing a Mongoose Schema passed in MongooseModelDefinition.",
        "**Behavior & Lifecycle:** Avoids coupling @rovixjs-internal/db-mongoose types directly to the optional mongoose peer package.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-124",
        "language": "typescript",
        "filename": "api-database-124.ts",
        "content": "export type MongooseSchemaLike = unknown;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`MongooseModelDefinition`](#mongoosemodeldefinition) · [`registerMongooseModel`](#registermongoosemodel)"
    },
    {
      "title": "`MongooseSource`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import type { MongooseSource } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `type` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Union of accepted Mongoose connection sources: URI string, connection instance, descriptor, or factory.",
        "**Behavior & Lifecycle:** When a string URI is supplied, createMongooseAdapter dynamically imports 'mongoose' and calls createConnection(); other variants do not import mongoose.",
        "**Errors & Edge Cases:** None (compile-time type)."
      ],
      "code": {
        "id": "api-database-code-125",
        "language": "typescript",
        "filename": "api-database-125.ts",
        "content": "export type MongooseSource<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = string | TConnection | MongooseInstanceDescriptor<TConnection> | MongooseConnectionFactory<TConnection>;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Related APIs:** [`MongooseConnectionLike`](#mongooseconnectionlike) · [`MongooseInstanceDescriptor`](#mongooseinstancedescriptor) · [`MongooseConnectionFactory`](#mongooseconnectionfactory)"
    },
    {
      "title": "`registerMongooseModel`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { registerMongooseModel } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Idempotently retrieves or registers a single Mongoose model on an isolated connection.",
        "**Behavior & Lifecycle:** Checks `definition.name in connection.models` first to avoid OverwriteModelError, then calls connection.model(name, schema, collection).",
        "**Returns:** Existing or newly created TModel instance.",
        "**Errors & Edge Cases:** Throws DatabaseInitializationError if model is not already in connection.models and connection.model is not a function."
      ],
      "code": {
        "id": "api-database-code-126",
        "language": "typescript",
        "filename": "api-database-126.ts",
        "content": "export declare function registerMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(connection: MongooseConnectionLike, definition: MongooseModelDefinition): TModel;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connection`",
            "Required",
            "`MongooseConnectionLike`",
            "MongooseConnectionLike instance on which to register or look up the model."
          ],
          [
            "`definition`",
            "Required",
            "`MongooseModelDefinition`",
            "MongooseModelDefinition specifying name, schema, and optional collection."
          ]
        ]
      }
    },
    {
      "text": "**Example:**",
      "code": {
        "id": "api-database-code-127",
        "language": "typescript",
        "filename": "api-database-127.ts",
        "content": "import { registerMongooseModel, type MongooseConnectionLike } from \"@rovixjs-internal/db-mongoose\";\n\nfunction bindUserModel(conn: MongooseConnectionLike) {\n  return registerMongooseModel(conn, { name: \"User\", schema: { fields: [\"email\"] } });\n}",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "text": "**Related APIs:** [`registerMongooseModels`](#registermongoosemodels) · [`MongooseModelDefinition`](#mongoosemodeldefinition) · [`getMongooseModel`](#getmongoosemodel)"
    },
    {
      "title": "`registerMongooseModels`",
      "headingLevel": 3,
      "list": [
        "**Import:** `import { registerMongooseModels } from \"@rovixjs-internal/db-mongoose\";`",
        "**Kind:** `function` · **Stability:** Public · **Status:** Implemented",
        "**Purpose:** Batch-registers an array of MongooseModelDefinition entries onto a Mongoose connection.",
        "**Behavior & Lifecycle:** Returns immediately when definitions is undefined or empty; otherwise iterates and calls registerMongooseModel() for each entry.",
        "**Returns:** void",
        "**Errors & Edge Cases:** Propagates DatabaseInitializationError from registerMongooseModel() if connection.model is missing."
      ],
      "code": {
        "id": "api-database-code-128",
        "language": "typescript",
        "filename": "api-database-128.ts",
        "content": "export declare function registerMongooseModels(connection: MongooseConnectionLike, definitions?: readonly MongooseModelDefinition[]): void;",
        "executable": false,
        "verificationType": "none",
        "skipReason": "api-declaration",
        "verificationNotes": "AST-extracted .d.ts type/API declaration signature"
      }
    },
    {
      "text": "**Parameters:**",
      "table": {
        "headers": [
          "Parameter",
          "Required",
          "Type",
          "Description"
        ],
        "rows": [
          [
            "`connection`",
            "Required",
            "`MongooseConnectionLike`",
            "MongooseConnectionLike target connection."
          ],
          [
            "`definitions`",
            "Optional",
            "`readonly MongooseModelDefinition[]`",
            "Optional readonly array of MongooseModelDefinition entries."
          ]
        ]
      }
    },
    {
      "text": "**Related APIs:** [`registerMongooseModel`](#registermongoosemodel) · [`createMongooseAdapter`](#createmongooseadapter)"
    }
  ]
};

export default doc;
