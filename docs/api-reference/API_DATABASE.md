# API Reference — Database & ORM Adapters

- **Section:** 15 — API Reference
- **Verified Scope:** `@rovixjs-internal/*` `0.0.0` (Private pre-release) · **AST Exports:** 102
- **Companion Guide:** [Database Integration](../database/DATABASE_INTEGRATION.md) · [All Packages Portal](./API_REFERENCE.md)

Complete AST-verified API reference for @rovixjs-internal/database, db-drizzle, db-prisma, and db-mongoose: connection registries, health checks, transaction contracts, and typed error normalization.

---

## Packages Covered

| Package | AST Exports | Status | Role |
| --- | ---: | --- | --- |
| `@rovixjs-internal/database` | 47 | Implemented | DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. |
| `@rovixjs-internal/db-drizzle` | 15 | Implemented | Drizzle ORM lifecycle adapter, connection pools, and transaction integration. |
| `@rovixjs-internal/db-prisma` | 15 | Implemented | Prisma client lifecycle adapter, interactive transactions, and feature bindings. |
| `@rovixjs-internal/db-mongoose` | 25 | Implemented | Mongoose ODM connection registry, model features, and health diagnostics. |

---

## `@rovixjs-internal/database`

DatabaseRegistry, DatabaseAdapter contracts, health checks, mock adapter, and credential redaction. Total AST-verified exports: **47**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `AggregateDatabaseHealth` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `clearDatabaseTokenCache` | `function` | Exported function from `@rovixjs-internal/database`. |
| `createDatabaseConnection` | `function` | Exported function from `@rovixjs-internal/database`. |
| `CreateDatabaseConnectionOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `createDatabaseFeature` | `function` | Exported function from `@rovixjs-internal/database`. |
| `createDatabaseHealthCheck` | `function` | Exported function from `@rovixjs-internal/database`. |
| `createDatabaseHealthChecker` | `function` | Exported function from `@rovixjs-internal/database`. |
| `createDatabaseRegistry` | `function` | Exported function from `@rovixjs-internal/database`. |
| `createDatabaseToken` | `function` | Exported function from `@rovixjs-internal/database`. |
| `createMockDatabaseAdapter` | `function` | Exported function from `@rovixjs-internal/database`. |
| `createUnavailableConnection` | `function` | Exported function from `@rovixjs-internal/database`. |
| `CreateUnavailableConnectionOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseAdapter` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseConnection` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseConnectionError` | `class` | Exported class from `@rovixjs-internal/database`. |
| `DatabaseConnectionOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseDisposalError` | `class` | Exported class from `@rovixjs-internal/database`. |
| `DatabaseDuplicateConnectionError` | `class` | Exported class from `@rovixjs-internal/database`. |
| `DatabaseError` | `class` | Exported class from `@rovixjs-internal/database`. |
| `DatabaseErrorOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseFeatureOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseHealthCheck` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseHealthChecker` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseHealthStatus` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseHealthStatusType` | `type` | Exported type from `@rovixjs-internal/database`. |
| `DatabaseInitializationError` | `class` | Exported class from `@rovixjs-internal/database`. |
| `DatabaseKind` | `type` | Exported type from `@rovixjs-internal/database`. |
| `DatabaseLifecycleState` | `type` | Exported type from `@rovixjs-internal/database`. |
| `DatabaseNotFoundError` | `class` | Exported class from `@rovixjs-internal/database`. |
| `DatabaseRegistration` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseRegistry` | `class` | Exported class from `@rovixjs-internal/database`. |
| `DatabaseTransactional` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `DatabaseTransactionContext` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `defineDatabaseFeature` | `const` | Exported const from `@rovixjs-internal/database`. |
| `getDatabaseConnectionToken` | `function` | Exported function from `@rovixjs-internal/database`. |
| `getDatabaseToken` | `function` | Exported function from `@rovixjs-internal/database`. |
| `IsolationLevel` | `type` | Exported type from `@rovixjs-internal/database`. |
| `MockDatabaseAdapter` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `MockDatabaseAdapterOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `MockDatabaseClient` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `normalizeConnectionName` | `function` | Exported function from `@rovixjs-internal/database`. |
| `redactDatabaseError` | `function` | Exported function from `@rovixjs-internal/database`. |
| `redactDatabaseSecrets` | `function` | Exported function from `@rovixjs-internal/database`. |
| `redactDatabaseUrl` | `function` | Exported function from `@rovixjs-internal/database`. |
| `registerDatabaseConnection` | `function` | Exported function from `@rovixjs-internal/database`. |
| `RegisterDatabaseConnectionOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |
| `TransactionOptions` | `interface` | Exported interface from `@rovixjs-internal/database`. |

### `AggregateDatabaseHealth`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `connections` | Required | `readonly DatabaseHealthStatus[]` |
| `healthyConnections` | Required | `number` |
| `status` | Required | `DatabaseHealthStatusType` |
| `timestamp` | Required | `number` |
| `totalConnections` | Required | `number` |

### `clearDatabaseTokenCache`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function clearDatabaseTokenCache(): void;
```

### `createDatabaseConnection`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDatabaseConnection<TClient>(options: CreateDatabaseConnectionOptions<TClient>): DatabaseConnection<TClient>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `CreateDatabaseConnectionOptions<TClient>` |

### `CreateDatabaseConnectionOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `client` | Required | `TClient` |
| `close` | Required | `(signal?: AbortSignal) => Promise<void> \| void` |
| `initialState` | Optional | `DatabaseLifecycleState \| undefined` |
| `kind` | Required | `DatabaseKind` |
| `name` | Required | `string` |
| `ping` | Optional | `((signal?: AbortSignal) => Promise<DatabaseHealthStatus> \| DatabaseHealthStatus) \| undefined` |

### `createDatabaseFeature`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDatabaseFeature<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: DatabaseFeatureOptions<TClient, TOptions>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `DatabaseFeatureOptions<TClient, TOptions>` |

### `createDatabaseHealthCheck`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDatabaseHealthCheck(connection: DatabaseConnection): DatabaseHealthCheck;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `connection` | Required | `DatabaseConnection` |

### `createDatabaseHealthChecker`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDatabaseHealthChecker(connections: readonly DatabaseConnection[]): DatabaseHealthChecker;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `connections` | Required | `readonly DatabaseConnection[]` |

### `createDatabaseRegistry`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDatabaseRegistry(): DatabaseRegistry;
```

### `createDatabaseToken`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `createMockDatabaseAdapter`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createMockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(adapterOptions?: MockDatabaseAdapterOptions<TClient>): MockDatabaseAdapter<TClient, TOptions>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `adapterOptions` | Optional | `MockDatabaseAdapterOptions<TClient>` |

### `createUnavailableConnection`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createUnavailableConnection<TClient = unknown>(options: CreateUnavailableConnectionOptions): DatabaseConnection<TClient>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `CreateUnavailableConnectionOptions` |

### `CreateUnavailableConnectionOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface CreateUnavailableConnectionOptions {
    readonly adapterName?: string | undefined;
    readonly cause?: unknown;
    readonly kind: DatabaseKind;
    readonly name: string;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `adapterName` | Optional | `string \| undefined` |
| `cause` | Optional | `unknown` |
| `kind` | Required | `DatabaseKind` |
| `name` | Required | `string` |

### `DatabaseAdapter`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DatabaseAdapter<TClient = unknown, TOptions = DatabaseConnectionOptions> {
    readonly kind: DatabaseKind;
    readonly name: string;
    connect(options: TOptions, signal?: AbortSignal): Promise<DatabaseConnection<TClient>>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `kind` | Required | `DatabaseKind` |
| `name` | Required | `string` |
| `connect` | Required | `Promise<DatabaseConnection<TClient>>` |

### `DatabaseConnection`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `client` | Required | `TClient` |
| `kind` | Required | `DatabaseKind` |
| `name` | Required | `string` |
| `state` | Required | `DatabaseLifecycleState` |
| `close` | Required | `Promise<void>` |
| `ping` | Required | `Promise<DatabaseHealthStatus>` |

### `DatabaseConnectionError`

- **Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class DatabaseConnectionError extends DatabaseError {
    constructor(message: string, options?: Omit<DatabaseErrorOptions, "code">);
}
```

### `DatabaseConnectionOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `connectTimeoutMs` | Optional | `number \| undefined` |
| `disconnectTimeoutMs` | Optional | `number \| undefined` |
| `name` | Optional | `string \| undefined` |
| `optional` | Optional | `boolean \| undefined` |
| `url` | Optional | `string \| undefined` |

### `DatabaseDisposalError`

- **Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class DatabaseDisposalError extends DatabaseError {
    constructor(message: string, options?: Omit<DatabaseErrorOptions, "code">);
}
```

### `DatabaseDuplicateConnectionError`

- **Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class DatabaseDuplicateConnectionError extends DatabaseError {
    constructor(connectionName: string);
}
```

### `DatabaseError`

- **Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class DatabaseError extends Error {
    readonly code: string;
    readonly connectionName?: string | undefined;
    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;
    constructor(message: string, options?: DatabaseErrorOptions);
    toDiagnostic(): Readonly<Record<string, unknown>>;
}
```

### `DatabaseErrorOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DatabaseErrorOptions {
    readonly cause?: unknown;
    readonly code?: string | undefined;
    readonly connectionName?: string | undefined;
    readonly diagnostic?: Readonly<Record<string, unknown>> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `cause` | Optional | `unknown` |
| `code` | Optional | `string \| undefined` |
| `connectionName` | Optional | `string \| undefined` |
| `diagnostic` | Optional | `Readonly<Record<string, unknown>> \| undefined` |

### `DatabaseFeatureOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `adapter` | Required | `DatabaseAdapter<TClient, TOptions>` |
| `connectionToken` | Optional | `Token<DatabaseConnection<TClient>> \| undefined` |
| `global` | Optional | `boolean \| undefined` |
| `name` | Optional | `string \| undefined` |
| `optional` | Optional | `boolean \| undefined` |
| `options` | Required | `TOptions` |
| `token` | Optional | `Token<TClient> \| undefined` |

### `DatabaseHealthCheck`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DatabaseHealthCheck {
    readonly name: string;
    check(signal?: AbortSignal): Promise<DatabaseHealthStatus>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `check` | Required | `Promise<DatabaseHealthStatus>` |

### `DatabaseHealthChecker`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DatabaseHealthChecker {
    check(name?: string, signal?: AbortSignal): Promise<DatabaseHealthStatus>;
    checkAll(signal?: AbortSignal): Promise<AggregateDatabaseHealth>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `check` | Required | `Promise<DatabaseHealthStatus>` |
| `checkAll` | Required | `Promise<AggregateDatabaseHealth>` |

### `DatabaseHealthStatus`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `details` | Optional | `Readonly<Record<string, unknown>> \| undefined` |
| `error` | Optional | `string \| undefined` |
| `latencyMs` | Required | `number` |
| `message` | Optional | `string \| undefined` |
| `name` | Required | `string` |
| `status` | Required | `DatabaseHealthStatusType` |
| `timestamp` | Required | `number` |

### `DatabaseHealthStatusType`

- **Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented

```ts
export type DatabaseHealthStatusType = "healthy" | "unhealthy" | "unavailable" | "degraded";
```

### `DatabaseInitializationError`

- **Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class DatabaseInitializationError extends DatabaseError {
    constructor(message: string, options?: Omit<DatabaseErrorOptions, "code">);
}
```

### `DatabaseKind`

- **Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented

```ts
export type DatabaseKind = "sql" | "mongodb" | "custom";
```

### `DatabaseLifecycleState`

- **Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented

```ts
export type DatabaseLifecycleState = "disconnected" | "connecting" | "connected" | "disconnecting" | "failed";
```

### `DatabaseNotFoundError`

- **Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented

```ts
export declare class DatabaseNotFoundError extends DatabaseError {
    constructor(connectionName: string);
}
```

### `DatabaseRegistration`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `adapter` | Required | `DatabaseAdapter<TClient, TOptions>` |
| `connectionToken` | Optional | `Token<DatabaseConnection<TClient>> \| undefined` |
| `name` | Optional | `string \| undefined` |
| `optional` | Optional | `boolean \| undefined` |
| `options` | Required | `TOptions` |
| `token` | Optional | `Token<TClient> \| undefined` |

### `DatabaseRegistry`

- **Package:** `@rovixjs-internal/database` · **Kind:** `class` · **Status:** Implemented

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

### `DatabaseTransactional`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DatabaseTransactional<TClient = unknown, TResult = unknown> {
    transaction<R = TResult>(handler: (tx: TClient) => Promise<R>, options?: TransactionOptions): Promise<R>;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `transaction` | Required | `Promise<R>` |

### `DatabaseTransactionContext`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DatabaseTransactionContext<TTransactionClient = unknown> {
    readonly transaction: TTransactionClient;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `transaction` | Required | `TTransactionClient` |

### `defineDatabaseFeature`

- **Package:** `@rovixjs-internal/database` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const defineDatabaseFeature: typeof createDatabaseFeature;
```

### `getDatabaseConnectionToken`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getDatabaseConnectionToken<TClient = unknown>(name?: string): Token<DatabaseConnection<TClient>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `getDatabaseToken`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getDatabaseToken<TClient = unknown>(name?: string): Token<TClient>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `IsolationLevel`

- **Package:** `@rovixjs-internal/database` · **Kind:** `type` · **Status:** Implemented

```ts
export type IsolationLevel = "read-uncommitted" | "read-committed" | "repeatable-read" | "serializable" | "snapshot";
```

### `MockDatabaseAdapter`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MockDatabaseAdapter<TClient = MockDatabaseClient, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions> extends DatabaseAdapter<TClient, TOptions> {
    readonly closeCalls: number;
    readonly connectCalls: number;
    readonly lastConnectedOptions: TOptions | undefined;
    readonly pingCalls: number;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `closeCalls` | Required | `number` |
| `connectCalls` | Required | `number` |
| `lastConnectedOptions` | Required | `TOptions \| undefined` |
| `pingCalls` | Required | `number` |

### `MockDatabaseAdapterOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `client` | Optional | `TClient \| undefined` |
| `closeError` | Optional | `Error \| undefined` |
| `connectDelayMs` | Optional | `number \| undefined` |
| `connectError` | Optional | `Error \| undefined` |
| `kind` | Optional | `DatabaseKind \| undefined` |
| `name` | Optional | `string \| undefined` |
| `pingDelayMs` | Optional | `number \| undefined` |
| `pingError` | Optional | `Error \| undefined` |
| `shouldFailClose` | Optional | `boolean \| undefined` |
| `shouldFailConnect` | Optional | `boolean \| undefined` |
| `shouldFailPing` | Optional | `boolean \| undefined` |

### `MockDatabaseClient`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `isMock` | Required | `true` |
| `name` | Required | `string` |
| `queries` | Required | `readonly string[]` |
| `query` | Required | `Promise<{         readonly rows: readonly unknown[];         readonly rowCount: number;     }>` |

### `normalizeConnectionName`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function normalizeConnectionName(name?: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `redactDatabaseError`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redactDatabaseError(error: unknown): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `error` | Required | `unknown` |

### `redactDatabaseSecrets`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redactDatabaseSecrets(text: string): string;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `text` | Required | `string` |

### `redactDatabaseUrl`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function redactDatabaseUrl(url: string | undefined): string | undefined;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `url` | Required | `string \| undefined` |

### `registerDatabaseConnection`

- **Package:** `@rovixjs-internal/database` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function registerDatabaseConnection<TClient = unknown, TOptions extends DatabaseConnectionOptions = DatabaseConnectionOptions>(options: RegisterDatabaseConnectionOptions<TClient, TOptions>): Promise<DatabaseConnection<TClient>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `RegisterDatabaseConnectionOptions<TClient, TOptions>` |

### `RegisterDatabaseConnectionOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `adapter` | Required | `DatabaseAdapter<TClient, TOptions>` |
| `name` | Optional | `string \| undefined` |
| `optional` | Optional | `boolean \| undefined` |
| `options` | Required | `TOptions` |
| `registerResource` | Required | `(resource: {         readonly dispose: (signal: AbortSignal) => Promise<void> \| void;         readonly nam...` |

### `TransactionOptions`

- **Package:** `@rovixjs-internal/database` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface TransactionOptions {
    readonly isolationLevel?: IsolationLevel | undefined;
    readonly maxWaitMs?: number | undefined;
    readonly readOnly?: boolean | undefined;
    readonly timeoutMs?: number | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `isolationLevel` | Optional | `IsolationLevel \| undefined` |
| `maxWaitMs` | Optional | `number \| undefined` |
| `readOnly` | Optional | `boolean \| undefined` |
| `timeoutMs` | Optional | `number \| undefined` |

---

## `@rovixjs-internal/db-drizzle`

Drizzle ORM lifecycle adapter, connection pools, and transaction integration. Total AST-verified exports: **15**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `createDrizzleAdapter` | `function` | Exported function from `@rovixjs-internal/db-drizzle`. |
| `createDrizzleFeature` | `function` | Exported function from `@rovixjs-internal/db-drizzle`. |
| `createUnavailableDrizzleClient` | `function` | Exported function from `@rovixjs-internal/db-drizzle`. |
| `defineDrizzleFeature` | `const` | Exported const from `@rovixjs-internal/db-drizzle`. |
| `DrizzleAdapterOptions` | `interface` | Exported interface from `@rovixjs-internal/db-drizzle`. |
| `DrizzleConnectionOptions` | `interface` | Exported interface from `@rovixjs-internal/db-drizzle`. |
| `DrizzleDatabaseFactory` | `type` | Exported type from `@rovixjs-internal/db-drizzle`. |
| `DrizzleDatabaseLike` | `interface` | Exported interface from `@rovixjs-internal/db-drizzle`. |
| `DrizzleFeatureOptions` | `interface` | Exported interface from `@rovixjs-internal/db-drizzle`. |
| `DrizzleInstanceDescriptor` | `interface` | Exported interface from `@rovixjs-internal/db-drizzle`. |
| `DrizzleSource` | `type` | Exported type from `@rovixjs-internal/db-drizzle`. |
| `getDrizzleClient` | `function` | Exported function from `@rovixjs-internal/db-drizzle`. |
| `getDrizzleConnectionToken` | `function` | Exported function from `@rovixjs-internal/db-drizzle`. |
| `getDrizzleToken` | `function` | Exported function from `@rovixjs-internal/db-drizzle`. |
| `isDrizzleClientAvailable` | `function` | Exported function from `@rovixjs-internal/db-drizzle`. |

### `createDrizzleAdapter`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDrizzleAdapter<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(adapterOptions: DrizzleAdapterOptions<TDatabase>): DatabaseAdapter<TDatabase, DrizzleConnectionOptions>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `adapterOptions` | Required | `DrizzleAdapterOptions<TDatabase>` |

### `createDrizzleFeature`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createDrizzleFeature<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(options: DrizzleFeatureOptions<TDatabase>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `DrizzleFeatureOptions<TDatabase>` |

### `createUnavailableDrizzleClient`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createUnavailableDrizzleClient(name: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `cause` | Optional | `unknown` |

### `defineDrizzleFeature`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const defineDrizzleFeature: typeof createDrizzleFeature;
```

### `DrizzleAdapterOptions`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `client` | Optional | `unknown` |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` |
| `db` | Required | `DrizzleSource<TDatabase>` |
| `kind` | Optional | `DatabaseKind \| undefined` |
| `name` | Optional | `string \| undefined` |
| `ping` | Optional | `((db: TDatabase, signal?: AbortSignal) => unknown) \| undefined` |

### `DrizzleConnectionOptions`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DrizzleConnectionOptions extends DatabaseConnectionOptions {
    readonly datasourceUrl?: string | undefined;
    readonly options?: Readonly<Record<string, unknown>> | undefined;
    readonly schema?: unknown;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `datasourceUrl` | Optional | `string \| undefined` |
| `options` | Optional | `Readonly<Record<string, unknown>> \| undefined` |
| `schema` | Optional | `unknown` |

### `DrizzleDatabaseFactory`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `type` · **Status:** Implemented

```ts
export type DrizzleDatabaseFactory<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = (options?: DrizzleConnectionOptions) => Promise<TDatabase | DrizzleInstanceDescriptor<TDatabase>> | TDatabase | DrizzleInstanceDescriptor<TDatabase>;
```

### `DrizzleDatabaseLike`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DrizzleDatabaseLike {
    readonly $client?: unknown;
    readonly execute?: ((query: unknown) => Promise<unknown>) | undefined;
    readonly transaction?: ((...args: readonly unknown[]) => Promise<unknown>) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `$client` | Optional | `unknown` |
| `execute` | Optional | `((query: unknown) => Promise<unknown>) \| undefined` |
| `transaction` | Optional | `((...args: readonly unknown[]) => Promise<unknown>) \| undefined` |

### `DrizzleFeatureOptions`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `client` | Optional | `unknown` |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` |
| `connectionToken` | Optional | `Token<DatabaseConnection<TDatabase>> \| undefined` |
| `db` | Required | `DrizzleSource<TDatabase>` |
| `global` | Optional | `boolean \| undefined` |
| `kind` | Optional | `DatabaseKind \| undefined` |
| `name` | Optional | `string \| undefined` |
| `optional` | Optional | `boolean \| undefined` |
| `options` | Optional | `DrizzleConnectionOptions \| undefined` |
| `ping` | Optional | `((db: TDatabase, signal?: AbortSignal) => unknown) \| undefined` |
| `token` | Optional | `Token<TDatabase> \| undefined` |

### `DrizzleInstanceDescriptor`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface DrizzleInstanceDescriptor<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> {
    readonly client?: unknown;
    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;
    readonly db: TDatabase;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `client` | Optional | `unknown` |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` |
| `db` | Required | `TDatabase` |

### `DrizzleSource`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `type` · **Status:** Implemented

```ts
export type DrizzleSource<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike> = TDatabase | DrizzleInstanceDescriptor<TDatabase> | DrizzleDatabaseFactory<TDatabase>;
```

### `getDrizzleClient`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getDrizzleClient<TDatabase extends DrizzleDatabaseLike = DrizzleDatabaseLike>(container: Container, name?: string): TDatabase;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `container` | Required | `Container` |
| `name` | Optional | `string` |

### `getDrizzleConnectionToken`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getDrizzleConnectionToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<DatabaseConnection<TDatabase>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `getDrizzleToken`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getDrizzleToken<TDatabase = DrizzleDatabaseLike>(name?: string): Token<TDatabase>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `isDrizzleClientAvailable`

- **Package:** `@rovixjs-internal/db-drizzle` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isDrizzleClientAvailable(client: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `client` | Required | `unknown` |

---

## `@rovixjs-internal/db-prisma`

Prisma client lifecycle adapter, interactive transactions, and feature bindings. Total AST-verified exports: **15**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `createPrismaAdapter` | `function` | Exported function from `@rovixjs-internal/db-prisma`. |
| `createPrismaFeature` | `function` | Exported function from `@rovixjs-internal/db-prisma`. |
| `createUnavailablePrismaClient` | `function` | Exported function from `@rovixjs-internal/db-prisma`. |
| `definePrismaFeature` | `const` | Exported const from `@rovixjs-internal/db-prisma`. |
| `getPrismaClient` | `function` | Exported function from `@rovixjs-internal/db-prisma`. |
| `getPrismaConnectionToken` | `function` | Exported function from `@rovixjs-internal/db-prisma`. |
| `getPrismaToken` | `function` | Exported function from `@rovixjs-internal/db-prisma`. |
| `isPrismaClientAvailable` | `function` | Exported function from `@rovixjs-internal/db-prisma`. |
| `PrismaAdapterOptions` | `interface` | Exported interface from `@rovixjs-internal/db-prisma`. |
| `PrismaClientConstructor` | `type` | Exported type from `@rovixjs-internal/db-prisma`. |
| `PrismaClientFactory` | `type` | Exported type from `@rovixjs-internal/db-prisma`. |
| `PrismaClientLike` | `interface` | Exported interface from `@rovixjs-internal/db-prisma`. |
| `PrismaClientSource` | `type` | Exported type from `@rovixjs-internal/db-prisma`. |
| `PrismaConnectionOptions` | `interface` | Exported interface from `@rovixjs-internal/db-prisma`. |
| `PrismaFeatureOptions` | `interface` | Exported interface from `@rovixjs-internal/db-prisma`. |

### `createPrismaAdapter`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createPrismaAdapter<TClient extends PrismaClientLike = PrismaClientLike>(adapterOptions: PrismaAdapterOptions<TClient>): DatabaseAdapter<TClient, PrismaConnectionOptions>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `adapterOptions` | Required | `PrismaAdapterOptions<TClient>` |

### `createPrismaFeature`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createPrismaFeature<TClient extends PrismaClientLike = PrismaClientLike>(options: PrismaFeatureOptions<TClient>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `PrismaFeatureOptions<TClient>` |

### `createUnavailablePrismaClient`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createUnavailablePrismaClient(name: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `cause` | Optional | `unknown` |

### `definePrismaFeature`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const definePrismaFeature: typeof createPrismaFeature;
```

### `getPrismaClient`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getPrismaClient<TClient extends PrismaClientLike = PrismaClientLike>(container: Container, name?: string): TClient;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `container` | Required | `Container` |
| `name` | Optional | `string` |

### `getPrismaConnectionToken`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getPrismaConnectionToken<TClient = PrismaClientLike>(name?: string): Token<DatabaseConnection<TClient>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `getPrismaToken`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getPrismaToken<TClient = PrismaClientLike>(name?: string): Token<TClient>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `isPrismaClientAvailable`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isPrismaClientAvailable(client: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `client` | Required | `unknown` |

### `PrismaAdapterOptions`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface PrismaAdapterOptions<TClient extends PrismaClientLike = PrismaClientLike> {
    readonly client: PrismaClientSource<TClient>;
    readonly kind?: DatabaseKind | undefined;
    readonly name?: string | undefined;
    readonly ping?: ((client: TClient, signal?: AbortSignal) => unknown) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `client` | Required | `PrismaClientSource<TClient>` |
| `kind` | Optional | `DatabaseKind \| undefined` |
| `name` | Optional | `string \| undefined` |
| `ping` | Optional | `((client: TClient, signal?: AbortSignal) => unknown) \| undefined` |

### `PrismaClientConstructor`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented

```ts
export type PrismaClientConstructor<TClient extends PrismaClientLike = PrismaClientLike> = new (options?: Record<string, unknown>) => TClient;
```

### `PrismaClientFactory`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented

```ts
export type PrismaClientFactory<TClient extends PrismaClientLike = PrismaClientLike> = (options?: Record<string, unknown>) => Promise<TClient> | TClient;
```

### `PrismaClientLike`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface PrismaClientLike {
    $connect(): Promise<void>;
    $disconnect(): Promise<void>;
    $executeRawUnsafe?: ((query: string, ...values: readonly unknown[]) => Promise<number>) | undefined;
    $queryRawUnsafe?: ((query: string, ...values: readonly unknown[]) => Promise<unknown>) | undefined;
    $runCommandRaw?: ((command: Record<string, unknown>) => Promise<unknown>) | undefined;
    $transaction?: ((...args: readonly unknown[]) => Promise<unknown>) | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `$connect` | Required | `Promise<void>` |
| `$disconnect` | Required | `Promise<void>` |
| `$executeRawUnsafe` | Optional | `((query: string, ...values: readonly unknown[]) => Promise<number>) \| undefined` |
| `$queryRawUnsafe` | Optional | `((query: string, ...values: readonly unknown[]) => Promise<unknown>) \| undefined` |
| `$runCommandRaw` | Optional | `((command: Record<string, unknown>) => Promise<unknown>) \| undefined` |
| `$transaction` | Optional | `((...args: readonly unknown[]) => Promise<unknown>) \| undefined` |

### `PrismaClientSource`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `type` · **Status:** Implemented

```ts
export type PrismaClientSource<TClient extends PrismaClientLike = PrismaClientLike> = TClient | PrismaClientConstructor<TClient> | PrismaClientFactory<TClient>;
```

### `PrismaConnectionOptions`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface PrismaConnectionOptions extends DatabaseConnectionOptions {
    readonly datasourceUrl?: string | undefined;
    readonly log?: readonly ("error" | "info" | "query" | "warn")[] | undefined;
    readonly options?: Readonly<Record<string, unknown>> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `datasourceUrl` | Optional | `string \| undefined` |
| `log` | Optional | `readonly ("error" \| "info" \| "query" \| "warn")[] \| undefined` |
| `options` | Optional | `Readonly<Record<string, unknown>> \| undefined` |

### `PrismaFeatureOptions`

- **Package:** `@rovixjs-internal/db-prisma` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `client` | Required | `PrismaClientSource<TClient>` |
| `connectionToken` | Optional | `Token<DatabaseConnection<TClient>> \| undefined` |
| `global` | Optional | `boolean \| undefined` |
| `kind` | Optional | `DatabaseKind \| undefined` |
| `name` | Optional | `string \| undefined` |
| `optional` | Optional | `boolean \| undefined` |
| `options` | Optional | `PrismaConnectionOptions \| undefined` |
| `ping` | Optional | `((client: TClient, signal?: AbortSignal) => unknown) \| undefined` |
| `token` | Optional | `Token<TClient> \| undefined` |

---

## `@rovixjs-internal/db-mongoose`

Mongoose ODM connection registry, model features, and health diagnostics. Total AST-verified exports: **25**.

| Symbol | Kind | Summary |
| --- | --- | --- |
| `createMongooseAdapter` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `createMongooseFeature` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `createUnavailableMongooseClient` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `createUnavailableMongooseModel` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `defineMongooseFeature` | `const` | Exported const from `@rovixjs-internal/db-mongoose`. |
| `getMongooseClient` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `getMongooseConnectionToken` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `getMongooseModel` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `getMongooseModelToken` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `getMongooseToken` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `isMongooseClientAvailable` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `isMongooseModelAvailable` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `MongooseAdapterOptions` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseClientSessionLike` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseConnectionFactory` | `type` | Exported type from `@rovixjs-internal/db-mongoose`. |
| `MongooseConnectionLike` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseConnectionOptions` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseFeatureOptions` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseInstanceDescriptor` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseModelDefinition` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseModelLike` | `interface` | Exported interface from `@rovixjs-internal/db-mongoose`. |
| `MongooseSchemaLike` | `type` | Exported type from `@rovixjs-internal/db-mongoose`. |
| `MongooseSource` | `type` | Exported type from `@rovixjs-internal/db-mongoose`. |
| `registerMongooseModel` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |
| `registerMongooseModels` | `function` | Exported function from `@rovixjs-internal/db-mongoose`. |

### `createMongooseAdapter`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createMongooseAdapter<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(adapterOptions: MongooseAdapterOptions<TConnection>): DatabaseAdapter<TConnection, MongooseConnectionOptions>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `adapterOptions` | Required | `MongooseAdapterOptions<TConnection>` |

### `createMongooseFeature`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createMongooseFeature<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(options: MongooseFeatureOptions<TConnection>): FeatureDefinition;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `options` | Required | `MongooseFeatureOptions<TConnection>` |

### `createUnavailableMongooseClient`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createUnavailableMongooseClient(name: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Required | `string` |
| `cause` | Optional | `unknown` |

### `createUnavailableMongooseModel`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function createUnavailableMongooseModel(modelName: string, connectionName: string, cause?: unknown): unknown;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `modelName` | Required | `string` |
| `connectionName` | Required | `string` |
| `cause` | Optional | `unknown` |

### `defineMongooseFeature`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `const` · **Status:** Implemented

```ts
export declare const defineMongooseFeature: typeof createMongooseFeature;
```

### `getMongooseClient`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getMongooseClient<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(container: Container, name?: string): TConnection;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `container` | Required | `Container` |
| `name` | Optional | `string` |

### `getMongooseConnectionToken`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getMongooseConnectionToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<DatabaseConnection<TConnection>>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `getMongooseModel`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(container: Container, modelName: string, connectionName?: string): TModel;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `container` | Required | `Container` |
| `modelName` | Required | `string` |
| `connectionName` | Optional | `string` |

### `getMongooseModelToken`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getMongooseModelToken<TModel extends MongooseModelLike = MongooseModelLike>(modelName: string, connectionName?: string): Token<TModel>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `modelName` | Required | `string` |
| `connectionName` | Optional | `string` |

### `getMongooseToken`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function getMongooseToken<TConnection extends MongooseConnectionLike = MongooseConnectionLike>(name?: string): Token<TConnection>;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `name` | Optional | `string` |

### `isMongooseClientAvailable`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isMongooseClientAvailable(client: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `client` | Required | `unknown` |

### `isMongooseModelAvailable`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function isMongooseModelAvailable(model: unknown): boolean;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `model` | Required | `unknown` |

### `MongooseAdapterOptions`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `connection` | Optional | `MongooseSource<TConnection> \| undefined` |
| `kind` | Optional | `DatabaseKind \| undefined` |
| `manageConnection` | Optional | `boolean \| undefined` |
| `models` | Optional | `readonly MongooseModelDefinition[] \| undefined` |
| `name` | Optional | `string \| undefined` |
| `options` | Optional | `MongooseConnectionOptions \| undefined` |
| `ping` | Optional | `((connection: TConnection, signal?: AbortSignal) => Promise<DatabaseHealthStatus \| undefined> \| undefined...` |
| `uri` | Optional | `string \| undefined` |

### `MongooseClientSessionLike`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `abortTransaction` | Optional | `Promise<unknown>` |
| `commitTransaction` | Optional | `Promise<unknown>` |
| `endSession` | Optional | `Promise<void> \| void` |
| `startTransaction` | Optional | `void` |
| `withTransaction` | Optional | `Promise<T>` |

### `MongooseConnectionFactory`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented

```ts
export type MongooseConnectionFactory<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = (options?: MongooseConnectionOptions) => Promise<TConnection | MongooseInstanceDescriptor<TConnection>> | TConnection | MongooseInstanceDescriptor<TConnection>;
```

### `MongooseConnectionLike`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `asPromise` | Optional | `Promise<this>` |
| `close` | Required | `Promise<void>` |
| `db` | Optional | `{         admin?(): {             ping?(): Promise<unknown>;         };         command?(cmd: Readonly<Reco...` |
| `destroy` | Optional | `Promise<void> \| void` |
| `model` | Required | `MongooseModelLike` |
| `models` | Required | `Record<string, MongooseModelLike>` |
| `on` | Optional | `this` |
| `once` | Optional | `this` |
| `readyState` | Required | `number` |
| `startSession` | Optional | `Promise<MongooseClientSessionLike>` |

### `MongooseConnectionOptions`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `authSource` | Optional | `string \| undefined` |
| `autoIndex` | Optional | `boolean \| undefined` |
| `connectTimeoutMS` | Optional | `number \| undefined` |
| `dbName` | Optional | `string \| undefined` |
| `maxPoolSize` | Optional | `number \| undefined` |
| `minPoolSize` | Optional | `number \| undefined` |
| `pass` | Optional | `string \| undefined` |
| `serverSelectionTimeoutMS` | Optional | `number \| undefined` |
| `socketTimeoutMS` | Optional | `number \| undefined` |
| `uri` | Optional | `string \| undefined` |
| `user` | Optional | `string \| undefined` |

### `MongooseFeatureOptions`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MongooseFeatureOptions<TConnection extends MongooseConnectionLike = MongooseConnectionLike> extends MongooseAdapterOptions<TConnection> {
    readonly connectionToken?: Token | undefined;
    readonly global?: boolean | undefined;
    readonly optional?: boolean | undefined;
    readonly token?: Token<TConnection> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `connectionToken` | Optional | `Token \| undefined` |
| `global` | Optional | `boolean \| undefined` |
| `optional` | Optional | `boolean \| undefined` |
| `token` | Optional | `Token<TConnection> \| undefined` |

### `MongooseInstanceDescriptor`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MongooseInstanceDescriptor<TConnection extends MongooseConnectionLike = MongooseConnectionLike> {
    readonly close?: ((signal?: AbortSignal) => Promise<void> | void) | undefined;
    readonly connection: TConnection;
    readonly manageConnection?: boolean | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `close` | Optional | `((signal?: AbortSignal) => Promise<void> \| void) \| undefined` |
| `connection` | Required | `TConnection` |
| `manageConnection` | Optional | `boolean \| undefined` |

### `MongooseModelDefinition`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

```ts
export interface MongooseModelDefinition<TModel extends MongooseModelLike = MongooseModelLike> {
    readonly collection?: string | undefined;
    readonly name: string;
    readonly schema: MongooseSchemaLike;
    readonly token?: Token<TModel> | undefined;
}
```

**Members:**

| Member | Required | Type |
| --- | --- | --- |
| `collection` | Optional | `string \| undefined` |
| `name` | Required | `string` |
| `schema` | Required | `MongooseSchemaLike` |
| `token` | Optional | `Token<TModel> \| undefined` |

### `MongooseModelLike`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `interface` · **Status:** Implemented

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

| Member | Required | Type |
| --- | --- | --- |
| `aggregate` | Optional | `unknown` |
| `countDocuments` | Optional | `Promise<number>` |
| `create` | Optional | `Promise<unknown>` |
| `deleteMany` | Optional | `Promise<unknown>` |
| `deleteOne` | Optional | `Promise<unknown>` |
| `find` | Optional | `unknown` |
| `findById` | Optional | `unknown` |
| `findOne` | Optional | `unknown` |
| `modelName` | Required | `string` |
| `schema` | Optional | `unknown` |
| `updateMany` | Optional | `Promise<unknown>` |
| `updateOne` | Optional | `Promise<unknown>` |

### `MongooseSchemaLike`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented

```ts
export type MongooseSchemaLike = unknown;
```

### `MongooseSource`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `type` · **Status:** Implemented

```ts
export type MongooseSource<TConnection extends MongooseConnectionLike = MongooseConnectionLike> = string | TConnection | MongooseInstanceDescriptor<TConnection> | MongooseConnectionFactory<TConnection>;
```

### `registerMongooseModel`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function registerMongooseModel<TModel extends MongooseModelLike = MongooseModelLike>(connection: MongooseConnectionLike, definition: MongooseModelDefinition): TModel;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `connection` | Required | `MongooseConnectionLike` |
| `definition` | Required | `MongooseModelDefinition` |

### `registerMongooseModels`

- **Package:** `@rovixjs-internal/db-mongoose` · **Kind:** `function` · **Status:** Implemented

```ts
export declare function registerMongooseModels(connection: MongooseConnectionLike, definitions?: readonly MongooseModelDefinition[]): void;
```

**Parameters:**

| Parameter | Required | Type |
| --- | --- | --- |
| `connection` | Required | `MongooseConnectionLike` |
| `definitions` | Optional | `readonly MongooseModelDefinition[]` |
