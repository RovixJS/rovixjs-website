# Observability, Tracing & Metrics

**Framework Package:** `@rovixjs-internal/observability` (`packages/observability/src/*`)
**Audience:** Backend Developers, SREs, Platform Engineers
**Level:** Intermediate
**Prerequisites:** [Logging & Error Correlation](./LOGGING_AND_ERRORS.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)
**Related Guides:** [Production Deployment](../operations/DEPLOYMENT.md), [Testing Guide](../operations/TESTING.md)

---

## 1. Learn: The Three Pillars of Telemetry (`ADR-035`)

`@rovixjs-internal/observability` delivers dependency-free (Node built-ins only), OpenTelemetry-aligned distributed tracing, W3C Trace Context propagation (`traceparent`, `tracestate`), cardinality-guarded HTTP metrics, Prometheus text exposition (`/metrics`), and automatic correlation with `@rovixjs-internal/logger-pino`.

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        TELEMETRY TRIAD                                 │
├──────────────────┬─────────────────────────────┬───────────────────────┤
│ Logs             │ Traces                      │ Metrics               │
│ (Discrete Events)│ (Context & Causality Graph) │ (Bounded Aggregates)  │
├──────────────────┼─────────────────────────────┼───────────────────────┤
│ What happened?   │ Where and how long?         │ How much / how fast?  │
│ pino + reqId +   │ Root/child spans shared     │ Counters, gauges,     │
│ traceId / spanId │ via W3C traceparent         │ latency histograms    │
└──────────────────┴─────────────────────────────┴───────────────────────┘
```

### Critical Architectural Rules

- **Middleware Ordering Matters**: Pass `observability()` in `createApplication({ observability })` (so it runs **before** global `app.use(requestLogger())`), guaranteeing `traceId` and `spanId` exist before the child logger binds.
- **Typed Context Accessors**: `ctx.span` and `ctx.logger` are typed `unknown` on generic `RouteContext`. Always call **`getActiveSpan(ctx)`** / **`getTraceContext(ctx)`** / **`getRequestLogger(ctx)`** for full TypeScript types without unsafe casts.
- **Cardinality Guards**: Built-in HTTP metrics label `http.route` using matched route patterns (`/orders/:id` or `"UNMATCHED"`) — never raw dynamic URLs — preventing unbounded metric explosion.

---

## 2. Quick Start: Tracing + Logging + `/metrics` Together

> [!NOTE]
> Under TypeScript `exactOptionalPropertyTypes: true`, type-parameterize `observability<{ readonly request: HttpRequest }>(manager)` when assigning to `createApplication({ observability })`. Running `src/observability-quickstart.ts` with `requestLogger()` also requires installing the optional peer dependency `pino` (`pnpm add pino`).

**File:** `src/observability-quickstart.ts`

```ts
import type { HttpRequest } from "@rovixjs-internal/http";
import { createLogger, getRequestLogger, requestLogger } from "@rovixjs-internal/logger-pino";
import { createApplication } from "@rovixjs-internal/node";
import {
  InMemorySpanExporter,
  createObservabilityManager,
  createPrometheusMetricsHandler,
  getActiveSpan,
  observability,
} from "@rovixjs-internal/observability";

const spanExporter = new InMemorySpanExporter();
const obsManager = createObservabilityManager({
  serviceName: "orders-service",
  spanExporters: [spanExporter],
});

const logger = createLogger({ level: "info", name: "orders-service" });

const app = createApplication({
  observability: observability<{ readonly request: HttpRequest }>(obsManager),
});

app.use(requestLogger({ logger }));

app.get("/orders/:id", (ctx) => {
  const span = getActiveSpan(ctx);
  span?.setAttribute("order.id", ctx.getParam("id") ?? "unknown");

  const log = getRequestLogger(ctx);
  log.info({ orderId: ctx.getParam("id") }, "Fetched order");

  return ctx.json({ id: ctx.getParam("id"), traceId: span?.spanContext.traceId });
});

app.get("/metrics", createPrometheusMetricsHandler(obsManager.metrics));

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

const orderRes = await fetch(`${baseUrl}/orders/ord-7`);
const metricsRes = await fetch(`${baseUrl}/metrics`);

console.log("traceparent header:", orderRes.headers.get("traceparent"));
console.log("Order JSON:", await orderRes.json());
console.log("Exported spans:", spanExporter.getFinishedSpans().length);
console.log("Metrics sample:\n" + (await metricsRes.text()).split("\n").slice(0, 6).join("\n"));

await app.shutdown();
```

---

## 3. Explore API: Exported Symbols & Built-In Metrics

### `@rovixjs-internal/observability` Surface

| Category | Verified Exports |
| :--- | :--- |
| **Middleware & Lifecycle** | `observability(optionsOrManager)`, `createObservabilityManager(options)`, `attachObservability(app, options)`, `createObservabilityFeature(options)`, `OBSERVABILITY_TOKEN`, `TRACER_TOKEN`, `METRICS_TOKEN` |
| **W3C Trace Context** | `parseTraceParent`, `parseTraceState`, `serializeTraceParent`, `createRootTraceContext`, `generateTraceId`, `generateSpanId`, `isValidTraceId`, `isValidSpanId` |
| **Tracer & Processors** | `Tracer` (`startSpan`, `startActiveSpan`), `SpanImpl`, `AlwaysOnSampler`, `AlwaysOffSampler`, `ParentBasedSampler`, `TraceIdRatioBasedSampler`, `SimpleSpanProcessor`, `BatchSpanProcessor`, `InMemorySpanExporter`, `ConsoleSpanExporter` |
| **Metrics & Prometheus** | `MetricsRegistry` (`createCounter`, `createGauge`, `createHistogram`, `getMetrics`), `formatPrometheus`, `createPrometheusMetricsHandler`, `InMemoryMetricExporter`, `ConsoleMetricExporter` |
| **Context & AsyncLocalStorage** | `getTraceContext`, `getActiveSpan`, `getMetricsRegistry`, `enableAsyncLocalStorage`, `disableAsyncLocalStorage`, `runWithSpan`, `getCurrentSpan`, `getCurrentTraceContext` |
| **Redaction** | `sanitizeHeaders`, `sanitizeQueryString`, `sanitizeUrl`, `redactSecretsInString`, `DEFAULT_REDACT_HEADERS`, `DEFAULT_REDACT_QUERY_KEYS` |

### Built-In HTTP Metrics Recorded Automatically

| Metric Name | Type | Unit | Standard Labels |
| :--- | :--- | :--- | :--- |
| `http.server.request.count` | Counter | — | `http.request.method`, `http.route`, `http.response.status_code` |
| `http.server.request.duration` | Histogram | seconds | `http.request.method`, `http.route`, `http.response.status_code` |
| `http.server.active_requests` | Gauge | — | `http.request.method` |
| `http.server.errors.count` | Counter | — | `http.request.method`, `http.route`, `error.type` |

---

## 4. Practical Example: Propagating Spans Across Nested Async Services (ALS)

**File:** `src/tracing-als.ts`

```ts
import {
  InMemorySpanExporter,
  SimpleSpanProcessor,
  SpanStatusCode,
  Tracer,
  enableAsyncLocalStorage,
  getCurrentSpan,
  runWithSpan,
} from "@rovixjs-internal/observability";

enableAsyncLocalStorage();
const exporter = new InMemorySpanExporter();
const tracer = new Tracer("payments", "1.0.0", {
  processors: [new SimpleSpanProcessor(exporter)],
});

async function chargeCard(amount: number): Promise<string> {
  const active = getCurrentSpan();
  active?.addEvent("card.authorized", { amount });
  return "tx_9001";
}

const rootSpan = tracer.startSpan("checkout.execute");
try {
  const txId = await runWithSpan(rootSpan, () => chargeCard(49.5));
  rootSpan.setAttribute("transaction.id", txId);
  rootSpan.setStatus({ code: SpanStatusCode.OK });
} finally {
  rootSpan.end();
}

console.log("Span events:", exporter.getFinishedSpans()[0]?.events.length);
```

---

## 5. Practice: Progressive Exercises

### Exercise 1 (Beginner): Secret Redaction on URLs & Headers

- **Objective**: Verify passwords, tokens, and authorization values mask cleanly before hitting spans or logs.
- **Suggested File**: `src/exercises/ex1-redact.ts`

### Exercise 2 (Intermediate): Custom Business Metric + Prometheus Export

- **Objective**: Create a `MetricsRegistry`, record `"orders.created"` with label `{ tier: "pro" }`, and export Prometheus exposition text via `formatPrometheus`.
- **Suggested File**: `src/exercises/ex2-custom-metric.ts`

<details>
<summary>Solutions for Exercises 1 and 2</summary>

**File:** `src/exercises/ex1-redact.ts`

```ts
import { redactSecrets } from "@rovixjs-internal/logger-pino";
import { sanitizeUrl } from "@rovixjs-internal/observability";

console.log(sanitizeUrl("/login?username=ada&password=secret123&token=abc"));
console.log(redactSecrets("Authorization: Bearer top-secret"));
```

**File:** `src/exercises/ex2-custom-metric.ts`

```ts
import { MetricsRegistry, formatPrometheus } from "@rovixjs-internal/observability";

const registry = new MetricsRegistry();
const ordersCounter = registry.createCounter("orders.created", {
  description: "Total completed orders",
});

ordersCounter.add(3, { tier: "pro" });
console.log(formatPrometheus(registry.getMetrics()));
```

</details>

---

## 6. Build: Monitored Order Checkout API Mini-Project

### Objective

Combine `observability`, `requestLogger`, custom business child spans (`SpanKind.INTERNAL`), custom counter metrics, structured in-memory log capture, and a Prometheus `/metrics` endpoint.

**File:** `src/server.ts`

```ts
import { Writable } from "node:stream";
import type { HttpRequest } from "@rovixjs-internal/http";
import { createLogger, getRequestLogger, requestLogger } from "@rovixjs-internal/logger-pino";
import { BadRequestError, createApplication } from "@rovixjs-internal/node";
import {
  InMemorySpanExporter,
  SpanKind,
  SpanStatusCode,
  createObservabilityManager,
  createPrometheusMetricsHandler,
  getActiveSpan,
  observability,
} from "@rovixjs-internal/observability";

const logLines: string[] = [];
const memoryLogStream = new Writable({
  write(chunk: Buffer, _encoding, callback) {
    logLines.push(chunk.toString("utf8").trim());
    callback();
  },
});

const logger = createLogger({
  destination: memoryLogStream,
  level: "info",
  name: "checkout-api",
});

const spanExporter = new InMemorySpanExporter();
const manager = createObservabilityManager({
  serviceName: "checkout-api",
  spanExporters: [spanExporter],
});
const checkoutCounter = manager.metrics.createCounter("checkout.completed");

const app = createApplication({
  bodyParser: true,
  logger: logger.asCoreLogger(),
  observability: observability<{ readonly request: HttpRequest }>(manager),
});

app.use(requestLogger({ logger }));

app.post("/checkout", async (ctx) => {
  const reqLog = getRequestLogger(ctx);
  const parentSpan = getActiveSpan(ctx);

  const body = await ctx.readJson<{ itemId?: unknown; quantity?: unknown }>();
  if (typeof body?.itemId !== "string" || typeof body.quantity !== "number" || body.quantity <= 0) {
    throw new BadRequestError("itemId and positive quantity are required.");
  }

  const childSpan = manager.tracer.startSpan(
    "inventory.reserve",
    { kind: SpanKind.INTERNAL, attributes: { "item.id": body.itemId, quantity: body.quantity } },
    parentSpan?.spanContext,
  );
  childSpan.setStatus({ code: SpanStatusCode.OK });
  childSpan.end();

  checkoutCounter.add(1, { item: body.itemId });
  reqLog.info({ itemId: body.itemId, quantity: body.quantity }, "Checkout processed");

  return ctx.json(
    { accepted: true, itemId: body.itemId, traceId: parentSpan?.spanContext.traceId },
    201,
  );
});

app.get("/metrics", createPrometheusMetricsHandler(manager.metrics));

const addr = await app.listen(0, "127.0.0.1");
const baseUrl = `http://${addr.host}:${String(addr.port)}`;

try {
  const res = await fetch(`${baseUrl}/checkout`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ itemId: "sku-42", quantity: 2 }),
  });

  console.log("POST /checkout:", res.status, await res.json());
  console.log(
    "Spans recorded:",
    spanExporter.getFinishedSpans().map((s) => s.name),
  );
  console.log("Structured log entry:", logLines.at(-1));
} finally {
  await app.shutdown();
  await manager.shutdown();
}
```

---

## 7. Common Mistakes & Troubleshooting

| Symptom | Cause | Solution |
| :--- | :--- | :--- |
| `getActiveSpan(ctx)` returns `undefined` | Omitted `observability: observability(manager)` in options | Pass `observability(manager)` (with `createObservabilityFeature({ manager })` if using DI tokens). |
| TS error `'ctx.span' is of type 'unknown'` | Accessed `ctx.span` directly instead of typed helper | Use `getActiveSpan(ctx)`, `getTraceContext(ctx)`, and `getRequestLogger(ctx)`. |
| Unbounded metric memory growth | Used raw user IDs or dynamic paths as custom metric labels | Always stick to low-cardinality tags (`route`, `status`, `method`). |

---

## 8. Next Steps

- [Logging & Error Correlation](./LOGGING_AND_ERRORS.md) — Configure Pino log redaction and RFC 7807 error logging.
- [Testing Guide](../operations/TESTING.md) — Assert emitted telemetry spans using `InMemorySpanExporter`.
