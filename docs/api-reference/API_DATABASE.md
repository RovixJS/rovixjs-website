# API Reference — Database & ORM Adapters

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 102 (102 canonical, 0 re-exports) · **Documented:** 102/102
- **Companion Guide:** [Database Integration](../database/DATABASE_INTEGRATION.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/database, db-drizzle, db-prisma, and db-mongoose: connection registries, health checks, transaction contracts, and typed error normalization.

---

## Packages Covered

| Package | Canonical | Re-exports | Total AST | Status | Role |
| --- | ---: | ---: | ---: | --- | --- |
| `@rovixjs-internal/database` | 47 | 0 | 47 | Implemented | DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. |
| `@rovixjs-internal/db-drizzle` | 15 | 0 | 15 | Implemented | Drizzle ORM lifecycle adapter, connection pools, and transaction integration. |
| `@rovixjs-internal/db-prisma` | 15 | 0 | 15 | Implemented | Prisma client lifecycle adapter, interactive transactions, and feature bindings. |
| `@rovixjs-internal/db-mongoose` | 25 | 0 | 25 | Implemented | Mongoose ODM connection registry, model features, and health diagnostics. |

---

## `@rovixjs-internal/database`

DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. Total AST-verified exports: **47** (**47** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`AggregateDatabaseHealth`](#aggregatedatabasehealth) | `interface` | Public | Frozen summary shape returned by DatabaseHealthChecker.checkAll(). |
| [`clearDatabaseTokenCache`](#cleardatabasetokencache) | `function` | Internal / Plumbing | Clears the module-level client and connection DI token caches. |
| [`createDatabaseConnection`](#createdatabaseconnection) | `function` | Public | Constructs a stateful DatabaseConnection wrapper around a native client with coalesced close() and safe ping() normalization. |
| [`CreateDatabaseConnectionOptions`](#createdatabaseconnectionoptions) | `interface` | Public | Configuration interface passed to createDatabaseConnection. |
| [`createDatabaseFeature`](#createdatabasefeature) | `function` | Public | Creates a Core FeatureDefinition registering singleton connection and client providers for any DatabaseAdapter. |
| [`createDatabaseHealthCheck`](#createdatabasehealthcheck) | `function` | Public | Adapts a single DatabaseConnection into a frozen DatabaseHealthCheck object. |
| [`createDatabaseHealthChecker`](#createdatabasehealthchecker) | `function` | Public | Builds a multi-connection health aggregator supporting single-connection check() and parallel checkAll(). |
| [`createDatabaseRegistry`](#createdatabaseregistry) | `function` | Public | Factory function instantiating a new isolated DatabaseRegistry. |
| [`createDatabaseToken`](#createdatabasetoken) | `function` | Public | Creates a brand-new uncached DI Token for a database client without reading or mutating the shared token cache. |
| [`createMockDatabaseAdapter`](#createmockdatabaseadapter) | `function` | Public | Creates an in-memory DatabaseAdapter test double with call counters, recorded SQL queries, delays, and failure injection. |
| [`createUnavailableConnection`](#createunavailableconnection) | `function` | Internal / Plumbing | Creates a frozen degraded-mode DatabaseConnection placeholder when an optional connection fails startup. |
| [`CreateUnavailableConnectionOptions`](#createunavailableconnectionoptions) | `interface` | Internal / Plumbing | Configuration interface passed to createUnavailableConnection. |
| [`DatabaseAdapter`](#databaseadapter) | `interface` | Public | Defines the contract for ORM/driver adapters that establish typed DatabaseConnection instances. |
| [`DatabaseConnection`](#databaseconnection) | `interface` | Public | Represents an active or degraded database connection wrapping a native ORM/driver client with lifecycle controls. |
| [`DatabaseConnectionError`](#databaseconnectionerror) | `class` | Public | DatabaseError subclass representing connection establishment, abort, or unavailable client access failures. |
| [`DatabaseConnectionOptions`](#databaseconnectionoptions) | `interface` | Public | Base connection configuration contract shared across database adapters and feature helpers. |
| [`DatabaseDisposalError`](#databasedisposalerror) | `class` | Public | DatabaseError subclass thrown when closing a DatabaseConnection fails. |
| [`DatabaseDuplicateConnectionError`](#databaseduplicateconnectionerror) | `class` | Public | DatabaseError subclass thrown when registering two connections with the same normalized name in DatabaseRegistry. |
| [`DatabaseError`](#databaseerror) | `class` | Public | Base error class for database subsystem failures with automatic message secret redaction and structured diagnostics. |
| [`DatabaseErrorOptions`](#databaseerroroptions) | `interface` | Public | Constructor options interface for DatabaseError. |
| [`DatabaseFeatureOptions`](#databasefeatureoptions) | `interface` | Public | Configuration interface for createDatabaseFeature and defineDatabaseFeature. |
| [`DatabaseHealthCheck`](#databasehealthcheck) | `interface` | Public | Single-connection health probe interface compatible with application health aggregation. |
| [`DatabaseHealthChecker`](#databasehealthchecker) | `interface` | Public | Interface for checking individual named database connections or all connections together. |
| [`DatabaseHealthStatus`](#databasehealthstatus) | `interface` | Public | Structured immutable health report returned by connection.ping() and health checkers. |
| [`DatabaseHealthStatusType`](#databasehealthstatustype) | `type` | Public | Union type of normalized database health states. |
| [`DatabaseInitializationError`](#databaseinitializationerror) | `class` | Public | DatabaseError subclass thrown when required database initialization or model/adapter setup fails. |
| [`DatabaseKind`](#databasekind) | `type` | Public | Discriminant union identifying the database family for an adapter or connection. |
| [`DatabaseLifecycleState`](#databaselifecyclestate) | `type` | Public | Union type modeling the connection lifecycle state machine. |
| [`DatabaseNotFoundError`](#databasenotfounderror) | `class` | Public | DatabaseError subclass thrown when looking up an unregistered connection name in DatabaseRegistry or DatabaseHealthChecker. |
| [`DatabaseRegistration`](#databaseregistration) | `interface` | Public | Entry specification passed to DatabaseRegistry.register(). |
| [`DatabaseRegistry`](#databaseregistry) | `class` | Public | Isolated registry for composing multiple named DatabaseAdapter registrations into a single Core FeatureDefinition. |
| [`DatabaseTransactional`](#databasetransactional) | `interface` | Public | Optional capability interface for clients or services supporting scoped async transactions. |
| [`DatabaseTransactionContext`](#databasetransactioncontext) | `interface` | Public | Contract describing an object holding an active native transaction client. |
| [`defineDatabaseFeature`](#definedatabasefeature) | `const` | Public | Reference alias for createDatabaseFeature matching Core's define* naming convention. |
| [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken) | `function` | Public | Returns a memoized DI Token for the DatabaseConnection wrapper of a named connection. |
| [`getDatabaseToken`](#getdatabasetoken) | `function` | Public | Returns a memoized DI Token for the native client of a named database connection. |
| [`IsolationLevel`](#isolationlevel) | `type` | Public | Union of standard SQL/database transaction isolation levels. |
| [`MockDatabaseAdapter`](#mockdatabaseadapter) | `interface` | Public | Extended DatabaseAdapter interface exposing test inspection getters for connection, close, and ping invocations. |
| [`MockDatabaseAdapterOptions`](#mockdatabaseadapteroptions) | `interface` | Public | Configuration and fault-injection options for createMockDatabaseAdapter(). |
| [`MockDatabaseClient`](#mockdatabaseclient) | `interface` | Public | Default in-memory mock SQL client shape produced by createMockDatabaseAdapter. |
| [`normalizeConnectionName`](#normalizeconnectionname) | `function` | Internal / Plumbing | Validates and normalizes a database connection identifier. |
| [`redactDatabaseError`](#redactdatabaseerror) | `function` | Public | Normalizes an unknown thrown value into a single redacted error message string. |
| [`redactDatabaseSecrets`](#redactdatabasesecrets) | `function` | Public | Scrubs inline URI passwords, sensitive query parameters, and key=value credential pairs from text. |
| [`redactDatabaseUrl`](#redactdatabaseurl) | `function` | Public | Optional-safe wrapper around redactDatabaseSecrets for database connection URLs. |
| [`registerDatabaseConnection`](#registerdatabaseconnection) | `function` | Public | Imperatively connects a DatabaseAdapter and registers its close() hook with a Core resource cleanup callback. |
| [`RegisterDatabaseConnectionOptions`](#registerdatabaseconnectionoptions) | `interface` | Public | Configuration interface for imperative registerDatabaseConnection(). |
| [`TransactionOptions`](#transactionoptions) | `interface` | Public | Configuration options contract for executing a database transaction. |

### `AggregateDatabaseHealth`

- **Import:** `import type { AggregateDatabaseHealth } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Frozen summary shape returned by DatabaseHealthChecker.checkAll().
- **Behavior & Lifecycle:** Contains frozen connections array, healthyConnections count, overall status, timestamp, and totalConnections.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface AggregateDatabaseHealth {
    readonly connections: readonly DatabaseHealthStatus[];
    readonly healthyConnections: number;
    readonly status: DatabaseHealthStatusType;
    readonly timestamp: number;
    readonly totalConnections: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `connections` | Required | `readonly DatabaseHealthStatus[]` | Individual DatabaseHealthStatus snapshots for each checked connection. |
| `healthyConnections` | Required | `number` | Count of connections reporting healthy status. |
| `status` | Required | `DatabaseHealthStatusType` | Overall aggregated health (up \| degraded \| down). |
| `timestamp` | Required | `number` | Unix epoch timestamp in milliseconds when aggregation completed. |
| `totalConnections` | Required | `number` | Total registered database connections evaluated. |

**Related APIs:** [`DatabaseHealthChecker`](#databasehealthchecker) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker) · [`DatabaseHealthStatus`](#databasehealthstatus)

### `clearDatabaseTokenCache`

- **Import:** `import { clearDatabaseTokenCache } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Clears the module-level client and connection DI token caches.
- **Behavior & Lifecycle:** Calls clear() on both clientTokenCache and connectionTokenCache Maps so subsequent getDatabaseToken/getDatabaseConnectionToken calls mint fresh Token instances.
- **Returns:** void
- **Errors & Edge Cases:** Never throws.

```ts
export declare function clearDatabaseTokenCache(): void;
```

**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken) · [`createDatabaseToken`](#createdatabasetoken)

### `createDatabaseConnection`

- **Import:** `import { createDatabaseConnection } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Constructs a stateful DatabaseConnection wrapper around a native client with coalesced close() and safe ping() normalization.
- **Behavior & Lifecycle:** Defaults initialState to 'connected'. Coalesces concurrent close(signal?) calls via a cached closePromise; skips closing if already 'disconnected'; transitions through 'disconnecting' to 'disconnected' or 'failed'. In ping(signal?), returns 'unavailable' if state is 'disconnected' or 'failed', 'unhealthy' ('AbortError') if signal aborted, 'healthy' default if no custom ping, or runs options.ping(signal) with secret redaction on message and catch-all conversion to 'unhealthy'.
- **Returns:** DatabaseConnection<TClient> with live getters for client, kind, name, and state.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError during construction if options.name fails normalizeConnectionName; close() rejects with DatabaseDisposalError (redacted cause) and transitions state to 'failed' if options.close throws.

```ts
export declare function createDatabaseConnection<TClient>(options: CreateDatabaseConnectionOptions<TClient>): DatabaseConnection<TClient>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `CreateDatabaseConnectionOptions<TClient>` | CreateDatabaseConnectionOptions providing client, close, kind, name, optional initialState, and optional ping. |

**Example:**

```ts
import { createDatabaseConnection } from "@rovixjs-internal/database";

const conn = createDatabaseConnection({
  client: { ok: true },
  kind: "custom",
  name: "cache",
  close: () => undefined,
});
```

**Related APIs:** [`CreateDatabaseConnectionOptions`](#createdatabaseconnectionoptions) · [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseDisposalError`](#databasedisposalerror)

### `CreateDatabaseConnectionOptions`

- **Import:** `import type { CreateDatabaseConnectionOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration interface passed to createDatabaseConnection.
- **Behavior & Lifecycle:** Requires client, close callback, kind, and name; supports optional initialState and ping callback.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface CreateDatabaseConnectionOptions<TClient> {
    readonly client: TClient;
    readonly close: (signal?: AbortSignal) => Promise<void> | void;
    readonly initialState?: DatabaseLifecycleState | undefined;
    readonly kind: DatabaseKind;
    readonly name: string;
    readonly ping?: ((signal?: AbortSignal) => Promise<DatabaseHealthStatus> | DatabaseHealthStatus) | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Required | `TClient` | Underlying native client/pool instance exposed via DI. |
| `close` | Required | `(signal?: AbortSignal) => Promise<void> \| void` | Teardown callback invoked during application shutdown to close connections or pools. |
| `initialState` | Optional | `DatabaseLifecycleState \| undefined` | Optional initial lifecycle state overriding "connected". |
| `kind` | Required | `DatabaseKind` | Normalized DatabaseKind identifier ("prisma" \| "drizzle" \| "mongoose" \| "custom" \| etc.). |
| `name` | Required | `string` | Unique connection identifier (normalized lowercase, e.g. "default"). |
| `ping` | Optional | `((signal?: AbortSignal) => Promise<DatabaseHealthStatus> \| DatabaseHealthStatus) \| undefined` | Optional readiness probe callback executed by DatabaseHealthChecker. |

**Related APIs:** [`createDatabaseConnection`](#createdatabaseconnection) · [`DatabaseConnection`](#databaseconnection) · [`DatabaseHealthStatus`](#databasehealthstatus)

### `createDatabaseFeature`

- **Import:** `import { createDatabaseFeature } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a Core FeatureDefinition registering singleton connection and client providers for any DatabaseAdapter.
- **Behavior & Lifecycle:** Normalizes name (options.name ?? options.options.name ?? 'default'). Connection provider calls adapter.connect({ ...options.options, name: connectionName }) and disposes via conn.close(signal); if optional (options.optional === true || options.options.optional === true), catches errors into createUnavailableConnection (so clientToken resolves to undefined). Client provider injects connectionToken and returns conn.client.
- **Returns:** FeatureDefinition named 'database:<connectionName>' exporting clientToken and connectionToken.
- **Errors & Edge Cases:** Throws synchronously on invalid connection name; at initialization throws DatabaseInitializationError (with redacted cause) if connection fails and optional is not true.

```ts
export declare function createDatabaseFeature<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: DatabaseFeatureOptions<TClient, TOptions>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `DatabaseFeatureOptions<TClient, TOptions>` | DatabaseFeatureOptions specifying adapter, options, optional name, optional flag, global flag (default true), and custom token/connectionToken. |

**Example:**

```ts
import { createDatabaseFeature, createMockDatabaseAdapter } from "@rovixjs-internal/database";

const feature = createDatabaseFeature({
  adapter: createMockDatabaseAdapter({ name: "notes" }),
  name: "notes",
  options: { url: "postgres://localhost:5432/notes" },
});
```

**Related APIs:** [`defineDatabaseFeature`](#definedatabasefeature) · [`DatabaseFeatureOptions`](#databasefeatureoptions) · [`DatabaseRegistry`](#databaseregistry)

### `createDatabaseHealthCheck`

- **Import:** `import { createDatabaseHealthCheck } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Adapts a single DatabaseConnection into a frozen DatabaseHealthCheck object.
- **Behavior & Lifecycle:** Delegates directly without catching or modifying connection.ping() results.
- **Returns:** Frozen DatabaseHealthCheck exposing name and check(signal?) delegating to connection.ping(signal).
- **Errors & Edge Cases:** Does not throw synchronously; propagates whatever connection.ping(signal) returns or rejects with.

```ts
export declare function createDatabaseHealthCheck(connection: DatabaseConnection): DatabaseHealthCheck;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `connection` | Required | `DatabaseConnection` | DatabaseConnection instance to probe. |

**Example:**

```ts
import { createDatabaseConnection, createDatabaseHealthCheck } from "@rovixjs-internal/database";

const conn = createDatabaseConnection({ client: {}, kind: "custom", name: "default", close: () => {} });
const check = createDatabaseHealthCheck(conn);
```

**Related APIs:** [`DatabaseHealthCheck`](#databasehealthcheck) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker) · [`DatabaseConnection`](#databaseconnection)

### `createDatabaseHealthChecker`

- **Import:** `import { createDatabaseHealthChecker } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a multi-connection health aggregator supporting single-connection check() and parallel checkAll().
- **Behavior & Lifecycle:** Indexes connections in a Map by conn.name for check() (last entry wins on duplicate names) while checkAll() pings every element of the connections array via Promise.all. Aggregate status is 'healthy' if empty or all healthy, 'unhealthy' if any item is 'unhealthy', or 'degraded' if any item is 'unavailable' or 'degraded'.
- **Returns:** Frozen DatabaseHealthChecker with check(name?, signal?) and checkAll(signal?).
- **Errors & Edge Cases:** check() throws TypeError/DatabaseError if name is invalid and throws DatabaseNotFoundError if the normalized name is absent from the connection Map.

```ts
export declare function createDatabaseHealthChecker(connections: readonly DatabaseConnection[]): DatabaseHealthChecker;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `connections` | Required | `readonly DatabaseConnection[]` | Readonly array of DatabaseConnection instances to monitor. |

**Example:**

```ts
import { createApplication } from "@rovixjs-internal/core";
import {
  createDatabaseFeature,
  createDatabaseHealthChecker,
  createMockDatabaseAdapter,
  getDatabaseConnectionToken,
} from "@rovixjs-internal/database";

const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [createDatabaseFeature({ adapter: createMockDatabaseAdapter(), name: "main", options: {} })],
});
await app.initialize();
const conn = app.container!.get(getDatabaseConnectionToken("main"));
const report = await createDatabaseHealthChecker([conn]).checkAll();
console.log(report.status);
await app.shutdown();
```

**Related APIs:** [`DatabaseHealthChecker`](#databasehealthchecker) · [`AggregateDatabaseHealth`](#aggregatedatabasehealth) · [`DatabaseNotFoundError`](#databasenotfounderror)

### `createDatabaseRegistry`

- **Import:** `import { createDatabaseRegistry } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Factory function instantiating a new isolated DatabaseRegistry.
- **Behavior & Lifecycle:** Provides isolated per-application multi-connection registration without global state.
- **Returns:** A new empty DatabaseRegistry instance.
- **Errors & Edge Cases:** Never throws.

```ts
export declare function createDatabaseRegistry(): DatabaseRegistry;
```

**Example:**

```ts
import { createDatabaseRegistry, createMockDatabaseAdapter } from "@rovixjs-internal/database";

const dbFeature = createDatabaseRegistry()
  .register({ name: "primary", adapter: createMockDatabaseAdapter(), options: {} })
  .toFeature({ global: true });
void dbFeature;
```

**Related APIs:** [`DatabaseRegistry`](#databaseregistry) · [`DatabaseRegistration`](#databaseregistration)

### `createDatabaseToken`

- **Import:** `import { createDatabaseToken } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a brand-new uncached DI Token for a database client without reading or mutating the shared token cache.
- **Behavior & Lifecycle:** Calls normalizeConnectionName(name) and delegates to Core createToken(); unlike getDatabaseToken, repeated calls with the same name return distinct object identities.
- **Returns:** A newly created frozen Token<TClient> with description 'database.client.<normalized>'.
- **Errors & Edge Cases:** Throws TypeError if name is not a string; throws DatabaseError (code 'INVALID_CONNECTION_NAME') if empty or invalid format.

```ts
export declare function createDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'), validated and trimmed via normalizeConnectionName. |

**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`normalizeConnectionName`](#normalizeconnectionname) · [`clearDatabaseTokenCache`](#cleardatabasetokencache)

### `createMockDatabaseAdapter`

- **Import:** `import { createMockDatabaseAdapter } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates an in-memory DatabaseAdapter test double with call counters, recorded SQL queries, delays, and failure injection.
- **Behavior & Lifecycle:** Default MockDatabaseClient records query(sql) strings and resolves { rowCount: 1, rows: [{ result: 1 }] }. connect() waits connectDelayMs if > 0 and delegates lifecycle to createDatabaseConnection; close() increments closeCalls; ping() waits pingDelayMs if > 0 and returns latencyMs 1.
- **Returns:** MockDatabaseAdapter<TClient, TOptions> tracking connectCalls, closeCalls, pingCalls, and lastConnectedOptions.
- **Errors & Edge Cases:** connect() throws DatabaseConnectionError if signal?.aborted === true or shouldFailConnect === true (or throws custom connectError); close() rejects with closeError or Error when shouldFailClose === true (wrapped by createDatabaseConnection into DatabaseDisposalError); ping() throws pingError or Error when shouldFailPing === true (converted by createDatabaseConnection to status 'unhealthy').

```ts
export declare function createMockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(adapterOptions?: MockDatabaseAdapterOptions<TClient>): MockDatabaseAdapter<TClient, TOptions>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `adapterOptions` | Optional | `MockDatabaseAdapterOptions<TClient>` | Optional MockDatabaseAdapterOptions (defaults to {}) configuring name ('mock'), kind ('sql'), custom client, delays, and failure flags/errors. |

**Example:**

```ts
import { createMockDatabaseAdapter } from "@rovixjs-internal/database";

const adapter = createMockDatabaseAdapter({ name: "test-db" });
const conn = await adapter.connect({});
await conn.client.query("SELECT 1");
await conn.close();
```

**Related APIs:** [`MockDatabaseAdapter`](#mockdatabaseadapter) · [`MockDatabaseAdapterOptions`](#mockdatabaseadapteroptions) · [`MockDatabaseClient`](#mockdatabaseclient)

### `createUnavailableConnection`

- **Import:** `import { createUnavailableConnection } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Creates a frozen degraded-mode DatabaseConnection placeholder when an optional connection fails startup.
- **Behavior & Lifecycle:** Normalizes options.name and redacts options.cause via redactDatabaseError; ping() resolves to frozen status with error 'ConnectionUnavailable', latencyMs 0, and current timestamp.
- **Returns:** Frozen DatabaseConnection<TClient> with state 'failed', client as undefined, no-op close(), and ping() resolving to status 'unavailable'.
- **Errors & Edge Cases:** Throws TypeError or DatabaseError if options.name fails normalizeConnectionName.

```ts
export declare function createUnavailableConnection<TClient = unknown>(options: CreateUnavailableConnectionOptions): DatabaseConnection<TClient>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `CreateUnavailableConnectionOptions` | CreateUnavailableConnectionOptions specifying kind, name, optional cause, and optional unused adapterName. |

**Related APIs:** [`CreateUnavailableConnectionOptions`](#createunavailableconnectionoptions) · [`createDatabaseConnection`](#createdatabaseconnection) · [`createDatabaseFeature`](#createdatabasefeature)

### `CreateUnavailableConnectionOptions`

- **Import:** `import type { CreateUnavailableConnectionOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Configuration interface passed to createUnavailableConnection.
- **Behavior & Lifecycle:** Requires kind and name, with optional cause and adapterName (adapterName is currently ignored in implementation).
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface CreateUnavailableConnectionOptions {
    readonly adapterName?: string | undefined;
    readonly cause?: unknown;
    readonly kind: DatabaseKind;
    readonly name: string;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `adapterName` | Optional | `string \| undefined` | Adapter package identifier displayed in unavailable error diagnostics. |
| `cause` | Optional | `unknown` | Original initialization error stored internally and sanitized on diagnostics. |
| `kind` | Required | `DatabaseKind` | DatabaseKind classification of the failed optional connection. |
| `name` | Required | `string` | Normalized connection name for which a degraded fallback proxy was created. |

**Related APIs:** [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseKind`](#databasekind)

### `DatabaseAdapter`

- **Import:** `import type { DatabaseAdapter } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Defines the contract for ORM/driver adapters that establish typed DatabaseConnection instances.
- **Behavior & Lifecycle:** Exposes readonly kind ('sql' | 'mongodb' | 'custom') and name, plus connect(options, signal?) returning Promise<DatabaseConnection<TClient>>.
- **Errors & Edge Cases:** Implementations typically throw DatabaseConnectionError or DatabaseInitializationError on startup failure or signal abort.

```ts
export interface DatabaseAdapter<TClient = unknown, TOptions = DatabaseConnectionOptions> {
    readonly kind: DatabaseKind;
    readonly name: string;
    connect(options: TOptions, signal?: AbortSignal): Promise<DatabaseConnection<TClient>>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `kind` | Required | `DatabaseKind` | Engine/ORM adapter kind identifier. |
| `name` | Required | `string` | Adapter identifier label used in logs and health checks. |
| `connect` | Required | `(options: TOptions, signal?: AbortSignal) => Promise<DatabaseConnection<TClient>>` | Asynchronous factory establishing and returning an active DatabaseConnection. |

**Related APIs:** [`DatabaseConnection`](#databaseconnection) · [`DatabaseConnectionOptions`](#databaseconnectionoptions) · [`createMockDatabaseAdapter`](#createmockdatabaseadapter)

### `DatabaseConnection`

- **Import:** `import type { DatabaseConnection } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Represents an active or degraded database connection wrapping a native ORM/driver client with lifecycle controls.
- **Behavior & Lifecycle:** Exposes client, kind, name, state ('disconnected' | 'connecting' | 'connected' | 'disconnecting' | 'failed'), close(signal?), and ping(signal?).
- **Errors & Edge Cases:** close(signal?) throws DatabaseDisposalError on teardown failure when implemented via createDatabaseConnection.

```ts
export interface DatabaseConnection<TClient = unknown> {
    readonly client: TClient;
    readonly kind: DatabaseKind;
    readonly name: string;
    readonly state: DatabaseLifecycleState;
    close(signal?: AbortSignal): Promise<void>;
    ping(signal?: AbortSignal): Promise<DatabaseHealthStatus>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Required | `TClient` | Native database or ORM client instance. |
| `kind` | Required | `DatabaseKind` | Adapter kind classification. |
| `name` | Required | `string` | Normalized connection name. |
| `state` | Required | `DatabaseLifecycleState` | Current DatabaseLifecycleState (connecting \| connected \| degraded \| closing \| closed \| error). |
| `close` | Required | `(signal?: AbortSignal) => Promise<void>` | Closes the database connection/pool cleanly with optional AbortSignal timeout. |
| `ping` | Required | `(signal?: AbortSignal) => Promise<DatabaseHealthStatus>` | Runs a live readiness health probe returning DatabaseHealthStatus. |

**Related APIs:** [`createDatabaseConnection`](#createdatabaseconnection) · [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseLifecycleState`](#databaselifecyclestate)

### `DatabaseConnectionError`

- **Import:** `import { DatabaseConnectionError } from "@rovixjs-internal/database";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DatabaseError subclass representing connection establishment, abort, or unavailable client access failures.
- **Behavior & Lifecycle:** Fixes error code to 'DATABASE_CONNECTION_ERROR' and inherits toDiagnostic() from DatabaseError.
- **Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_CONNECTION_ERROR'.

```ts
export declare class DatabaseConnectionError extends DatabaseError {
    constructor(message: string, options?: Omit<DatabaseErrorOptions, "code">);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Error message redacted via DatabaseError constructor. |
| `options` | Optional | `Omit<DatabaseErrorOptions, "code">` | Optional Omit<DatabaseErrorOptions, 'code'> providing cause, connectionName, or diagnostic. |

**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseInitializationError`](#databaseinitializationerror) · [`createUnavailableConnection`](#createunavailableconnection)

### `DatabaseConnectionOptions`

- **Import:** `import type { DatabaseConnectionOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Base connection configuration contract shared across database adapters and feature helpers.
- **Behavior & Lifecycle:** Supports optional name, url, optional degraded-startup flag, connectTimeoutMs, and disconnectTimeoutMs; core adapters do not internally enforce timeout timers beyond AbortSignal.
- **Errors & Edge Cases:** Invalid name values fail when passed through normalizeConnectionName.

```ts
export interface DatabaseConnectionOptions {
    readonly connectTimeoutMs?: number | undefined;
    readonly disconnectTimeoutMs?: number | undefined;
    readonly name?: string | undefined;
    readonly optional?: boolean | undefined;
    readonly url?: string | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `connectTimeoutMs` | Optional | `number \| undefined` | Timeout in milliseconds applied while establishing the initial connection. |
| `disconnectTimeoutMs` | Optional | `number \| undefined` | Timeout in milliseconds enforced during graceful shutdown teardown. |
| `name` | Optional | `string \| undefined` | Logical connection identifier (defaults to "default"). |
| `optional` | Optional | `boolean \| undefined` | When true, startup failure creates a degraded connection instead of aborting boot. |
| `url` | Optional | `string \| undefined` | Optional database connection string (automatically redacted in errors/diagnostics). |

**Related APIs:** [`DatabaseAdapter`](#databaseadapter) · [`createDatabaseFeature`](#createdatabasefeature) · [`normalizeConnectionName`](#normalizeconnectionname)

### `DatabaseDisposalError`

- **Import:** `import { DatabaseDisposalError } from "@rovixjs-internal/database";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DatabaseError subclass thrown when closing a DatabaseConnection fails.
- **Behavior & Lifecycle:** Fixes error code to 'DATABASE_DISPOSAL_ERROR'.
- **Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_DISPOSAL_ERROR'.

```ts
export declare class DatabaseDisposalError extends DatabaseError {
    constructor(message: string, options?: Omit<DatabaseErrorOptions, "code">);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Error message redacted via DatabaseError constructor. |
| `options` | Optional | `Omit<DatabaseErrorOptions, "code">` | Optional Omit<DatabaseErrorOptions, 'code'> providing cause, connectionName, or diagnostic. |

**Related APIs:** [`DatabaseError`](#databaseerror) · [`createDatabaseConnection`](#createdatabaseconnection)

### `DatabaseDuplicateConnectionError`

- **Import:** `import { DatabaseDuplicateConnectionError } from "@rovixjs-internal/database";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DatabaseError subclass thrown when registering two connections with the same normalized name in DatabaseRegistry.
- **Behavior & Lifecycle:** Formats message `Database connection "<connectionName>" is already registered.` with code 'DATABASE_DUPLICATE_CONNECTION'.
- **Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_DUPLICATE_CONNECTION'.

```ts
export declare class DatabaseDuplicateConnectionError extends DatabaseError {
    constructor(connectionName: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `connectionName` | Required | `string` | Normalized connection name that collided. |

**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseRegistry`](#databaseregistry) · [`DatabaseNotFoundError`](#databasenotfounderror)

### `DatabaseError`

- **Import:** `import { DatabaseError } from "@rovixjs-internal/database";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Base error class for database subsystem failures with automatic message secret redaction and structured diagnostics.
- **Behavior & Lifecycle:** Sets this.name = new.target.name, forwards { cause } only when options.cause !== undefined, freezes a shallow copy of options.diagnostic (diagnostic keys/values are NOT auto-redacted), and provides toDiagnostic().
- **Errors & Edge Cases:** Base Error subclass; if message is non-string at runtime redactDatabaseSecrets coerces it to empty string.

```ts
export declare class DatabaseError extends Error {
    readonly code: string;
    readonly connectionName?: string | undefined;
    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;
    constructor(message: string, options?: DatabaseErrorOptions);
    toDiagnostic(): Readonly<Record<string, unknown>>;
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Error message string; redacted immediately via redactDatabaseSecrets before calling Error constructor. |
| `options` | Optional | `DatabaseErrorOptions` | Optional DatabaseErrorOptions with cause, code (defaults to 'DATABASE_ERROR'), connectionName, and diagnostic record. |

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `code` | readonly property (required) | `string` | Structured database error code (for example ROVIX_DB_CONNECTION_FAILED). |
| `connectionName` | readonly property (optional) | `string \| undefined` | Normalized connection name associated with the error when known. |
| `diagnostic` | readonly property (optional) | `Readonly<Record<string, unknown>> \| undefined` | Redacted diagnostic metadata safe to inspect in structured logs. |
| `toDiagnostic` | method | `toDiagnostic(): Readonly<Record<string, unknown>>` | Returns sanitized diagnostic object with connection credentials stripped. |

**Related APIs:** [`DatabaseErrorOptions`](#databaseerroroptions) · [`redactDatabaseSecrets`](#redactdatabasesecrets) · [`DatabaseConnectionError`](#databaseconnectionerror)

### `DatabaseErrorOptions`

- **Import:** `import type { DatabaseErrorOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Constructor options interface for DatabaseError.
- **Behavior & Lifecycle:** Allows cause, code, connectionName, and diagnostic metadata object.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DatabaseErrorOptions {
    readonly cause?: unknown;
    readonly code?: string | undefined;
    readonly connectionName?: string | undefined;
    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `cause` | Optional | `unknown` | Original underlying database driver or connection error. |
| `code` | Optional | `string \| undefined` | Optional machine-readable database error code override. |
| `connectionName` | Optional | `string \| undefined` | Logical connection name associated with the failure. |
| `diagnostic` | Optional | `Readonly<Record<string, unknown>> \| undefined` | Additional redacted diagnostic properties. |

**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseConnectionError`](#databaseconnectionerror) · [`DatabaseInitializationError`](#databaseinitializationerror)

### `DatabaseFeatureOptions`

- **Import:** `import type { DatabaseFeatureOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration interface for createDatabaseFeature and defineDatabaseFeature.
- **Behavior & Lifecycle:** Accepts adapter, options, optional name, optional flag, global (defaults true), token, and connectionToken.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DatabaseFeatureOptions<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {
    readonly adapter: DatabaseAdapter<TClient, TOptions>;
    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;
    readonly global?: boolean | undefined;
    readonly name?: string | undefined;
    readonly optional?: boolean | undefined;
    readonly options: TOptions;
    readonly token?: Token<TClient> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `adapter` | Required | `DatabaseAdapter<TClient, TOptions>` | DatabaseAdapter implementation handling connect, ping, and close. |
| `connectionToken` | Optional | `Token<DatabaseConnection<TClient>> \| undefined` | Optional override token receiving the full DatabaseConnection wrapper. |
| `global` | Optional | `boolean \| undefined` | Exposes database client and connection tokens globally to all features when true. |
| `name` | Optional | `string \| undefined` | Logical connection name and feature suffix (defaults to "default"). |
| `optional` | Optional | `boolean \| undefined` | Marks this connection non-fatal during startup initialization when true. |
| `options` | Required | `TOptions` | Driver/adapter-specific connection options forwarded to adapter.connect(). |
| `token` | Optional | `Token<TClient> \| undefined` | Optional override DI token receiving the raw client directly. |

**Related APIs:** [`createDatabaseFeature`](#createdatabasefeature) · [`DatabaseAdapter`](#databaseadapter) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)

### `DatabaseHealthCheck`

- **Import:** `import type { DatabaseHealthCheck } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Single-connection health probe interface compatible with application health aggregation.
- **Behavior & Lifecycle:** Exposes readonly name and check(signal?) returning Promise<DatabaseHealthStatus>.
- **Errors & Edge Cases:** None defined on the interface; createDatabaseHealthCheck delegates to connection.ping(signal).

```ts
export interface DatabaseHealthCheck {
    readonly name: string;
    check(signal?: AbortSignal): Promise<DatabaseHealthStatus>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Normalized connection name reported by this health check. |
| `check` | Required | `(signal?: AbortSignal) => Promise<DatabaseHealthStatus>` | Executes connection.ping() with timing and error normalization. |

**Related APIs:** [`createDatabaseHealthCheck`](#createdatabasehealthcheck) · [`DatabaseHealthStatus`](#databasehealthstatus) · [`DatabaseHealthChecker`](#databasehealthchecker)

### `DatabaseHealthChecker`

- **Import:** `import type { DatabaseHealthChecker } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Interface for checking individual named database connections or all connections together.
- **Behavior & Lifecycle:** Defines check(name?, signal?) and checkAll(signal?).
- **Errors & Edge Cases:** Implementations may throw DatabaseNotFoundError when check() targets an unknown name.

```ts
export interface DatabaseHealthChecker {
    check(name?: string, signal?: AbortSignal): Promise<DatabaseHealthStatus>;
    checkAll(signal?: AbortSignal): Promise<AggregateDatabaseHealth>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `check` | Required | `(name?: string, signal?: AbortSignal) => Promise<DatabaseHealthStatus>` | Runs a single named connection health check (defaults to "default"). |
| `checkAll` | Required | `(signal?: AbortSignal) => Promise<AggregateDatabaseHealth>` | Runs health checks across all registered connections and computes AggregateDatabaseHealth. |

**Related APIs:** [`createDatabaseHealthChecker`](#createdatabasehealthchecker) · [`AggregateDatabaseHealth`](#aggregatedatabasehealth) · [`DatabaseHealthStatus`](#databasehealthstatus)

### `DatabaseHealthStatus`

- **Import:** `import type { DatabaseHealthStatus } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structured immutable health report returned by connection.ping() and health checkers.
- **Behavior & Lifecycle:** Contains name, status, latencyMs, timestamp, and optional details, error, and message fields.
- **Errors & Edge Cases:** Message strings returned through createDatabaseConnection.ping() are passed through redactDatabaseSecrets.

```ts
export interface DatabaseHealthStatus {
    readonly details?: Readonly<Record<string, unknown>> | undefined;
    readonly error?: string | undefined;
    readonly latencyMs: number;
    readonly message?: string | undefined;
    readonly name: string;
    readonly status: DatabaseHealthStatusType;
    readonly timestamp: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `details` | Optional | `Readonly<Record<string, unknown>> \| undefined` | Optional sanitized metadata returned by the adapter ping probe. |
| `error` | Optional | `string \| undefined` | Redacted error summary string when status is "down" or "degraded". |
| `latencyMs` | Required | `number` | Elapsed readiness probe latency in milliseconds. |
| `message` | Optional | `string \| undefined` | Optional status description string. |
| `name` | Required | `string` | Normalized connection name evaluated. |
| `status` | Required | `DatabaseHealthStatusType` | Computed connection health ("up" \| "degraded" \| "down"). |
| `timestamp` | Required | `number` | Unix epoch timestamp in milliseconds when check completed. |

**Related APIs:** [`DatabaseHealthStatusType`](#databasehealthstatustype) · [`createDatabaseHealthCheck`](#createdatabasehealthcheck) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker)

### `DatabaseHealthStatusType`

- **Import:** `import type { DatabaseHealthStatusType } from "@rovixjs-internal/database";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union type of normalized database health states.
- **Behavior & Lifecycle:** Permits 'healthy', 'unhealthy', 'unavailable', or 'degraded'.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type DatabaseHealthStatusType = "healthy" | "unhealthy" | "unavailable" | "degraded";
```

**Related APIs:** [`DatabaseHealthStatus`](#databasehealthstatus) · [`AggregateDatabaseHealth`](#aggregatedatabasehealth) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker)

### `DatabaseInitializationError`

- **Import:** `import { DatabaseInitializationError } from "@rovixjs-internal/database";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DatabaseError subclass thrown when required database initialization or model/adapter setup fails.
- **Behavior & Lifecycle:** Fixes error code to 'DATABASE_INITIALIZATION_ERROR'.
- **Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_INITIALIZATION_ERROR'.

```ts
export declare class DatabaseInitializationError extends DatabaseError {
    constructor(message: string, options?: Omit<DatabaseErrorOptions, "code">);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `message` | Required | `string` | Error message redacted via DatabaseError constructor. |
| `options` | Optional | `Omit<DatabaseErrorOptions, "code">` | Optional Omit<DatabaseErrorOptions, 'code'> providing cause, connectionName, or diagnostic. |

**Related APIs:** [`DatabaseError`](#databaseerror) · [`createDatabaseFeature`](#createdatabasefeature) · [`registerDatabaseConnection`](#registerdatabaseconnection)

### `DatabaseKind`

- **Import:** `import type { DatabaseKind } from "@rovixjs-internal/database";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Discriminant union identifying the database family for an adapter or connection.
- **Behavior & Lifecycle:** Permits 'sql', 'mongodb', or 'custom'.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type DatabaseKind = "sql" | "mongodb" | "custom";
```

**Related APIs:** [`DatabaseAdapter`](#databaseadapter) · [`DatabaseConnection`](#databaseconnection) · [`CreateDatabaseConnectionOptions`](#createdatabaseconnectionoptions)

### `DatabaseLifecycleState`

- **Import:** `import type { DatabaseLifecycleState } from "@rovixjs-internal/database";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union type modeling the connection lifecycle state machine.
- **Behavior & Lifecycle:** Permits 'disconnected', 'connecting', 'connected', 'disconnecting', and 'failed'.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type DatabaseLifecycleState = "disconnected" | "connecting" | "connected" | "disconnecting" | "failed";
```

**Related APIs:** [`DatabaseConnection`](#databaseconnection) · [`createDatabaseConnection`](#createdatabaseconnection) · [`createUnavailableConnection`](#createunavailableconnection)

### `DatabaseNotFoundError`

- **Import:** `import { DatabaseNotFoundError } from "@rovixjs-internal/database";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** DatabaseError subclass thrown when looking up an unregistered connection name in DatabaseRegistry or DatabaseHealthChecker.
- **Behavior & Lifecycle:** Formats message `Database connection "<connectionName>" was not found.` with code 'DATABASE_NOT_FOUND'.
- **Errors & Edge Cases:** Constructs an Error instance with code 'DATABASE_NOT_FOUND'.

```ts
export declare class DatabaseNotFoundError extends DatabaseError {
    constructor(connectionName: string);
}
```

**Constructor Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `connectionName` | Required | `string` | Normalized connection name that could not be found. |

**Related APIs:** [`DatabaseError`](#databaseerror) · [`DatabaseRegistry`](#databaseregistry) · [`createDatabaseHealthChecker`](#createdatabasehealthchecker)

### `DatabaseRegistration`

- **Import:** `import type { DatabaseRegistration } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Entry specification passed to DatabaseRegistry.register().
- **Behavior & Lifecycle:** Pairs an adapter and options with optional name, optional flag, and custom client/connection DI tokens.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DatabaseRegistration<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {
    readonly adapter: DatabaseAdapter<TClient, TOptions>;
    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;
    readonly name?: string | undefined;
    readonly optional?: boolean | undefined;
    readonly options: TOptions;
    readonly token?: Token<TClient> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `adapter` | Required | `DatabaseAdapter<TClient, TOptions>` | DatabaseAdapter registered for this named connection. |
| `connectionToken` | Optional | `Token<DatabaseConnection<TClient>> \| undefined` | Optional explicit token binding for the DatabaseConnection wrapper. |
| `name` | Optional | `string \| undefined` | Optional connection name overriding options.name (defaults to "default"). |
| `optional` | Optional | `boolean \| undefined` | Allows application boot to continue in degraded state if connecting fails. |
| `options` | Required | `TOptions` | Connection options passed to adapter.connect(). |
| `token` | Optional | `Token<TClient> \| undefined` | Optional explicit DI token binding for the native client. |

**Related APIs:** [`DatabaseRegistry`](#databaseregistry) · [`createDatabaseRegistry`](#createdatabaseregistry)

### `DatabaseRegistry`

- **Import:** `import { DatabaseRegistry } from "@rovixjs-internal/database";`
- **Kind:** `class` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Isolated registry for composing multiple named DatabaseAdapter registrations into a single Core FeatureDefinition.
- **Behavior & Lifecycle:** Stores registrations in a private Map keyed by normalized name; exposes fluent register(), has(), get(), getNames() (frozen), clear(), and toFeature({ global?, name? }) (defaults global: true, name: 'database:registry'). Each registered entry compiles to singleton connection and client providers with dispose hooks and optional degraded fallback via createUnavailableConnection.
- **Errors & Edge Cases:** register() throws DatabaseDuplicateConnectionError on duplicate normalized names; get() throws DatabaseNotFoundError when missing; register/has/get throw TypeError or DatabaseError on invalid connection names; connection initialization throws DatabaseInitializationError when non-optional.

```ts
export declare class DatabaseRegistry {
    #private;
    register<TClient, TOptions extends DatabaseConnectionOptions>(registration: DatabaseRegistration<TClient, TOptions>): this;
    has(name: string): boolean;
    get<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(name: string): DatabaseRegistration<TClient, TOptions>;
    getNames(): readonly string[];
    clear(): void;
    toFeature(options?: {
        readonly global?: boolean;
        readonly name?: string;
    }): FeatureDefinition;
}
```

**Members:**

| Member | Kind | Type / Signature | Description |
| --- | --- | --- | --- |
| `register` | method | `register<TClient, TOptions extends DatabaseConnectionOptions>(registration: DatabaseRegistration<TClient, TOptions>): this` | Registers a named DatabaseRegistration entry fluently and validates uniqueness. |
| `has` | method | `has(name: string): boolean` | Checks whether a normalized connection name is registered. |
| `get` | method | `get<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(name: string): DatabaseRegistration<TClient, TOptions>` | Retrieves a registered DatabaseRegistration by name or throws DatabaseNotFoundError. |
| `getNames` | method | `getNames(): readonly string[]` | Returns a frozen list of all registered connection names. |
| `clear` | method | `clear(): void` | Removes all registrations from the registry instance. |
| `toFeature` | method | `toFeature(options?: { readonly global?: boolean; readonly name?: string; }): FeatureDefinition` | Compiles all registered connections into a single Core FeatureDefinition. |

**Example:**

```ts
import { DatabaseRegistry, createMockDatabaseAdapter, MockDatabaseClient } from "@rovixjs-internal/database";

const registry = new DatabaseRegistry().register({
  adapter: createMockDatabaseAdapter<MockDatabaseClient>({ name: "mock" }),
  name: "primary",
  options: { url: "postgres://localhost:5432/app" },
});
const dbFeature = registry.toFeature({ global: true });
```

**Related APIs:** [`createDatabaseRegistry`](#createdatabaseregistry) · [`DatabaseRegistration`](#databaseregistration) · [`DatabaseDuplicateConnectionError`](#databaseduplicateconnectionerror)

### `DatabaseTransactional`

- **Import:** `import type { DatabaseTransactional } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Optional capability interface for clients or services supporting scoped async transactions.
- **Behavior & Lifecycle:** Defines transaction<R>(handler, options?); note that official ORM adapters expose native client transactions directly rather than wrapping them with this interface.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DatabaseTransactional<TClient = unknown, TResult = unknown> {
    transaction<R = TResult>(handler: (tx: TClient) => Promise<R>, options?: TransactionOptions): Promise<R>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `transaction` | Required | `<R = TResult>(handler: (tx: TClient) => Promise<R>, options?: TransactionOptions) => Promise<R>` | Executes an async unit-of-work callback with a scoped transactional client. |

**Related APIs:** [`TransactionOptions`](#transactionoptions) · [`IsolationLevel`](#isolationlevel) · [`DatabaseTransactionContext`](#databasetransactioncontext)

### `DatabaseTransactionContext`

- **Import:** `import type { DatabaseTransactionContext } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Contract describing an object holding an active native transaction client.
- **Behavior & Lifecycle:** Exposes readonly transaction: TTransactionClient without imposing query wrappers per ADR-017.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DatabaseTransactionContext<TTransactionClient = unknown> {
    readonly transaction: TTransactionClient;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `transaction` | Required | `TTransactionClient` | Active transaction-scoped database/ORM client instance. |

**Related APIs:** [`DatabaseTransactional`](#databasetransactional) · [`TransactionOptions`](#transactionoptions) · [`IsolationLevel`](#isolationlevel)

### `defineDatabaseFeature`

- **Import:** `import { defineDatabaseFeature } from "@rovixjs-internal/database";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reference alias for createDatabaseFeature matching Core's define* naming convention.
- **Behavior & Lifecycle:** Identical runtime reference to createDatabaseFeature (export const defineDatabaseFeature = createDatabaseFeature).
- **Returns:** FeatureDefinition for the configured database connection.
- **Errors & Edge Cases:** Identical to createDatabaseFeature.

```ts
export declare const defineDatabaseFeature: typeof createDatabaseFeature;
```

**Related APIs:** [`createDatabaseFeature`](#createdatabasefeature) · [`DatabaseFeatureOptions`](#databasefeatureoptions)

### `getDatabaseConnectionToken`

- **Import:** `import { getDatabaseConnectionToken } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns a memoized DI Token for the DatabaseConnection wrapper of a named connection.
- **Behavior & Lifecycle:** Normalizes name and looks up/populates the module-level connectionTokenCache Map so callers share identical Token references.
- **Returns:** Cached Token<DatabaseConnection<TClient>> keyed by 'database.connection.<normalized>'.
- **Errors & Edge Cases:** Throws TypeError if name is not a string; throws DatabaseError (code 'INVALID_CONNECTION_NAME') if invalid.

```ts
export declare function getDatabaseConnectionToken<TClient = unknown>(name?: string): Token<DatabaseConnection<TClient>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`clearDatabaseTokenCache`](#cleardatabasetokencache) · [`DatabaseConnection`](#databaseconnection)

### `getDatabaseToken`

- **Import:** `import { getDatabaseToken } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns a memoized DI Token for the native client of a named database connection.
- **Behavior & Lifecycle:** Normalizes name and stores the Token in the module-level clientTokenCache Map; shared by db-drizzle, db-prisma, and db-mongoose client token helpers.
- **Returns:** Cached Token<TClient> keyed by 'database.client.<normalized>'.
- **Errors & Edge Cases:** Throws TypeError if name is not a string; throws DatabaseError (code 'INVALID_CONNECTION_NAME') if invalid.

```ts
export declare function getDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Example:**

```ts
import { getDatabaseToken } from "@rovixjs-internal/database";

const DB_TOKEN = getDatabaseToken<{ query(sql: string): Promise<unknown> }>("primary");
```

**Related APIs:** [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken) · [`createDatabaseToken`](#createdatabasetoken) · [`clearDatabaseTokenCache`](#cleardatabasetokencache)

### `IsolationLevel`

- **Import:** `import type { IsolationLevel } from "@rovixjs-internal/database";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of standard SQL/database transaction isolation levels.
- **Behavior & Lifecycle:** Permits 'read-uncommitted', 'read-committed', 'repeatable-read', 'serializable', and 'snapshot'.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type IsolationLevel = "read-uncommitted" | "read-committed" | "repeatable-read" | "serializable" | "snapshot";
```

**Related APIs:** [`TransactionOptions`](#transactionoptions) · [`DatabaseTransactional`](#databasetransactional)

### `MockDatabaseAdapter`

- **Import:** `import type { MockDatabaseAdapter } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Extended DatabaseAdapter interface exposing test inspection getters for connection, close, and ping invocations.
- **Behavior & Lifecycle:** Exposes readonly closeCalls, connectCalls, pingCalls, and lastConnectedOptions alongside DatabaseAdapter members.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> extends DatabaseAdapter<TClient, TOptions> {
    readonly closeCalls: number;
    readonly connectCalls: number;
    readonly lastConnectedOptions: TOptions | undefined;
    readonly pingCalls: number;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `closeCalls` | Required | `number` | Recorded count of close() calls triggered during shutdown tests. |
| `connectCalls` | Required | `number` | Recorded count of connect() calls triggered during boot tests. |
| `lastConnectedOptions` | Required | `TOptions \| undefined` | Most recent connection options received by connect(). |
| `pingCalls` | Required | `number` | Recorded count of readiness ping() calls during health check tests. |

**Related APIs:** [`createMockDatabaseAdapter`](#createmockdatabaseadapter) · [`MockDatabaseAdapterOptions`](#mockdatabaseadapteroptions) · [`MockDatabaseClient`](#mockdatabaseclient)

### `MockDatabaseAdapterOptions`

- **Import:** `import type { MockDatabaseAdapterOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration and fault-injection options for createMockDatabaseAdapter().
- **Behavior & Lifecycle:** Allows overriding client, name, kind, artificial connectDelayMs/pingDelayMs delays, and shouldFailConnect/shouldFailClose/shouldFailPing flags with custom Error objects.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MockDatabaseAdapterOptions<TClient = MockDatabaseClient> {
    readonly client?: TClient | undefined;
    readonly closeError?: Error | undefined;
    readonly connectDelayMs?: number | undefined;
    readonly connectError?: Error | undefined;
    readonly kind?: DatabaseKind | undefined;
    readonly name?: string | undefined;
    readonly pingDelayMs?: number | undefined;
    readonly pingError?: Error | undefined;
    readonly shouldFailClose?: boolean | undefined;
    readonly shouldFailConnect?: boolean | undefined;
    readonly shouldFailPing?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Optional | `TClient \| undefined` | Optional custom mock client object returned when connect() resolves. |
| `closeError` | Optional | `Error \| undefined` | Custom Error thrown on close() when simulating teardown failure. |
| `connectDelayMs` | Optional | `number \| undefined` | Simulated async connection latency in milliseconds. |
| `connectError` | Optional | `Error \| undefined` | Custom Error thrown on connect() when testing startup rollback. |
| `kind` | Optional | `DatabaseKind \| undefined` | Custom DatabaseKind label reported by the mock adapter. |
| `name` | Optional | `string \| undefined` | Mock adapter name (default "mock"). |
| `pingDelayMs` | Optional | `number \| undefined` | Simulated health probe latency in milliseconds. |
| `pingError` | Optional | `Error \| undefined` | Custom Error thrown on ping() to test degraded readiness states. |
| `shouldFailClose` | Optional | `boolean \| undefined` | When true, makes close() reject automatically. |
| `shouldFailConnect` | Optional | `boolean \| undefined` | When true, makes connect() reject automatically. |
| `shouldFailPing` | Optional | `boolean \| undefined` | When true, makes ping() report down/reject automatically. |

**Related APIs:** [`createMockDatabaseAdapter`](#createmockdatabaseadapter) · [`MockDatabaseAdapter`](#mockdatabaseadapter)

### `MockDatabaseClient`

- **Import:** `import type { MockDatabaseClient } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Default in-memory mock SQL client shape produced by createMockDatabaseAdapter.
- **Behavior & Lifecycle:** Exposes isMock: true, name, frozen queries history getter, and query(sql) returning Promise<{ rows, rowCount }>.
- **Errors & Edge Cases:** Never rejects on default mock client.

```ts
export interface MockDatabaseClient {
    readonly isMock: true;
    readonly name: string;
    readonly queries: readonly string[];
    query(sql: string): Promise<{
        readonly rows: readonly unknown[];
        readonly rowCount: number;
    }>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `isMock` | Required | `true` | Literal true discriminant identifying MockDatabaseClient test doubles. |
| `name` | Required | `string` | Logical connection name bound to this mock client. |
| `queries` | Required | `readonly string[]` | Ordered log of SQL/command strings executed against query(). |
| `query` | Required | `(sql: string) => Promise<{ readonly rows: readonly unknown[]; readonly rowCount: number; }>` | Records sql and returns an empty rows/rowCount result for deterministic tests. |

**Related APIs:** [`createMockDatabaseAdapter`](#createmockdatabaseadapter) · [`MockDatabaseAdapter`](#mockdatabaseadapter)

### `normalizeConnectionName`

- **Import:** `import { normalizeConnectionName } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Validates and normalizes a database connection identifier.
- **Behavior & Lifecycle:** Trims leading/trailing whitespace before testing length and allowed character set (1-64 alphanumeric, hyphen, or underscore characters).
- **Returns:** Trimmed connection name matching /^[a-zA-Z0-9_-]{1,64}$/.
- **Errors & Edge Cases:** Throws TypeError if typeof name !== 'string'; throws DatabaseError with code 'INVALID_CONNECTION_NAME' if trimmed string is empty or fails regex.

```ts
export declare function normalizeConnectionName(name?: string): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name string (defaults to 'default'). |

**Related APIs:** [`getDatabaseToken`](#getdatabasetoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken) · [`DatabaseError`](#databaseerror)

### `redactDatabaseError`

- **Import:** `import { redactDatabaseError } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Normalizes an unknown thrown value into a single redacted error message string.
- **Behavior & Lifecycle:** Extracts error.message for Error instances or objects with a string message property and runs redactDatabaseSecrets; converts numbers/booleans via String(); returns 'Unknown database error' for null, undefined, symbols, or objects without string message.
- **Returns:** Redacted error string, or 'Unknown database error' for null/undefined/unrecognized values.
- **Errors & Edge Cases:** Does not throw for standard inputs; does not guard against throwing getters on custom error objects.

```ts
export declare function redactDatabaseError(error: unknown): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `error` | Required | `unknown` | Unknown error value (Error, string, number, boolean, { message: string }, null/undefined, or other). |

**Example:**

```ts
import { redactDatabaseError } from "@rovixjs-internal/database";

const safeMessage = redactDatabaseError(new Error("connect postgres://user:pass@db:5432/app failed"));
```

**Related APIs:** [`redactDatabaseSecrets`](#redactdatabasesecrets) · [`redactDatabaseUrl`](#redactdatabaseurl) · [`DatabaseError`](#databaseerror)

### `redactDatabaseSecrets`

- **Import:** `import { redactDatabaseSecrets } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Scrubs inline URI passwords, sensitive query parameters, and key=value credential pairs from text.
- **Behavior & Lifecycle:** Applies 3 regexes in sequence: URI credentials (scheme://user:pass@host -> scheme://user:***@host), query params (?|& followed by password|pwd|secret|token|apiKey|api_key|auth|credential=), and key=value pairs (with '=' separator, not ':').
- **Returns:** Sanitized string with credentials replaced by '***', or '' if input is non-string or empty.
- **Errors & Edge Cases:** Never throws; returns '' for non-string inputs.

```ts
export declare function redactDatabaseSecrets(text: string): string;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `text` | Required | `string` | Input string potentially containing database connection strings or secrets. |

**Example:**

```ts
import { redactDatabaseSecrets } from "@rovixjs-internal/database";

console.log(redactDatabaseSecrets("postgresql://alice:s3cr3t@db.local:5432/app"));
```

**Related APIs:** [`redactDatabaseUrl`](#redactdatabaseurl) · [`redactDatabaseError`](#redactdatabaseerror) · [`DatabaseError`](#databaseerror)

### `redactDatabaseUrl`

- **Import:** `import { redactDatabaseUrl } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Optional-safe wrapper around redactDatabaseSecrets for database connection URLs.
- **Behavior & Lifecycle:** Preserves undefined while delegating string values directly to redactDatabaseSecrets.
- **Returns:** undefined when url is undefined; otherwise the redacted URL string.
- **Errors & Edge Cases:** Never throws.

```ts
export declare function redactDatabaseUrl(url: string | undefined): string | undefined;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `url` | Required | `string \| undefined` | Connection URL string or undefined. |

**Example:**

```ts
import { redactDatabaseUrl } from "@rovixjs-internal/database";

const safe = redactDatabaseUrl("postgresql://admin:s3cret@localhost:5432/app");
```

**Related APIs:** [`redactDatabaseSecrets`](#redactdatabasesecrets) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)

### `registerDatabaseConnection`

- **Import:** `import { registerDatabaseConnection } from "@rovixjs-internal/database";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Imperatively connects a DatabaseAdapter and registers its close() hook with a Core resource cleanup callback.
- **Behavior & Lifecycle:** Calls adapter.connect({ ...options.options, name: connectionName }) and registers { name: 'db:<connectionName>', dispose: (signal) => connection.close(signal) } with options.registerResource. When optional startup fails, returns createUnavailableConnection without calling registerResource.
- **Returns:** Promise resolving to DatabaseConnection<TClient> (or an unavailable placeholder connection when optional is true).
- **Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; throws DatabaseInitializationError with redacted cause if connect() fails and optional is false.

```ts
export declare function registerDatabaseConnection<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: RegisterDatabaseConnectionOptions<TClient, TOptions>): Promise<DatabaseConnection<TClient>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `RegisterDatabaseConnectionOptions<TClient, TOptions>` | RegisterDatabaseConnectionOptions providing adapter, options, registerResource callback, optional name, and optional flag. |

**Related APIs:** [`RegisterDatabaseConnectionOptions`](#registerdatabaseconnectionoptions) · [`createUnavailableConnection`](#createunavailableconnection) · [`DatabaseInitializationError`](#databaseinitializationerror)

### `RegisterDatabaseConnectionOptions`

- **Import:** `import type { RegisterDatabaseConnectionOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration interface for imperative registerDatabaseConnection().
- **Behavior & Lifecycle:** Accepts adapter, options, registerResource callback, optional name, and optional degraded-startup flag.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface RegisterDatabaseConnectionOptions<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> {
    readonly adapter: DatabaseAdapter<TClient, TOptions>;
    readonly name?: string | undefined;
    readonly optional?: boolean | undefined;
    readonly options: TOptions;
    readonly registerResource: (resource: {
        readonly dispose: (signal: AbortSignal) => Promise<void> | void;
        readonly name: string;
    }) => void;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `adapter` | Required | `DatabaseAdapter<TClient, TOptions>` | DatabaseAdapter used to open the managed connection. |
| `name` | Optional | `string \| undefined` | Optional connection name override. |
| `optional` | Optional | `boolean \| undefined` | Allows degraded placeholder connection on startup error when true. |
| `options` | Required | `TOptions` | Connection options passed to adapter.connect(). |
| `registerResource` | Required | `(resource: { readonly dispose: (signal: AbortSignal) => Promise<void> \| void; readonly name: string; }) => void` | Lifecycle hook callback accepting the connection's close disposer. |

**Related APIs:** [`registerDatabaseConnection`](#registerdatabaseconnection) · [`DatabaseAdapter`](#databaseadapter)

### `TransactionOptions`

- **Import:** `import type { TransactionOptions } from "@rovixjs-internal/database";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options contract for executing a database transaction.
- **Behavior & Lifecycle:** Accepts optional isolationLevel, maxWaitMs, readOnly, and timeoutMs.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface TransactionOptions {
    readonly isolationLevel?: IsolationLevel | undefined;
    readonly maxWaitMs?: number | undefined;
    readonly readOnly?: boolean | undefined;
    readonly timeoutMs?: number | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `isolationLevel` | Optional | `IsolationLevel \| undefined` | Requested SQL isolation level (read uncommitted \| read committed \| repeatable read \| serializable). |
| `maxWaitMs` | Optional | `number \| undefined` | Maximum wait time in milliseconds to acquire a transaction connection. |
| `readOnly` | Optional | `boolean \| undefined` | Requests a read-only transaction when supported by the underlying engine. |
| `timeoutMs` | Optional | `number \| undefined` | Maximum transaction execution duration in milliseconds. |

**Related APIs:** [`IsolationLevel`](#isolationlevel) · [`DatabaseTransactional`](#databasetransactional) · [`DatabaseTransactionContext`](#databasetransactioncontext)

---

## `@rovixjs-internal/db-drizzle`

Drizzle ORM lifecycle adapter, connection pools, and transaction integration. Total AST-verified exports: **15** (**15** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`createDrizzleAdapter`](#createdrizzleadapter) | `function` | Public | Creates a frozen DatabaseAdapter that manages Drizzle instance resolution, driver pool closing, and SQL health pings. |
| [`createDrizzleFeature`](#createdrizzlefeature) | `function` | Public | Builds a Core FeatureDefinition that wires a Drizzle adapter into DI with optional degraded-client fallback. |
| [`createUnavailableDrizzleClient`](#createunavailabledrizzleclient) | `function` | Internal / Plumbing | Creates a Proxy placeholder representing an unavailable Drizzle client when an optional connection fails startup. |
| [`defineDrizzleFeature`](#definedrizzlefeature) | `const` | Public | Reference alias for createDrizzleFeature matching Core's define* feature naming convention. |
| [`DrizzleAdapterOptions`](#drizzleadapteroptions) | `interface` | Public | Configuration interface for createDrizzleAdapter(). |
| [`DrizzleConnectionOptions`](#drizzleconnectionoptions) | `interface` | Public | Connection options passed when connecting a Drizzle adapter or initializing a Drizzle feature. |
| [`DrizzleDatabaseFactory`](#drizzledatabasefactory) | `type` | Public | Sync or async factory function creating a Drizzle database instance or descriptor from DrizzleConnectionOptions. |
| [`DrizzleDatabaseLike`](#drizzledatabaselike) | `interface` | Public | Structural interface representing a native Drizzle ORM database instance without importing drizzle-orm types. |
| [`DrizzleFeatureOptions`](#drizzlefeatureoptions) | `interface` | Public | Configuration options for createDrizzleFeature() and defineDrizzleFeature(). |
| [`DrizzleInstanceDescriptor`](#drizzleinstancedescriptor) | `interface` | Public | Descriptor object pairing a Drizzle database instance with its underlying driver client and close callback. |
| [`DrizzleSource`](#drizzlesource) | `type` | Public | Union of accepted Drizzle sources: raw instance, DrizzleInstanceDescriptor, or DrizzleDatabaseFactory. |
| [`getDrizzleClient`](#getdrizzleclient) | `function` | Public | Resolves a Drizzle database client from a Core DI Container and verifies it is not an unavailable fallback proxy. |
| [`getDrizzleConnectionToken`](#getdrizzleconnectiontoken) | `function` | Public | Returns the shared memoized DI Token for a named Drizzle DatabaseConnection. |
| [`getDrizzleToken`](#getdrizzletoken) | `function` | Public | Returns the shared memoized DI Token for a named Drizzle database client. |
| [`isDrizzleClientAvailable`](#isdrizzleclientavailable) | `function` | Public | Type/availability guard checking whether a resolved Drizzle client is usable rather than nullish or an unavailable proxy. |

### `createDrizzleAdapter`

- **Import:** `import { createDrizzleAdapter } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a frozen DatabaseAdapter that manages Drizzle instance resolution, driver pool closing, and SQL health pings.
- **Behavior & Lifecycle:** Resolves factory/descriptor/instance sources. On close, prefers explicit close hook, else inspects client/$client/_.client/session.client/db for end(), close(), or destroy(), racing with signal and falling back to destroy() if signal aborts. On ping, uses custom ping if it returns an object with 'status', else dynamically tries import('drizzle-orm') for sql.raw('SELECT 1') / sql`SELECT 1` (silently falling back to 'SELECT 1' if drizzle-orm is absent), then tries db.execute(), db.run(sqlQuery), or raw driver query()/execute()/unsafe()/callable-template/exec()/prepare().
- **Returns:** Frozen DatabaseAdapter<TDatabase, DrizzleConnectionOptions>.
- **Errors & Edge Cases:** Throws DatabaseConnectionError if signal is already aborted or if source factory throws/rejects; ping/close errors are normalized by createDatabaseConnection (unhealthy / DatabaseDisposalError).

```ts
export declare function createDrizzleAdapter<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(adapterOptions: DrizzleAdapterOptions<TDatabase>): DatabaseAdapter<TDatabase, DrizzleConnectionOptions>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `adapterOptions` | Required | `DrizzleAdapterOptions<TDatabase>` | DrizzleAdapterOptions specifying db source and optional client, close, ping, kind ('sql'), and name ('drizzle'). |

**Example:**

```ts
import { createDrizzleAdapter } from "@rovixjs-internal/db-drizzle";

const adapter = createDrizzleAdapter({
  name: "default",
  db: () => ({ execute: async () => ({ rows: [] }), close: async () => undefined }),
});
```

**Related APIs:** [`DrizzleAdapterOptions`](#drizzleadapteroptions) · [`createDrizzleFeature`](#createdrizzlefeature) · [`createDatabaseConnection`](#createdatabaseconnection)

### `createDrizzleFeature`

- **Import:** `import { createDrizzleFeature } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a Core FeatureDefinition that wires a Drizzle adapter into DI with optional degraded-client fallback.
- **Behavior & Lifecycle:** Registers singleton connectionProvider (with dispose calling conn.close(signal)) and singleton clientProvider. When optional is true and connect() fails, connectionProvider returns createUnavailableConnection and clientProvider returns createUnavailableDrizzleClient(connectionName, connectionError).
- **Returns:** FeatureDefinition named 'database:<connectionName>' exporting clientToken and connectionToken.
- **Errors & Edge Cases:** Throws synchronously on invalid connection name; throws DatabaseInitializationError with redacted cause when connect() fails and optional is false.

```ts
export declare function createDrizzleFeature<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(options: DrizzleFeatureOptions<TDatabase>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `DrizzleFeatureOptions<TDatabase>` | DrizzleFeatureOptions configuring db source, optional name, optional flag, global (default true), options, and custom tokens. |

**Example:**

```ts
import { createDrizzleFeature, getDrizzleClient } from "@rovixjs-internal/db-drizzle";
import { createApplication } from "@rovixjs-internal/core";

const fakeDb = { async execute() { return []; } };
const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [createDrizzleFeature({ db: fakeDb, name: "primary", close: async () => {} })],
});
await app.initialize();
const db = getDrizzleClient(app.container!, "primary");
void db;
await app.shutdown();
```

**Related APIs:** [`defineDrizzleFeature`](#definedrizzlefeature) · [`createDrizzleAdapter`](#createdrizzleadapter) · [`createUnavailableDrizzleClient`](#createunavailabledrizzleclient)

### `createUnavailableDrizzleClient`

- **Import:** `import { createUnavailableDrizzleClient } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Creates a Proxy placeholder representing an unavailable Drizzle client when an optional connection fails startup.
- **Behavior & Lifecycle:** Returns undefined for Promise traps ('then', 'catch', 'finally') and unknown symbols, true for the unavailable symbol, string label on toString(), and { name, unavailable: true } on toJSON().
- **Returns:** Callable Proxy tagged with Symbol.for('rovix.drizzle.unavailable') = true.
- **Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on function invocation (apply) or any other property access.

```ts
export declare function createUnavailableDrizzleClient(name: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Connection name included in error messages and JSON metadata. |
| `cause` | Optional | `unknown` | Optional initialization error redacted into thrown DatabaseConnectionError messages. |

**Related APIs:** [`isDrizzleClientAvailable`](#isdrizzleclientavailable) · [`getDrizzleClient`](#getdrizzleclient) · [`createDrizzleFeature`](#createdrizzlefeature)

### `defineDrizzleFeature`

- **Import:** `import { defineDrizzleFeature } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reference alias for createDrizzleFeature matching Core's define* feature naming convention.
- **Behavior & Lifecycle:** Identical runtime reference to createDrizzleFeature.
- **Returns:** FeatureDefinition for the Drizzle connection.
- **Errors & Edge Cases:** Identical to createDrizzleFeature.

```ts
export declare const defineDrizzleFeature: typeof createDrizzleFeature;
```

**Related APIs:** [`createDrizzleFeature`](#createdrizzlefeature) · [`DrizzleFeatureOptions`](#drizzlefeatureoptions)

### `DrizzleAdapterOptions`

- **Import:** `import type { DrizzleAdapterOptions } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration interface for createDrizzleAdapter().
- **Behavior & Lifecycle:** Accepts db (DrizzleSource), optional raw driver client, close hook, custom ping hook, kind (defaults 'sql'), and name (defaults 'drizzle').
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DrizzleAdapterOptions<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {
    readonly client?: unknown;
    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;
    readonly db: DrizzleSource<TDatabase>;
    readonly kind?: DatabaseKind | undefined;
    readonly name?: string | undefined;
    readonly ping?: ((db: TDatabase, signal?: AbortSignal) => unknown) | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Optional | `unknown` | Optional underlying SQL driver pool (used for auto-cleanup if descriptor omits close). |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` | Explicit pool teardown callback invoked at application shutdown. |
| `db` | Required | `DrizzleSource<TDatabase>` | Drizzle database instance, DrizzleInstanceDescriptor Descriptor, or lazy factory function. |
| `kind` | Optional | `DatabaseKind \| undefined` | Custom DatabaseKind override (default "drizzle"). |
| `name` | Optional | `string \| undefined` | Logical connection name (default "default"). |
| `ping` | Optional | `((db: TDatabase, signal?: AbortSignal) => unknown) \| undefined` | Custom readiness probe executed against the resolved Drizzle instance. |

**Related APIs:** [`createDrizzleAdapter`](#createdrizzleadapter) · [`DrizzleSource`](#drizzlesource) · [`DrizzleFeatureOptions`](#drizzlefeatureoptions)

### `DrizzleConnectionOptions`

- **Import:** `import type { DrizzleConnectionOptions } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Connection options passed when connecting a Drizzle adapter or initializing a Drizzle feature.
- **Behavior & Lifecycle:** Extends DatabaseConnectionOptions with datasourceUrl, driver options map, and schema.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DrizzleConnectionOptions extends DatabaseConnectionOptions {
    readonly datasourceUrl?: string | undefined;
    readonly options?: Readonly<Record<string, unknown>> | undefined;
    readonly schema?: unknown;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `datasourceUrl` | Optional | `string \| undefined` | Optional connection URL string passed through connection options cleanly. |
| `options` | Optional | `Readonly<Record<string, unknown>> \| undefined` | Arbitrary adapter/pool configuration metadata. |
| `schema` | Optional | `unknown` | Optional Drizzle schema module object used when constructing Drizzle instances. |

**Related APIs:** [`DrizzleAdapterOptions`](#drizzleadapteroptions) · [`DrizzleDatabaseFactory`](#drizzledatabasefactory) · [`DrizzleFeatureOptions`](#drizzlefeatureoptions)

### `DrizzleDatabaseFactory`

- **Import:** `import type { DrizzleDatabaseFactory } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Sync or async factory function creating a Drizzle database instance or descriptor from DrizzleConnectionOptions.
- **Behavior & Lifecycle:** Allows lazily constructing driver pools and attaching explicit close handlers alongside the Drizzle instance.
- **Returns:** TDatabase or DrizzleInstanceDescriptor<TDatabase> (or a Promise resolving to either).
- **Errors & Edge Cases:** Any thrown/rejected error is caught by createDrizzleAdapter and wrapped in DatabaseConnectionError.

```ts
export type DrizzleDatabaseFactory<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = (options?: DrizzleConnectionOptions) => Promise<TDatabase | DrizzleInstanceDescriptor<TDatabase>> | TDatabase | DrizzleInstanceDescriptor<TDatabase>;
```

**Related APIs:** [`DrizzleInstanceDescriptor`](#drizzleinstancedescriptor) · [`DrizzleSource`](#drizzlesource) · [`createDrizzleAdapter`](#createdrizzleadapter)

### `DrizzleDatabaseLike`

- **Import:** `import type { DrizzleDatabaseLike } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structural interface representing a native Drizzle ORM database instance without importing drizzle-orm types.
- **Behavior & Lifecycle:** Optionally exposes $client, execute(query), and transaction(...args).
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DrizzleDatabaseLike {
    readonly $client?: unknown;
    execute?(query: unknown): Promise<unknown>;
    transaction?(...args: readonly unknown[]): Promise<unknown>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `$client` | Optional | `unknown` | Optional reference to underlying database driver pool exposed by Drizzle. |
| `execute` | Optional | `(query: unknown) => Promise<unknown>` | Optional raw SQL execution method used for default readiness probes. |
| `transaction` | Optional | `(...args: readonly unknown[]) => Promise<unknown>` | Optional Drizzle transaction helper method. |

**Related APIs:** [`DrizzleSource`](#drizzlesource) · [`createDrizzleAdapter`](#createdrizzleadapter) · [`getDrizzleClient`](#getdrizzleclient)

### `DrizzleFeatureOptions`

- **Import:** `import type { DrizzleFeatureOptions } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for createDrizzleFeature() and defineDrizzleFeature().
- **Behavior & Lifecycle:** Combines DrizzleAdapterOptions fields with feature DI settings (global default true, optional, options, token, connectionToken).
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DrizzleFeatureOptions<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {
    readonly client?: unknown;
    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;
    readonly connectionToken?: Token<DatabaseConnection<TDatabase>> | undefined;
    readonly db: DrizzleSource<TDatabase>;
    readonly global?: boolean | undefined;
    readonly kind?: DatabaseKind | undefined;
    readonly name?: string | undefined;
    readonly optional?: boolean | undefined;
    readonly options?: DrizzleConnectionOptions | undefined;
    readonly ping?: ((db: TDatabase, signal?: AbortSignal) => unknown) | undefined;
    readonly token?: Token<TDatabase> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Optional | `unknown` | Optional underlying pool/driver reference for cleanup. |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` | Teardown callback executed when shutting down the Drizzle pool. |
| `connectionToken` | Optional | `Token<DatabaseConnection<TDatabase>> \| undefined` | Optional explicit DI token binding the full DatabaseConnection. |
| `db` | Required | `DrizzleSource<TDatabase>` | Drizzle client instance, factory, or { db, client?, close? } descriptor. |
| `global` | Optional | `boolean \| undefined` | Exposes Drizzle tokens globally to all features when true (default true). |
| `kind` | Optional | `DatabaseKind \| undefined` | Optional DatabaseKind override. |
| `name` | Optional | `string \| undefined` | Logical connection name (default "default"). |
| `optional` | Optional | `boolean \| undefined` | Allows startup with a degraded proxy when Drizzle connection fails. |
| `options` | Optional | `DrizzleConnectionOptions \| undefined` | Optional DrizzleConnectionOptions forwarded during initialization. |
| `ping` | Optional | `((db: TDatabase, signal?: AbortSignal) => unknown) \| undefined` | Optional readiness probe callback. |
| `token` | Optional | `Token<TDatabase> \| undefined` | Optional explicit DI token overriding getDrizzleToken(name). |

**Related APIs:** [`createDrizzleFeature`](#createdrizzlefeature) · [`defineDrizzleFeature`](#definedrizzlefeature) · [`DrizzleAdapterOptions`](#drizzleadapteroptions)

### `DrizzleInstanceDescriptor`

- **Import:** `import type { DrizzleInstanceDescriptor } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Descriptor object pairing a Drizzle database instance with its underlying driver client and close callback.
- **Behavior & Lifecycle:** Exposes db plus optional client and close(signal?) overrides used by createDrizzleAdapter teardown and ping fallback.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface DrizzleInstanceDescriptor<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {
    readonly client?: unknown;
    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;
    readonly db: TDatabase;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Optional | `unknown` | Optional underlying driver pool handle associated with db. |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` | Cleanup function closing the underlying connection pool cleanly. |
| `db` | Required | `TDatabase` | Constructed Drizzle ORM database instance. |

**Related APIs:** [`DrizzleDatabaseFactory`](#drizzledatabasefactory) · [`DrizzleSource`](#drizzlesource) · [`createDrizzleAdapter`](#createdrizzleadapter)

### `DrizzleSource`

- **Import:** `import type { DrizzleSource } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of accepted Drizzle sources: raw instance, DrizzleInstanceDescriptor, or DrizzleDatabaseFactory.
- **Behavior & Lifecycle:** Resolved uniformly by createDrizzleAdapter during connect().
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type DrizzleSource<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = TDatabase | DrizzleInstanceDescriptor<TDatabase> | DrizzleDatabaseFactory<TDatabase>;
```

**Related APIs:** [`DrizzleDatabaseLike`](#drizzledatabaselike) · [`DrizzleInstanceDescriptor`](#drizzleinstancedescriptor) · [`DrizzleDatabaseFactory`](#drizzledatabasefactory)

### `getDrizzleClient`

- **Import:** `import { getDrizzleClient } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolves a Drizzle database client from a Core DI Container and verifies it is not an unavailable fallback proxy.
- **Behavior & Lifecycle:** Looks up getDrizzleToken<TDatabase>(name) via container.get(token) and checks isDrizzleClientAvailable(client).
- **Returns:** Resolved live TDatabase instance.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; propagates container.get() missing-provider errors; throws DatabaseConnectionError if client is null/undefined or an unavailable proxy.

```ts
export declare function getDrizzleClient<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(container: Container, name?: string): TDatabase;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `container` | Required | `Container` | Core DI Container to resolve the client token from. |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Example:**

```ts
import { getDrizzleClient, type DrizzleDatabaseLike } from "@rovixjs-internal/db-drizzle";
import type { Container } from "@rovixjs-internal/core";

function resolveDb(container: Container) {
  return getDrizzleClient<DrizzleDatabaseLike>(container, "default");
}
```

**Related APIs:** [`isDrizzleClientAvailable`](#isdrizzleclientavailable) · [`getDrizzleToken`](#getdrizzletoken) · [`createUnavailableDrizzleClient`](#createunavailabledrizzleclient)

### `getDrizzleConnectionToken`

- **Import:** `import { getDrizzleConnectionToken } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the shared memoized DI Token for a named Drizzle DatabaseConnection.
- **Behavior & Lifecycle:** Delegates directly to getDatabaseConnectionToken<TDatabase>(name).
- **Returns:** Token<DatabaseConnection<TDatabase>> from @rovixjs-internal/database cache.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName.

```ts
export declare function getDrizzleConnectionToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<DatabaseConnection<TDatabase>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Related APIs:** [`getDrizzleToken`](#getdrizzletoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken)

### `getDrizzleToken`

- **Import:** `import { getDrizzleToken } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the shared memoized DI Token for a named Drizzle database client.
- **Behavior & Lifecycle:** Delegates directly to getDatabaseToken<TDatabase>(name).
- **Returns:** Token<TDatabase> from @rovixjs-internal/database cache.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName.

```ts
export declare function getDrizzleToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<TDatabase>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Example:**

```ts
import { getDrizzleToken, type DrizzleDatabaseLike } from "@rovixjs-internal/db-drizzle";

const DRIZZLE_DB = getDrizzleToken<DrizzleDatabaseLike>("default");
```

**Related APIs:** [`getDrizzleConnectionToken`](#getdrizzleconnectiontoken) · [`getDatabaseToken`](#getdatabasetoken) · [`getDrizzleClient`](#getdrizzleclient)

### `isDrizzleClientAvailable`

- **Import:** `import { isDrizzleClientAvailable } from "@rovixjs-internal/db-drizzle";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Type/availability guard checking whether a resolved Drizzle client is usable rather than nullish or an unavailable proxy.
- **Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailableDrizzleClient do not throw.
- **Returns:** false if client is null, undefined, or tagged with Symbol.for('rovix.drizzle.unavailable') === true; otherwise true.
- **Errors & Edge Cases:** Never throws for plain objects or createUnavailableDrizzleClient proxies.

```ts
export declare function isDrizzleClientAvailable(client: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Required | `unknown` | Resolved Drizzle client value to inspect. |

**Example:**

```ts
import { isDrizzleClientAvailable } from "@rovixjs-internal/db-drizzle";

const ready = isDrizzleClientAvailable({ execute: async () => [] });
```

**Related APIs:** [`createUnavailableDrizzleClient`](#createunavailabledrizzleclient) · [`getDrizzleClient`](#getdrizzleclient)

---

## `@rovixjs-internal/db-prisma`

Prisma client lifecycle adapter, interactive transactions, and feature bindings. Total AST-verified exports: **15** (**15** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`createPrismaAdapter`](#createprismaadapter) | `function` | Public | Creates a frozen DatabaseAdapter managing Prisma client instantiation, $connect(), health pings, and $disconnect(). |
| [`createPrismaFeature`](#createprismafeature) | `function` | Public | Builds a Core FeatureDefinition wiring Prisma connection and client providers into DI with optional fallback. |
| [`createUnavailablePrismaClient`](#createunavailableprismaclient) | `function` | Internal / Plumbing | Creates a Proxy placeholder representing an unavailable Prisma client when an optional connection fails startup. |
| [`definePrismaFeature`](#defineprismafeature) | `const` | Public | Reference alias for createPrismaFeature matching Core's define* naming convention. |
| [`getPrismaClient`](#getprismaclient) | `function` | Public | Resolves a Prisma client from a Core DI Container and ensures it is not an unavailable fallback proxy. |
| [`getPrismaConnectionToken`](#getprismaconnectiontoken) | `function` | Public | Returns the shared memoized DI Token for a named Prisma DatabaseConnection. |
| [`getPrismaToken`](#getprismatoken) | `function` | Public | Returns the shared memoized DI Token for a named Prisma client. |
| [`isPrismaClientAvailable`](#isprismaclientavailable) | `function` | Public | Checks whether a resolved Prisma client is usable rather than nullish or an unavailable proxy. |
| [`PrismaAdapterOptions`](#prismaadapteroptions) | `interface` | Public | Configuration options for createPrismaAdapter(). |
| [`PrismaClientConstructor`](#prismaclientconstructor) | `type` | Public | Constructor signature compatible with PrismaClient classes. |
| [`PrismaClientFactory`](#prismaclientfactory) | `type` | Public | Sync or async factory function signature returning a PrismaClientLike instance. |
| [`PrismaClientLike`](#prismaclientlike) | `interface` | Public | Structural interface matching @prisma/client without requiring it as a hard runtime dependency. |
| [`PrismaClientSource`](#prismaclientsource) | `type` | Public | Union of accepted Prisma client inputs: instance, constructor class, or factory function. |
| [`PrismaConnectionOptions`](#prismaconnectionoptions) | `interface` | Public | Connection configuration options passed to Prisma client constructors/factories and adapter.connect(). |
| [`PrismaFeatureOptions`](#prismafeatureoptions) | `interface` | Public | Configuration options for createPrismaFeature() and definePrismaFeature(). |

### `createPrismaAdapter`

- **Import:** `import { createPrismaAdapter } from "@rovixjs-internal/db-prisma";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a frozen DatabaseAdapter managing Prisma client instantiation, $connect(), health pings, and $disconnect().
- **Behavior & Lifecycle:** Does not import @prisma/client; constructs/calls source using merged { datasourceUrl, log, ...options } (url takes precedence over datasourceUrl; falls back to new Constructor if factory call throws), then awaits client.$connect() raced with signal. close() calls client.$disconnect() raced with signal. ping() runs custom ping (if returning object with 'status'), else for kind==='mongodb' tries $runCommandRaw({ ping: 1 }), else tries $queryRawUnsafe('SELECT 1'), $runCommandRaw({ ping: 1 }), or $connect().
- **Returns:** Frozen DatabaseAdapter<TClient, PrismaConnectionOptions>.
- **Errors & Edge Cases:** Throws DatabaseConnectionError on aborted connect signal, client resolution failure, or $connect() failure (all messages redacted via redactDatabaseError); ping/close failures are normalized by createDatabaseConnection.

```ts
export declare function createPrismaAdapter<TClient extends PrismaClientLike = PrismaClientLike>(adapterOptions: PrismaAdapterOptions<TClient>): DatabaseAdapter<TClient, PrismaConnectionOptions>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `adapterOptions` | Required | `PrismaAdapterOptions<TClient>` | PrismaAdapterOptions providing client source and optional kind ('sql'), name ('prisma'), and ping callback. |

**Example:**

```ts
import { createPrismaAdapter } from "@rovixjs-internal/db-prisma";

const adapter = createPrismaAdapter({
  name: "default",
  client: () => ({ $connect: async () => {}, $disconnect: async () => {} }),
});
```

**Related APIs:** [`PrismaAdapterOptions`](#prismaadapteroptions) · [`createPrismaFeature`](#createprismafeature) · [`createDatabaseConnection`](#createdatabaseconnection)

### `createPrismaFeature`

- **Import:** `import { createPrismaFeature } from "@rovixjs-internal/db-prisma";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a Core FeatureDefinition wiring Prisma connection and client providers into DI with optional fallback.
- **Behavior & Lifecycle:** Registers singleton connectionProvider (dispose calls conn.close(signal)) and clientProvider. On optional connect failure, stores createUnavailableConnection and resolves clientToken to createUnavailablePrismaClient(connectionName, connectionError).
- **Returns:** FeatureDefinition named 'database:<connectionName>' exporting clientToken and connectionToken.
- **Errors & Edge Cases:** Throws synchronously on invalid connection name; throws DatabaseInitializationError with redacted cause on non-optional startup failure.

```ts
export declare function createPrismaFeature<TClient extends PrismaClientLike = PrismaClientLike>(options: PrismaFeatureOptions<TClient>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `PrismaFeatureOptions<TClient>` | PrismaFeatureOptions specifying client source, optional name, optional flag, global (default true), options, and custom tokens. |

**Example:**

```ts
import { createPrismaFeature, getPrismaClient } from "@rovixjs-internal/db-prisma";
import { createApplication } from "@rovixjs-internal/core";

const mockPrisma = { async $connect() {}, async $disconnect() {}, async $queryRawUnsafe() { return [1]; } };
const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [createPrismaFeature({ client: mockPrisma, name: "primary" })],
});
await app.initialize();
const client = getPrismaClient(app.container!, "primary");
void client;
await app.shutdown();
```

**Related APIs:** [`definePrismaFeature`](#defineprismafeature) · [`createPrismaAdapter`](#createprismaadapter) · [`createUnavailablePrismaClient`](#createunavailableprismaclient)

### `createUnavailablePrismaClient`

- **Import:** `import { createUnavailablePrismaClient } from "@rovixjs-internal/db-prisma";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Creates a Proxy placeholder representing an unavailable Prisma client when an optional connection fails startup.
- **Behavior & Lifecycle:** Returns undefined for Promise traps ('then', 'catch', 'finally') and unknown symbols, true for the unavailable symbol, string label on toString(), and { name, unavailable: true } on toJSON(). Unlike Drizzle/Mongoose proxies, the target is a plain object rather than a function.
- **Returns:** Plain-object Proxy tagged with Symbol.for('rovix.prisma.unavailable') = true.
- **Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on accessing any other property (e.g. model delegates, $queryRawUnsafe).

```ts
export declare function createUnavailablePrismaClient(name: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Connection name included in error messages and JSON metadata. |
| `cause` | Optional | `unknown` | Optional initialization error redacted into thrown DatabaseConnectionError messages. |

**Related APIs:** [`isPrismaClientAvailable`](#isprismaclientavailable) · [`getPrismaClient`](#getprismaclient) · [`createPrismaFeature`](#createprismafeature)

### `definePrismaFeature`

- **Import:** `import { definePrismaFeature } from "@rovixjs-internal/db-prisma";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reference alias for createPrismaFeature matching Core's define* naming convention.
- **Behavior & Lifecycle:** Identical runtime reference to createPrismaFeature.
- **Returns:** FeatureDefinition for the Prisma connection.
- **Errors & Edge Cases:** Identical to createPrismaFeature.

```ts
export declare const definePrismaFeature: typeof createPrismaFeature;
```

**Related APIs:** [`createPrismaFeature`](#createprismafeature) · [`PrismaFeatureOptions`](#prismafeatureoptions)

### `getPrismaClient`

- **Import:** `import { getPrismaClient } from "@rovixjs-internal/db-prisma";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolves a Prisma client from a Core DI Container and ensures it is not an unavailable fallback proxy.
- **Behavior & Lifecycle:** Resolves getPrismaToken<TClient>(name) via container.get(token) and guards with isPrismaClientAvailable(client).
- **Returns:** Resolved live TClient instance.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; propagates missing-provider error from container.get(); throws DatabaseConnectionError if client is nullish or unavailable.

```ts
export declare function getPrismaClient<TClient extends PrismaClientLike = PrismaClientLike>(container: Container, name?: string): TClient;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `container` | Required | `Container` | Core DI Container to resolve the client token from. |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Example:**

```ts
import { getPrismaClient, type PrismaClientLike } from "@rovixjs-internal/db-prisma";
import type { Container } from "@rovixjs-internal/core";

function resolvePrisma(container: Container) {
  return getPrismaClient<PrismaClientLike>(container, "default");
}
```

**Related APIs:** [`isPrismaClientAvailable`](#isprismaclientavailable) · [`getPrismaToken`](#getprismatoken) · [`createUnavailablePrismaClient`](#createunavailableprismaclient)

### `getPrismaConnectionToken`

- **Import:** `import { getPrismaConnectionToken } from "@rovixjs-internal/db-prisma";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the shared memoized DI Token for a named Prisma DatabaseConnection.
- **Behavior & Lifecycle:** Delegates directly to getDatabaseConnectionToken<TClient>(name).
- **Returns:** Token<DatabaseConnection<TClient>> from @rovixjs-internal/database cache.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName.

```ts
export declare function getPrismaConnectionToken<TClient = PrismaClientLike>(name?: string): Token<DatabaseConnection<TClient>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Related APIs:** [`getPrismaToken`](#getprismatoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken)

### `getPrismaToken`

- **Import:** `import { getPrismaToken } from "@rovixjs-internal/db-prisma";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the shared memoized DI Token for a named Prisma client.
- **Behavior & Lifecycle:** Delegates directly to getDatabaseToken<TClient>(name).
- **Returns:** Token<TClient> from @rovixjs-internal/database cache.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName.

```ts
export declare function getPrismaToken<TClient = PrismaClientLike>(name?: string): Token<TClient>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Example:**

```ts
import { getPrismaToken, type PrismaClientLike } from "@rovixjs-internal/db-prisma";

const prismaToken = getPrismaToken<PrismaClientLike>("default");
```

**Related APIs:** [`getPrismaConnectionToken`](#getprismaconnectiontoken) · [`getDatabaseToken`](#getdatabasetoken) · [`getPrismaClient`](#getprismaclient)

### `isPrismaClientAvailable`

- **Import:** `import { isPrismaClientAvailable } from "@rovixjs-internal/db-prisma";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a resolved Prisma client is usable rather than nullish or an unavailable proxy.
- **Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailablePrismaClient do not throw.
- **Returns:** false if client is null, undefined, or tagged with Symbol.for('rovix.prisma.unavailable') === true; otherwise true.
- **Errors & Edge Cases:** Never throws for standard objects or createUnavailablePrismaClient proxies.

```ts
export declare function isPrismaClientAvailable(client: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Required | `unknown` | Resolved Prisma client value to inspect. |

**Example:**

```ts
import { isPrismaClientAvailable } from "@rovixjs-internal/db-prisma";

const ok = isPrismaClientAvailable({ $connect: async () => {}, $disconnect: async () => {} });
```

**Related APIs:** [`createUnavailablePrismaClient`](#createunavailableprismaclient) · [`getPrismaClient`](#getprismaclient)

### `PrismaAdapterOptions`

- **Import:** `import type { PrismaAdapterOptions } from "@rovixjs-internal/db-prisma";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for createPrismaAdapter().
- **Behavior & Lifecycle:** Accepts client (PrismaClientSource), optional kind (defaults 'sql'), optional name (defaults 'prisma'), and optional ping callback.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface PrismaAdapterOptions<TClient extends PrismaClientLike = PrismaClientLike> {
    readonly client: PrismaClientSource<TClient>;
    readonly kind?: DatabaseKind | undefined;
    readonly name?: string | undefined;
    readonly ping?: ((client: TClient, signal?: AbortSignal) => unknown) | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Required | `PrismaClientSource<TClient>` | PrismaClient instance or factory callback (optionally receiving PrismaConnectionOptions). |
| `kind` | Optional | `DatabaseKind \| undefined` | Custom DatabaseKind override (default "prisma"). |
| `name` | Optional | `string \| undefined` | Logical connection name (default "default"). |
| `ping` | Optional | `((client: TClient, signal?: AbortSignal) => unknown) \| undefined` | Custom readiness probe function replacing default $queryRawUnsafe SELECT 1 / $runCommandRaw. |

**Related APIs:** [`createPrismaAdapter`](#createprismaadapter) · [`PrismaClientSource`](#prismaclientsource) · [`PrismaFeatureOptions`](#prismafeatureoptions)

### `PrismaClientConstructor`

- **Import:** `import type { PrismaClientConstructor } from "@rovixjs-internal/db-prisma";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Constructor signature compatible with PrismaClient classes.
- **Behavior & Lifecycle:** Detected by createPrismaAdapter when prototype.$connect is a function or when calling without 'new' throws.
- **Returns:** A TClient instance matching PrismaClientLike.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type PrismaClientConstructor<TClient extends PrismaClientLike = PrismaClientLike> = new (options?: Record<string, unknown>) => TClient;
```

**Related APIs:** [`PrismaClientSource`](#prismaclientsource) · [`PrismaClientFactory`](#prismaclientfactory) · [`createPrismaAdapter`](#createprismaadapter)

### `PrismaClientFactory`

- **Import:** `import type { PrismaClientFactory } from "@rovixjs-internal/db-prisma";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Sync or async factory function signature returning a PrismaClientLike instance.
- **Behavior & Lifecycle:** Invoked by createPrismaAdapter during connect() when source is a non-constructor function.
- **Returns:** TClient or Promise<TClient>.
- **Errors & Edge Cases:** Thrown/rejected errors are wrapped in DatabaseConnectionError.

```ts
export type PrismaClientFactory<TClient extends PrismaClientLike = PrismaClientLike> = (options?: Record<string, unknown>) => Promise<TClient> | TClient;
```

**Related APIs:** [`PrismaClientSource`](#prismaclientsource) · [`PrismaClientConstructor`](#prismaclientconstructor) · [`createPrismaAdapter`](#createprismaadapter)

### `PrismaClientLike`

- **Import:** `import type { PrismaClientLike } from "@rovixjs-internal/db-prisma";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structural interface matching @prisma/client without requiring it as a hard runtime dependency.
- **Behavior & Lifecycle:** Requires $connect() and $disconnect(), with optional $executeRawUnsafe, $queryRawUnsafe, $runCommandRaw, and $transaction.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface PrismaClientLike {
    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
    $executeRawUnsafe?(query: string, ...values: readonly unknown[]): Promise<number>;
    $queryRawUnsafe?(query: string, ...values: readonly unknown[]): Promise<unknown>;
    $runCommandRaw?(command: Record<string, unknown>): Promise<unknown>;
    $transaction?(...args: readonly unknown[]): Promise<unknown>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `$connect` | Required | `() => Promise<void>` | Connects the Prisma client engine cleanly on startup. |
| `$disconnect` | Required | `() => Promise<void>` | Disconnects the Prisma client engine cleanly on shutdown. |
| `$executeRawUnsafe` | Optional | `(query: string, ...values: readonly unknown[]) => Promise<number>` | Optional raw SQL mutation helper supported by relational Prisma clients. |
| `$queryRawUnsafe` | Optional | `(query: string, ...values: readonly unknown[]) => Promise<unknown>` | Optional raw SQL query method used by default health check probes. |
| `$runCommandRaw` | Optional | `(command: Record<string, unknown>) => Promise<unknown>` | Optional MongoDB raw command helper supported on Prisma MongoDB clients. |
| `$transaction` | Optional | `(...args: readonly unknown[]) => Promise<unknown>` | Optional interactive or batch transaction helper exposed by PrismaClient. |

**Related APIs:** [`PrismaClientSource`](#prismaclientsource) · [`createPrismaAdapter`](#createprismaadapter) · [`getPrismaClient`](#getprismaclient)

### `PrismaClientSource`

- **Import:** `import type { PrismaClientSource } from "@rovixjs-internal/db-prisma";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of accepted Prisma client inputs: instance, constructor class, or factory function.
- **Behavior & Lifecycle:** Resolved uniformly by createPrismaAdapter without importing @prisma/client internally.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type PrismaClientSource<TClient extends PrismaClientLike = PrismaClientLike> = TClient | PrismaClientConstructor<TClient> | PrismaClientFactory<TClient>;
```

**Related APIs:** [`PrismaClientLike`](#prismaclientlike) · [`PrismaClientConstructor`](#prismaclientconstructor) · [`PrismaClientFactory`](#prismaclientfactory)

### `PrismaConnectionOptions`

- **Import:** `import type { PrismaConnectionOptions } from "@rovixjs-internal/db-prisma";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Connection configuration options passed to Prisma client constructors/factories and adapter.connect().
- **Behavior & Lifecycle:** Extends DatabaseConnectionOptions with datasourceUrl, log levels ('error' | 'info' | 'query' | 'warn'), and extra client options; url overrides datasourceUrl if both are provided.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface PrismaConnectionOptions extends DatabaseConnectionOptions {
    readonly datasourceUrl?: string | undefined;
    readonly log?: readonly ("error" | "info" | "query" | "warn")[] | undefined;
    readonly options?: Readonly<Record<string, unknown>> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `datasourceUrl` | Optional | `string \| undefined` | Optional datasource connection URL passed into client factory callbacks. |
| `log` | Optional | `readonly ("error" \| "info" \| "query" \| "warn")[] \| undefined` | Optional Prisma query/info/warn/error logging configuration array. |
| `options` | Optional | `Readonly<Record<string, unknown>> \| undefined` | Extra driver/client configuration options object. |

**Related APIs:** [`PrismaAdapterOptions`](#prismaadapteroptions) · [`PrismaFeatureOptions`](#prismafeatureoptions) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)

### `PrismaFeatureOptions`

- **Import:** `import type { PrismaFeatureOptions } from "@rovixjs-internal/db-prisma";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for createPrismaFeature() and definePrismaFeature().
- **Behavior & Lifecycle:** Combines PrismaAdapterOptions with feature DI settings (global default true, optional, options, token, connectionToken).
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface PrismaFeatureOptions<TClient extends PrismaClientLike = PrismaClientLike> {
    readonly client: PrismaClientSource<TClient>;
    readonly connectionToken?: Token<DatabaseConnection<TClient>> | undefined;
    readonly global?: boolean | undefined;
    readonly kind?: DatabaseKind | undefined;
    readonly name?: string | undefined;
    readonly optional?: boolean | undefined;
    readonly options?: PrismaConnectionOptions | undefined;
    readonly ping?: ((client: TClient, signal?: AbortSignal) => unknown) | undefined;
    readonly token?: Token<TClient> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Required | `PrismaClientSource<TClient>` | PrismaClient instance or async/sync factory function. |
| `connectionToken` | Optional | `Token<DatabaseConnection<TClient>> \| undefined` | Optional explicit DI token binding the DatabaseConnection wrapper. |
| `global` | Optional | `boolean \| undefined` | Exposes Prisma tokens across all features when true (default true). |
| `kind` | Optional | `DatabaseKind \| undefined` | Optional DatabaseKind override. |
| `name` | Optional | `string \| undefined` | Logical connection name (default "default"). |
| `optional` | Optional | `boolean \| undefined` | Allows degraded fallback when database startup fails. |
| `options` | Optional | `PrismaConnectionOptions \| undefined` | Optional PrismaConnectionOptions passed into client factory. |
| `ping` | Optional | `((client: TClient, signal?: AbortSignal) => unknown) \| undefined` | Optional custom health probe callback. |
| `token` | Optional | `Token<TClient> \| undefined` | Optional explicit DI token overriding getPrismaToken(name). |

**Related APIs:** [`createPrismaFeature`](#createprismafeature) · [`definePrismaFeature`](#defineprismafeature) · [`PrismaAdapterOptions`](#prismaadapteroptions)

---

## `@rovixjs-internal/db-mongoose`

Mongoose ODM connection registry, model features, and health diagnostics. Total AST-verified exports: **25** (**25** canonical, **0** re-exports).

| Symbol | Kind | Stability | Summary |
| --- | --- | --- | --- |
| [`createMongooseAdapter`](#createmongooseadapter) | `function` | Public | Creates a frozen DatabaseAdapter managing isolated Mongoose connections, model registration with rollback, ping checks, and closing. |
| [`createMongooseFeature`](#createmongoosefeature) | `function` | Public | Builds a Core FeatureDefinition wiring Mongoose connection, client, and per-model singleton providers into DI. |
| [`createUnavailableMongooseClient`](#createunavailablemongooseclient) | `function` | Internal / Plumbing | Creates a Proxy placeholder representing an unavailable Mongoose connection when an optional connection fails startup. |
| [`createUnavailableMongooseModel`](#createunavailablemongoosemodel) | `function` | Internal / Plumbing | Creates a Proxy placeholder representing an unavailable Mongoose model when its optional parent connection fails startup. |
| [`defineMongooseFeature`](#definemongoosefeature) | `const` | Public | Reference alias for createMongooseFeature matching Core's define* feature naming convention. |
| [`getMongooseClient`](#getmongooseclient) | `function` | Public | Resolves a Mongoose connection client from a Core DI Container and verifies it is available. |
| [`getMongooseConnectionToken`](#getmongooseconnectiontoken) | `function` | Public | Returns the shared memoized DI Token for a named Mongoose DatabaseConnection wrapper. |
| [`getMongooseModel`](#getmongoosemodel) | `function` | Public | Resolves a registered Mongoose model from a Core DI Container and verifies it is not an unavailable proxy. |
| [`getMongooseModelToken`](#getmongoosemodeltoken) | `function` | Public | Returns a memoized DI Token uniquely keyed by normalized connection name and trimmed model name. |
| [`getMongooseToken`](#getmongoosetoken) | `function` | Public | Returns the shared memoized DI Token for a named MongooseConnectionLike client. |
| [`isMongooseClientAvailable`](#ismongooseclientavailable) | `function` | Public | Checks whether a resolved Mongoose connection client is usable rather than nullish or an unavailable proxy. |
| [`isMongooseModelAvailable`](#ismongoosemodelavailable) | `function` | Public | Checks whether a resolved Mongoose model is usable rather than nullish or an unavailable proxy. |
| [`MongooseAdapterOptions`](#mongooseadapteroptions) | `interface` | Public | Configuration options for createMongooseAdapter(). |
| [`MongooseClientSessionLike`](#mongooseclientsessionlike) | `interface` | Public | Structural interface matching a Mongoose ClientSession for transaction operations. |
| [`MongooseConnectionFactory`](#mongooseconnectionfactory) | `type` | Public | Sync or async factory function creating a MongooseConnectionLike or MongooseInstanceDescriptor. |
| [`MongooseConnectionLike`](#mongooseconnectionlike) | `interface` | Public | Structural interface representing an isolated Mongoose Connection instance without importing mongoose types. |
| [`MongooseConnectionOptions`](#mongooseconnectionoptions) | `interface` | Public | Connection configuration interface extending DatabaseConnectionOptions with MongoDB/Mongoose driver settings. |
| [`MongooseFeatureOptions`](#mongoosefeatureoptions) | `interface` | Public | Configuration options for createMongooseFeature() and defineMongooseFeature(). |
| [`MongooseInstanceDescriptor`](#mongooseinstancedescriptor) | `interface` | Public | Descriptor object pairing a Mongoose connection with an optional close hook and manageConnection ownership flag. |
| [`MongooseModelDefinition`](#mongoosemodeldefinition) | `interface` | Public | Model registration metadata pairing a model name and schema with optional collection name and custom DI token. |
| [`MongooseModelLike`](#mongoosemodellike) | `interface` | Public | Structural interface matching a compiled Mongoose Model. |
| [`MongooseSchemaLike`](#mongooseschemalike) | `type` | Public | Structural alias (unknown) representing a Mongoose Schema passed in MongooseModelDefinition. |
| [`MongooseSource`](#mongoosesource) | `type` | Public | Union of accepted Mongoose connection sources: URI string, connection instance, descriptor, or factory. |
| [`registerMongooseModel`](#registermongoosemodel) | `function` | Public | Idempotently retrieves or registers a single Mongoose model on an isolated connection. |
| [`registerMongooseModels`](#registermongoosemodels) | `function` | Public | Batch-registers an array of MongooseModelDefinition entries onto a Mongoose connection. |

### `createMongooseAdapter`

- **Import:** `import { createMongooseAdapter } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Creates a frozen DatabaseAdapter managing isolated Mongoose connections, model registration with rollback, ping checks, and closing.
- **Behavior & Lifecycle:** Resolves source from adapterOptions.connection ?? adapterOptions.uri ?? options.uri ?? options.url. Dynamically imports 'mongoose' and calls createConnection() (not global connect()) only for string URI sources, awaiting asPromise() if available (and if an existing connection has readyState === 2). Defaults manageConnection to true for factories/URIs and false for existing connections/descriptors. Registers adapterOptions.models on connect, rolling back with connection.close() if managed and registration fails. Close uses custom close, no-op if unmanaged, or conn.close() with emergency conn.destroy() on signal abort. Ping checks custom ping, readyState === 1 ('NotConnected' otherwise), db.command({ ping: 1 }), or db.admin().ping().
- **Returns:** Frozen DatabaseAdapter<TConnection, MongooseConnectionOptions>.
- **Errors & Edge Cases:** Throws DatabaseConnectionError if signal already aborted (note: without connectionName), if source is missing, if dynamic 'mongoose' import/createConnection fails, or if connection fails; throws DatabaseInitializationError if model registration fails; ping() catches errors itself into status 'unhealthy' with redacted message.

```ts
export declare function createMongooseAdapter<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(adapterOptions: MongooseAdapterOptions<TConnection>): DatabaseAdapter<TConnection, MongooseConnectionOptions>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `adapterOptions` | Required | `MongooseAdapterOptions<TConnection>` | MongooseAdapterOptions configuring connection/uri, models, manageConnection, ping, kind ('mongodb'), and name ('mongoose'). |

**Example:**

```ts
import { createMongooseAdapter } from "@rovixjs-internal/db-mongoose";

const adapter = createMongooseAdapter({
  name: "default",
  uri: "mongodb://127.0.0.1:27017/app",
});
```

**Related APIs:** [`MongooseAdapterOptions`](#mongooseadapteroptions) · [`createMongooseFeature`](#createmongoosefeature) · [`registerMongooseModels`](#registermongoosemodels)

### `createMongooseFeature`

- **Import:** `import { createMongooseFeature } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Builds a Core FeatureDefinition wiring Mongoose connection, client, and per-model singleton providers into DI.
- **Behavior & Lifecycle:** Creates connectionProvider (with dispose), clientProvider (returning createUnavailableMongooseClient when conn.state === 'failed'), and one singleton provider per options.models entry (using def.token ?? getMongooseModelToken(def.name, connectionName)), returning createUnavailableMongooseModel when !isMongooseClientAvailable(client) or calling registerMongooseModel otherwise.
- **Returns:** FeatureDefinition named 'database:mongoose:<connectionName>' exporting clientToken, connectionToken, and all model tokens.
- **Errors & Edge Cases:** Throws synchronously on invalid connection name; throws DatabaseInitializationError with redacted cause if connect() fails when optional is false.

```ts
export declare function createMongooseFeature<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(options: MongooseFeatureOptions<TConnection>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `options` | Required | `MongooseFeatureOptions<TConnection>` | MongooseFeatureOptions configuring connection/uri, models, optional name, optional flag, global (default true), and custom tokens. |

**Example:**

```ts
import { createMongooseFeature, getMongooseClient, type MongooseConnectionLike } from "@rovixjs-internal/db-mongoose";
import { createApplication } from "@rovixjs-internal/core";

const mockConnection: MongooseConnectionLike = {
  models: {},
  readyState: 1,
  async close() {},
  db: { admin: () => ({ ping: async () => ({ ok: 1 }) }) },
  model: (name: string) => ({ modelName: name }),
};
const app = createApplication({
  configuration: { input: {}, validate: (v) => v },
  features: [createMongooseFeature({ connection: mockConnection, name: "primary" })],
});
await app.initialize();
const client = getMongooseClient(app.container!, "primary");
void client;
await app.shutdown();
```

**Related APIs:** [`defineMongooseFeature`](#definemongoosefeature) · [`createMongooseAdapter`](#createmongooseadapter) · [`getMongooseModel`](#getmongoosemodel)

### `createUnavailableMongooseClient`

- **Import:** `import { createUnavailableMongooseClient } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Creates a Proxy placeholder representing an unavailable Mongoose connection when an optional connection fails startup.
- **Behavior & Lifecycle:** Returns undefined for Promise traps ('then', 'catch', 'finally') and unknown symbols, true for unavailable symbol, label on toString(), and { name, unavailable: true } on toJSON().
- **Returns:** Callable Proxy tagged with Symbol.for('rovix.mongoose.unavailable') = true.
- **Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on apply or any other property access.

```ts
export declare function createUnavailableMongooseClient(name: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Required | `string` | Connection name included in errors and JSON output. |
| `cause` | Optional | `unknown` | Optional initialization error redacted into thrown DatabaseConnectionError messages. |

**Related APIs:** [`isMongooseClientAvailable`](#ismongooseclientavailable) · [`getMongooseClient`](#getmongooseclient) · [`createUnavailableMongooseModel`](#createunavailablemongoosemodel)

### `createUnavailableMongooseModel`

- **Import:** `import { createUnavailableMongooseModel } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Internal / Plumbing · **Status:** Implemented
- **Purpose:** Creates a Proxy placeholder representing an unavailable Mongoose model when its optional parent connection fails startup.
- **Behavior & Lifecycle:** Exposes modelName, toString() -> 'UnavailableMongooseModel(<conn>.<model>)', toJSON() -> { connectionName, modelName, unavailable: true }, true for the unavailable symbol, and undefined for then/catch/finally and other symbols.
- **Returns:** Callable Proxy tagged with Symbol.for('rovix.mongoose.unavailable') = true.
- **Errors & Edge Cases:** Throws DatabaseConnectionError (with redacted cause) on apply or any other property access (such as find() or create()).

```ts
export declare function createUnavailableMongooseModel(modelName: string, connectionName: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `modelName` | Required | `string` | Registered Mongoose model name. |
| `connectionName` | Required | `string` | Parent connection name. |
| `cause` | Optional | `unknown` | Optional initialization error redacted into thrown DatabaseConnectionError messages. |

**Related APIs:** [`isMongooseModelAvailable`](#ismongoosemodelavailable) · [`getMongooseModel`](#getmongoosemodel) · [`createUnavailableMongooseClient`](#createunavailablemongooseclient)

### `defineMongooseFeature`

- **Import:** `import { defineMongooseFeature } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `const` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Reference alias for createMongooseFeature matching Core's define* feature naming convention.
- **Behavior & Lifecycle:** Identical runtime reference to createMongooseFeature.
- **Returns:** FeatureDefinition for the Mongoose connection and models.
- **Errors & Edge Cases:** Identical to createMongooseFeature.

```ts
export declare const defineMongooseFeature: typeof createMongooseFeature;
```

**Related APIs:** [`createMongooseFeature`](#createmongoosefeature) · [`MongooseFeatureOptions`](#mongoosefeatureoptions)

### `getMongooseClient`

- **Import:** `import { getMongooseClient } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolves a Mongoose connection client from a Core DI Container and verifies it is available.
- **Behavior & Lifecycle:** Fetches getMongooseToken<TConnection>(name) via container.get() and checks isMongooseClientAvailable(client).
- **Returns:** Resolved live TConnection instance.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid name; propagates missing-provider error from container; throws DatabaseConnectionError if client is nullish or unavailable.

```ts
export declare function getMongooseClient<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(container: Container, name?: string): TConnection;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `container` | Required | `Container` | Core DI Container to resolve the connection client from. |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Related APIs:** [`isMongooseClientAvailable`](#ismongooseclientavailable) · [`getMongooseToken`](#getmongoosetoken) · [`getMongooseModel`](#getmongoosemodel)

### `getMongooseConnectionToken`

- **Import:** `import { getMongooseConnectionToken } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the shared memoized DI Token for a named Mongoose DatabaseConnection wrapper.
- **Behavior & Lifecycle:** Delegates directly to getDatabaseConnectionToken<TConnection>(name).
- **Returns:** Token<DatabaseConnection<TConnection>> from @rovixjs-internal/database cache.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName.

```ts
export declare function getMongooseConnectionToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<DatabaseConnection<TConnection>>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Related APIs:** [`getMongooseToken`](#getmongoosetoken) · [`getDatabaseConnectionToken`](#getdatabaseconnectiontoken)

### `getMongooseModel`

- **Import:** `import { getMongooseModel } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Resolves a registered Mongoose model from a Core DI Container and verifies it is not an unavailable proxy.
- **Behavior & Lifecycle:** Fetches getMongooseModelToken<TModel>(modelName, connectionName) via container.get() and checks isMongooseModelAvailable(model).
- **Returns:** Resolved live TModel instance.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError on invalid connectionName; propagates missing-provider error from container; throws DatabaseConnectionError if model is nullish or unavailable.

```ts
export declare function getMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(container: Container, modelName: string, connectionName?: string): TModel;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `container` | Required | `Container` | Core DI Container to resolve the model token from. |
| `modelName` | Required | `string` | Model name registered in the Mongoose feature. |
| `connectionName` | Optional | `string` | Parent connection name (defaults to 'default'). |

**Example:**

```ts
import { getMongooseModel, type MongooseModelLike } from "@rovixjs-internal/db-mongoose";
import type { Container } from "@rovixjs-internal/core";

function resolveUserModel(container: Container): MongooseModelLike {
  return getMongooseModel(container, "User", "default");
}
```

**Related APIs:** [`isMongooseModelAvailable`](#ismongoosemodelavailable) · [`getMongooseModelToken`](#getmongoosemodeltoken) · [`createUnavailableMongooseModel`](#createunavailablemongoosemodel)

### `getMongooseModelToken`

- **Import:** `import { getMongooseModelToken } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns a memoized DI Token uniquely keyed by normalized connection name and trimmed model name.
- **Behavior & Lifecycle:** Normalizes connectionName via normalizeConnectionName and caches tokens in module-level modelTokenCache Map (note: empty modelName is not explicitly rejected unless combined description fails, though description always starts with 'database.mongoose.model.').
- **Returns:** Cached Token<TModel> described as 'database.mongoose.model.<normalizedConn>.<normalizedModel>'.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError if connectionName fails normalizeConnectionName.

```ts
export declare function getMongooseModelToken<TModel extends MongooseModelLike = MongooseModelLike>(modelName: string, connectionName?: string): Token<TModel>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `modelName` | Required | `string` | Mongoose model name (trimmed with .trim()). |
| `connectionName` | Optional | `string` | Parent connection name (defaults to 'default'). |

**Related APIs:** [`getMongooseModel`](#getmongoosemodel) · [`createMongooseFeature`](#createmongoosefeature) · [`MongooseModelDefinition`](#mongoosemodeldefinition)

### `getMongooseToken`

- **Import:** `import { getMongooseToken } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Returns the shared memoized DI Token for a named MongooseConnectionLike client.
- **Behavior & Lifecycle:** Delegates directly to getDatabaseToken<TConnection>(name).
- **Returns:** Token<TConnection> from @rovixjs-internal/database cache.
- **Errors & Edge Cases:** Throws TypeError/DatabaseError if name fails normalizeConnectionName.

```ts
export declare function getMongooseToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<TConnection>;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `name` | Optional | `string` | Connection name (defaults to 'default'). |

**Example:**

```ts
import { getMongooseToken } from "@rovixjs-internal/db-mongoose";

const MONGO_CONN = getMongooseToken("default");
```

**Related APIs:** [`getMongooseConnectionToken`](#getmongooseconnectiontoken) · [`getDatabaseToken`](#getdatabasetoken) · [`getMongooseClient`](#getmongooseclient)

### `isMongooseClientAvailable`

- **Import:** `import { isMongooseClientAvailable } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a resolved Mongoose connection client is usable rather than nullish or an unavailable proxy.
- **Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailableMongooseClient do not throw.
- **Returns:** false if client is null, undefined, or tagged with Symbol.for('rovix.mongoose.unavailable') === true; otherwise true.
- **Errors & Edge Cases:** Never throws for plain objects or createUnavailableMongooseClient proxies.

```ts
export declare function isMongooseClientAvailable(client: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `client` | Required | `unknown` | Resolved Mongoose connection client to inspect. |

**Related APIs:** [`createUnavailableMongooseClient`](#createunavailablemongooseclient) · [`getMongooseClient`](#getmongooseclient)

### `isMongooseModelAvailable`

- **Import:** `import { isMongooseModelAvailable } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Checks whether a resolved Mongoose model is usable rather than nullish or an unavailable proxy.
- **Behavior & Lifecycle:** Reads only the unavailable symbol property so Proxy traps on createUnavailableMongooseModel do not throw.
- **Returns:** false if model is null, undefined, or tagged with Symbol.for('rovix.mongoose.unavailable') === true; otherwise true.
- **Errors & Edge Cases:** Never throws for plain objects or createUnavailableMongooseModel proxies.

```ts
export declare function isMongooseModelAvailable(model: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `model` | Required | `unknown` | Resolved Mongoose model to inspect. |

**Related APIs:** [`createUnavailableMongooseModel`](#createunavailablemongoosemodel) · [`getMongooseModel`](#getmongoosemodel)

### `MongooseAdapterOptions`

- **Import:** `import type { MongooseAdapterOptions } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for createMongooseAdapter().
- **Behavior & Lifecycle:** Accepts connection (MongooseSource), uri, options, models, manageConnection flag, ping hook, kind (defaults 'mongodb'), and name (defaults 'mongoose').
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseAdapterOptions<TConnection extends MongooseConnectionLike = MongooseConnectionLike> {
    readonly connection?: MongooseSource<TConnection> | undefined;
    readonly kind?: DatabaseKind | undefined;
    readonly manageConnection?: boolean | undefined;
    readonly models?: readonly MongooseModelDefinition[] | undefined;
    readonly name?: string | undefined;
    readonly options?: MongooseConnectionOptions | undefined;
    readonly ping?: ((connection: TConnection, signal?: AbortSignal) => Promise<DatabaseHealthStatus | undefined> | undefined) | undefined;
    readonly uri?: string | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `connection` | Optional | `MongooseSource<TConnection> \| undefined` | Existing Mongoose connection instance or MongooseInstanceDescriptor/factory. |
| `kind` | Optional | `DatabaseKind \| undefined` | Custom DatabaseKind override (default "mongoose"). |
| `manageConnection` | Optional | `boolean \| undefined` | Controls whether close() automatically disconnects this Mongoose connection. |
| `models` | Optional | `readonly MongooseModelDefinition[] \| undefined` | Pre-registered MongooseModelDefinition entries bound onto this connection with rollback. |
| `name` | Optional | `string \| undefined` | Logical connection name (default "default"). |
| `options` | Optional | `MongooseConnectionOptions \| undefined` | Mongoose connect options passed to mongoose.createConnection(). |
| `ping` | Optional | `((connection: TConnection, signal?: AbortSignal) => Promise<DatabaseHealthStatus \| undefined> \| undefined) \| undefined` | Optional custom readiness check replacing default db.admin().ping() check. |
| `uri` | Optional | `string \| undefined` | Optional MongoDB connection URI used when creating a managed connection. |

**Related APIs:** [`createMongooseAdapter`](#createmongooseadapter) · [`MongooseSource`](#mongoosesource) · [`MongooseFeatureOptions`](#mongoosefeatureoptions)

### `MongooseClientSessionLike`

- **Import:** `import type { MongooseClientSessionLike } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structural interface matching a Mongoose ClientSession for transaction operations.
- **Behavior & Lifecycle:** Defines optional startTransaction, commitTransaction, abortTransaction, endSession, and withTransaction.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseClientSessionLike {
    abortTransaction?(): Promise<unknown>;
    commitTransaction?(): Promise<unknown>;
    endSession?(): Promise<void> | void;
    startTransaction?(options?: unknown): void;
    withTransaction?<T>(fn: (session: this) => Promise<T>): Promise<T>;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `abortTransaction` | Optional | `() => Promise<unknown>` | Aborts the active MongoDB transaction session. |
| `commitTransaction` | Optional | `() => Promise<unknown>` | Commits changes performed inside the transaction session. |
| `endSession` | Optional | `() => Promise<void> \| void` | Releases session resources cleanly after completion. |
| `startTransaction` | Optional | `(options?: unknown) => void` | Begins a multi-document transaction on this session. |
| `withTransaction` | Optional | `<T>(fn: (session: this) => Promise<T>) => Promise<T>` | Executes an async callback inside a retryable MongoDB transaction. |

**Related APIs:** [`MongooseConnectionLike`](#mongooseconnectionlike)

### `MongooseConnectionFactory`

- **Import:** `import type { MongooseConnectionFactory } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Sync or async factory function creating a MongooseConnectionLike or MongooseInstanceDescriptor.
- **Behavior & Lifecycle:** Invoked during adapter.connect() and raced against the connection AbortSignal.
- **Returns:** TConnection or MongooseInstanceDescriptor<TConnection> (or Promise of either).
- **Errors & Edge Cases:** Thrown/rejected errors are wrapped in DatabaseConnectionError.

```ts
export type MongooseConnectionFactory<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = (options?: MongooseConnectionOptions) => Promise<TConnection | MongooseInstanceDescriptor<TConnection>> | TConnection | MongooseInstanceDescriptor<TConnection>;
```

**Related APIs:** [`MongooseSource`](#mongoosesource) · [`MongooseInstanceDescriptor`](#mongooseinstancedescriptor) · [`createMongooseAdapter`](#createmongooseadapter)

### `MongooseConnectionLike`

- **Import:** `import type { MongooseConnectionLike } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structural interface representing an isolated Mongoose Connection instance without importing mongoose types.
- **Behavior & Lifecycle:** Requires close(force?), model(name, schema?, collection?), models map, and readyState; optionally exposes asPromise(), db, destroy(), on(), once(), and startSession().
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseConnectionLike {
    asPromise?(): Promise<this>;
    close(force?: boolean): Promise<void>;
    readonly db?: {
        admin?(): {
            ping?(): Promise<unknown>;
        };
        command?(cmd: Readonly<Record<string, unknown>>): Promise<unknown>;
    } | undefined;
    destroy?(): Promise<void> | void;
    model(name: string, schema?: unknown, collection?: string): MongooseModelLike;
    readonly models: Record<string, MongooseModelLike>;
    on?(event: string, listener: (...args: unknown[]) => void): this;
    once?(event: string, listener: (...args: unknown[]) => void): this;
    readonly readyState: number;
    startSession?(options?: unknown): Promise<MongooseClientSessionLike>;
    readonly [key: string]: unknown;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `asPromise` | Optional | `() => Promise<this>` | Optional Mongoose 6+/8+ promise resolving when initial connection finishes. |
| `close` | Required | `(force?: boolean) => Promise<void>` | Closes this isolated connection cleanly on shutdown. |
| `db` | Optional | `{ admin?(): { ping?(): Promise<unknown>; }; command?(cmd: Readonly<Record<string, unknown>>): Promise<unknown>; } \| undefined` | Optional underlying MongoDB Db handle exposing admin().ping() or command(). |
| `destroy` | Optional | `() => Promise<void> \| void` | Optional forceful connection teardown fallback. |
| `model` | Required | `(name: string, schema?: unknown, collection?: string) => MongooseModelLike` | Registers or retrieves a Mongoose model scoped to this connection. |
| `models` | Required | `Record<string, MongooseModelLike>` | Map of currently compiled model instances bound on this connection. |
| `on` | Optional | `(event: string, listener: (...args: unknown[]) => void) => this` | Subscribes an event listener on the connection EventEmitter. |
| `once` | Optional | `(event: string, listener: (...args: unknown[]) => void) => this` | Subscribes a one-shot event listener on the connection. |
| `readyState` | Required | `number` | Numeric Mongoose connection state (0 disconnected, 1 connected, 2 connecting, 3 disconnecting). |
| `startSession` | Optional | `(options?: unknown) => Promise<MongooseClientSessionLike>` | Starts a MongoDB ClientSession for ACID replica-set transactions. |
| `[index]` | Index | `[key: string]: unknown` | Permits additional native Mongoose Connection properties. |

**Related APIs:** [`MongooseModelLike`](#mongoosemodellike) · [`createMongooseAdapter`](#createmongooseadapter) · [`registerMongooseModel`](#registermongoosemodel)

### `MongooseConnectionOptions`

- **Import:** `import type { MongooseConnectionOptions } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Connection configuration interface extending DatabaseConnectionOptions with MongoDB/Mongoose driver settings.
- **Behavior & Lifecycle:** Adds uri, dbName, user, pass, authSource, autoIndex, pool size limits, timeout fields, and an index signature for extra Mongoose options.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseConnectionOptions extends DatabaseConnectionOptions {
    readonly authSource?: string | undefined;
    readonly autoIndex?: boolean | undefined;
    readonly connectTimeoutMS?: number | undefined;
    readonly dbName?: string | undefined;
    readonly maxPoolSize?: number | undefined;
    readonly minPoolSize?: number | undefined;
    readonly pass?: string | undefined;
    readonly serverSelectionTimeoutMS?: number | undefined;
    readonly socketTimeoutMS?: number | undefined;
    readonly uri?: string | undefined;
    readonly user?: string | undefined;
    readonly [key: string]: unknown;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `authSource` | Optional | `string \| undefined` | Authentication database name used with SCRAM credentials. |
| `autoIndex` | Optional | `boolean \| undefined` | Controls automatic index builds by Mongoose on startup. |
| `connectTimeoutMS` | Optional | `number \| undefined` | TCP socket connection timeout in milliseconds. |
| `dbName` | Optional | `string \| undefined` | Override MongoDB database name selected on the connection. |
| `maxPoolSize` | Optional | `number \| undefined` | Maximum socket pool size opened per Node worker. |
| `minPoolSize` | Optional | `number \| undefined` | Minimum idle connections retained in the pool. |
| `pass` | Optional | `string \| undefined` | Database authentication password (redacted from error diagnostics). |
| `serverSelectionTimeoutMS` | Optional | `number \| undefined` | Server selection timeout in milliseconds before failing. |
| `socketTimeoutMS` | Optional | `number \| undefined` | Inactivity socket read/write timeout in milliseconds. |
| `uri` | Optional | `string \| undefined` | MongoDB connection string (redacted automatically in diagnostics). |
| `user` | Optional | `string \| undefined` | Database authentication username. |
| `[index]` | Index | `[key: string]: unknown` | Additional driver-supported Mongoose ConnectOptions keys. |

**Related APIs:** [`MongooseAdapterOptions`](#mongooseadapteroptions) · [`DatabaseConnectionOptions`](#databaseconnectionoptions)

### `MongooseFeatureOptions`

- **Import:** `import type { MongooseFeatureOptions } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Configuration options for createMongooseFeature() and defineMongooseFeature().
- **Behavior & Lifecycle:** Extends MongooseAdapterOptions with global (defaults true), optional degraded-startup flag, token, and connectionToken.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseFeatureOptions<TConnection extends MongooseConnectionLike = MongooseConnectionLike> extends MongooseAdapterOptions<TConnection> {
    readonly connectionToken?: Token | undefined;
    readonly global?: boolean | undefined;
    readonly optional?: boolean | undefined;
    readonly token?: Token<TConnection> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `connectionToken` | Optional | `Token \| undefined` | Optional explicit DI token binding the DatabaseConnection wrapper. |
| `global` | Optional | `boolean \| undefined` | Exposes connection and model tokens globally across features when true (default true). |
| `optional` | Optional | `boolean \| undefined` | Allows degraded startup placeholder when MongoDB is unreachable. |
| `token` | Optional | `Token<TConnection> \| undefined` | Optional explicit DI token overriding getMongooseToken(name). |

**Related APIs:** [`createMongooseFeature`](#createmongoosefeature) · [`defineMongooseFeature`](#definemongoosefeature) · [`MongooseAdapterOptions`](#mongooseadapteroptions)

### `MongooseInstanceDescriptor`

- **Import:** `import type { MongooseInstanceDescriptor } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Descriptor object pairing a Mongoose connection with an optional close hook and manageConnection ownership flag.
- **Behavior & Lifecycle:** Lets callers control whether adapter.close() closes the underlying connection (manageConnection) or delegates to a custom close callback.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseInstanceDescriptor<TConnection extends MongooseConnectionLike = MongooseConnectionLike> {
    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;
    readonly connection: TConnection;
    readonly manageConnection?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` | Custom cleanup callback invoked during shutdown. |
| `connection` | Required | `TConnection` | Constructed isolated Mongoose connection object. |
| `manageConnection` | Optional | `boolean \| undefined` | Overrides whether RovixJS closes this connection at shutdown. |

**Related APIs:** [`MongooseConnectionFactory`](#mongooseconnectionfactory) · [`MongooseSource`](#mongoosesource) · [`createMongooseAdapter`](#createmongooseadapter)

### `MongooseModelDefinition`

- **Import:** `import type { MongooseModelDefinition } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Model registration metadata pairing a model name and schema with optional collection name and custom DI token.
- **Behavior & Lifecycle:** Consumed by registerMongooseModel(), registerMongooseModels(), and createMongooseFeature() to register models and export model DI tokens.
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseModelDefinition<TModel extends MongooseModelLike = MongooseModelLike> {
    readonly collection?: string | undefined;
    readonly name: string;
    readonly schema: MongooseSchemaLike;
    readonly token?: Token<TModel> | undefined;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `collection` | Optional | `string \| undefined` | Optional explicit MongoDB collection name overriding pluralized model name. |
| `name` | Required | `string` | Registered Mongoose model name. |
| `schema` | Required | `MongooseSchemaLike` | Mongoose Schema instance passed to connection.model(). |
| `token` | Optional | `Token<TModel> \| undefined` | Optional custom DI token bound to the compiled model instance. |

**Related APIs:** [`registerMongooseModel`](#registermongoosemodel) · [`createMongooseFeature`](#createmongoosefeature) · [`getMongooseModelToken`](#getmongoosemodeltoken)

### `MongooseModelLike`

- **Import:** `import type { MongooseModelLike } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `interface` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structural interface matching a compiled Mongoose Model.
- **Behavior & Lifecycle:** Requires readonly modelName and optionally defines schema and common query/write methods (find, findOne, findById, create, updateOne, updateMany, deleteOne, deleteMany, countDocuments, aggregate).
- **Errors & Edge Cases:** None (compile-time interface).

```ts
export interface MongooseModelLike {
    aggregate?(pipeline?: unknown, options?: unknown): unknown;
    countDocuments?(filter?: unknown, options?: unknown): Promise<number>;
    create?(docs: unknown, options?: unknown): Promise<unknown>;
    deleteMany?(filter?: unknown, options?: unknown): Promise<unknown>;
    deleteOne?(filter?: unknown, options?: unknown): Promise<unknown>;
    find?(filter?: unknown, projection?: unknown, options?: unknown): unknown;
    findById?(id: unknown, projection?: unknown, options?: unknown): unknown;
    findOne?(filter?: unknown, projection?: unknown, options?: unknown): unknown;
    readonly modelName: string;
    readonly schema?: unknown;
    updateMany?(filter?: unknown, update?: unknown, options?: unknown): Promise<unknown>;
    updateOne?(filter?: unknown, update?: unknown, options?: unknown): Promise<unknown>;
    readonly [key: string]: unknown;
}
```

**Members:**

| Member | Required | Type | Description |
| --- | --- | --- | --- |
| `aggregate` | Optional | `(pipeline?: unknown, options?: unknown) => unknown` | Executes a MongoDB aggregation pipeline on this model's collection. |
| `countDocuments` | Optional | `(filter?: unknown, options?: unknown) => Promise<number>` | Counts matching documents in the collection. |
| `create` | Optional | `(docs: unknown, options?: unknown) => Promise<unknown>` | Inserts one or more documents and runs schema validation. |
| `deleteMany` | Optional | `(filter?: unknown, options?: unknown) => Promise<unknown>` | Deletes all documents matching filter. |
| `deleteOne` | Optional | `(filter?: unknown, options?: unknown) => Promise<unknown>` | Deletes the first document matching filter. |
| `find` | Optional | `(filter?: unknown, projection?: unknown, options?: unknown) => unknown` | Queries matching documents returning a query cursor or array. |
| `findById` | Optional | `(id: unknown, projection?: unknown, options?: unknown) => unknown` | Finds a single document by primary _id. |
| `findOne` | Optional | `(filter?: unknown, projection?: unknown, options?: unknown) => unknown` | Finds the first document matching filter. |
| `modelName` | Required | `string` | Registered Mongoose model name string. |
| `schema` | Optional | `unknown` | Associated Mongoose schema object. |
| `updateMany` | Optional | `(filter?: unknown, update?: unknown, options?: unknown) => Promise<unknown>` | Updates all documents matching filter. |
| `updateOne` | Optional | `(filter?: unknown, update?: unknown, options?: unknown) => Promise<unknown>` | Updates the first document matching filter. |
| `[index]` | Index | `[key: string]: unknown` | Additional custom static methods or properties defined on the Mongoose model. |

**Related APIs:** [`MongooseModelDefinition`](#mongoosemodeldefinition) · [`registerMongooseModel`](#registermongoosemodel) · [`getMongooseModel`](#getmongoosemodel)

### `MongooseSchemaLike`

- **Import:** `import type { MongooseSchemaLike } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Structural alias (unknown) representing a Mongoose Schema passed in MongooseModelDefinition.
- **Behavior & Lifecycle:** Avoids coupling @rovixjs-internal/db-mongoose types directly to the optional mongoose peer package.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type MongooseSchemaLike = unknown;
```

**Related APIs:** [`MongooseModelDefinition`](#mongoosemodeldefinition) · [`registerMongooseModel`](#registermongoosemodel)

### `MongooseSource`

- **Import:** `import type { MongooseSource } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `type` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Union of accepted Mongoose connection sources: URI string, connection instance, descriptor, or factory.
- **Behavior & Lifecycle:** When a string URI is supplied, createMongooseAdapter dynamically imports 'mongoose' and calls createConnection(); other variants do not import mongoose.
- **Errors & Edge Cases:** None (compile-time type).

```ts
export type MongooseSource<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = string | TConnection | MongooseInstanceDescriptor<TConnection> | MongooseConnectionFactory<TConnection>;
```

**Related APIs:** [`MongooseConnectionLike`](#mongooseconnectionlike) · [`MongooseInstanceDescriptor`](#mongooseinstancedescriptor) · [`MongooseConnectionFactory`](#mongooseconnectionfactory)

### `registerMongooseModel`

- **Import:** `import { registerMongooseModel } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Idempotently retrieves or registers a single Mongoose model on an isolated connection.
- **Behavior & Lifecycle:** Checks `definition.name in connection.models` first to avoid OverwriteModelError, then calls connection.model(name, schema, collection).
- **Returns:** Existing or newly created TModel instance.
- **Errors & Edge Cases:** Throws DatabaseInitializationError if model is not already in connection.models and connection.model is not a function.

```ts
export declare function registerMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(connection: MongooseConnectionLike, definition: MongooseModelDefinition): TModel;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `connection` | Required | `MongooseConnectionLike` | MongooseConnectionLike instance on which to register or look up the model. |
| `definition` | Required | `MongooseModelDefinition` | MongooseModelDefinition specifying name, schema, and optional collection. |

**Example:**

```ts
import { registerMongooseModel, type MongooseConnectionLike } from "@rovixjs-internal/db-mongoose";

function bindUserModel(conn: MongooseConnectionLike) {
  return registerMongooseModel(conn, { name: "User", schema: { fields: ["email"] } });
}
```

**Related APIs:** [`registerMongooseModels`](#registermongoosemodels) · [`MongooseModelDefinition`](#mongoosemodeldefinition) · [`getMongooseModel`](#getmongoosemodel)

### `registerMongooseModels`

- **Import:** `import { registerMongooseModels } from "@rovixjs-internal/db-mongoose";`
- **Kind:** `function` · **Stability:** Public · **Status:** Implemented
- **Purpose:** Batch-registers an array of MongooseModelDefinition entries onto a Mongoose connection.
- **Behavior & Lifecycle:** Returns immediately when definitions is undefined or empty; otherwise iterates and calls registerMongooseModel() for each entry.
- **Returns:** void
- **Errors & Edge Cases:** Propagates DatabaseInitializationError from registerMongooseModel() if connection.model is missing.

```ts
export declare function registerMongooseModels(connection: MongooseConnectionLike, definitions?: readonly MongooseModelDefinition[]): void;
```

**Parameters:**

| Parameter | Required | Type | Description |
| --- | --- | --- | --- |
| `connection` | Required | `MongooseConnectionLike` | MongooseConnectionLike target connection. |
| `definitions` | Optional | `readonly MongooseModelDefinition[]` | Optional readonly array of MongooseModelDefinition entries. |

**Related APIs:** [`registerMongooseModel`](#registermongoosemodel) · [`createMongooseAdapter`](#createmongooseadapter)
