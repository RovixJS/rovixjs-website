# Observability, Distributed Tracing & Metrics

**Framework Package:** `@rovixjs/observability` (`packages/observability/src/*`)  
**Audience:** Backend Developers, SREs, Platform Engineers  
**Level:** Intermediate  
**Prerequisites:** [Logging & Error Handling](./LOGGING_AND_ERRORS.md), [HTTP & Routing](../http-routing/HTTP_AND_ROUTING.md)  
**Related Guides:** [Production Deployment](../operations/DEPLOYMENT.md), [Testing Guide](../operations/TESTING.md)

---

## 1. What Is This & Why Does It Exist (`ADR-035`)?

`@rovixjs/observability` provides dependency-free (Node built-ins only) distributed tracing, W3C Trace Context propagation (`traceparent`, `tracestate`), OpenTelemetry-aligned HTTP metrics, Prometheus text exposition (`/metrics`), and automatic Pino logger correlation — with zero hot-path overhead unless enabled.

---

## 2. Key Exported API (`@rovixjs/observability`)

| Category | Verified Exports |
| :--- | :--- |
| **Middleware & Lifecycle** | `observability(optionsOrManager)`, `createObservabilityManager(options)`, `attachObservability(app, options)`, `createObservabilityFeature(options)`, `OBSERVABILITY_TOKEN`, `TRACER_TOKEN`, `METRICS_TOKEN` |
| **W3C Trace Context** | `parseTraceParent`, `parseTraceState`, `serializeTraceParent`, `createRootTraceContext`, `generateTraceId`, `generateSpanId`, `isValidTraceId`, `isValidSpanId` |
| **Tracer & Samplers & Processors** | `Tracer`, `SpanImpl`, `AlwaysOnSampler` (`ALWAYS_ON`), `AlwaysOffSampler` (`ALWAYS_OFF`), `ParentBasedSampler` (`PARENT_BASED`), `TraceIdRatioBasedSampler`, `SimpleSpanProcessor`, `BatchSpanProcessor`, `InMemorySpanExporter`, `ConsoleSpanExporter` |
| **Metrics & Prometheus** | `MetricsRegistry`, `formatPrometheus`, `createPrometheusMetricsHandler`, `ConsoleMetricExporter`, `InMemoryMetricExporter` |
| **Request Context & Opt-in ALS** | `getTraceContext`, `setTraceContext`, `getActiveSpan`, `setActiveSpan`, `hasActiveSpan`, `getMetricsRegistry`, `setMetricsRegistry`, `enableAsyncLocalStorage`, `disableAsyncLocalStorage`, `isAsyncLocalStorageEnabled`, `runWithSpan`, `getCurrentSpan`, `getCurrentTraceContext` |
| **Redaction** | `sanitizeHeaders`, `sanitizeQueryString`, `sanitizeUrl`, `redactSecretsInString`, `DEFAULT_REDACT_HEADERS`, `DEFAULT_REDACT_QUERY_KEYS` |

---

## 3. Complete Observability Wiring & `/metrics` Endpoint Example

> [!NOTE]
> `observability(manager)` works both via `createNodeHttpApplication({ observability: ... })` (running early in the request pipeline) **and** inside `features: [createObservabilityFeature({ manager })]` so `manager.shutdown()` flushes pending spans cleanly on `app.shutdown()`.

```typescript
import { createNodeHttpApplication } from "@rovixjs/node";
import {
  BatchSpanProcessor,
  ConsoleSpanExporter,
  ParentBasedSampler,
  TraceIdRatioBasedSampler,
  createObservabilityFeature,
  createObservabilityManager,
  createPrometheusMetricsHandler,
  getTraceContext,
  observability,
  METRICS_TOKEN,
} from "@rovixjs/observability";

const obsManager = createObservabilityManager({
  serviceName: "orders-service",
  maxMetricCardinality: 500, // Bounds distinct metric label combinations against memory exhaustion
  sampler: new ParentBasedSampler({ root: new TraceIdRatioBasedSampler(0.25) }),
  spanProcessors: [
    new BatchSpanProcessor(new ConsoleSpanExporter(), {
      maxQueueSize: 512,
      scheduledDelayMillis: 5000,
    }),
  ],
});

export const app = createNodeHttpApplication({
  // Runs observability middleware early in NodeHttpApplication pipeline
  observability: observability(obsManager),
  // Registers OBSERVABILITY_TOKEN / TRACER_TOKEN / METRICS_TOKEN + LIFO shutdown flush
  features: [createObservabilityFeature({ manager: obsManager })],
  routes: (r) => {
    r.get("/api/orders/:id", (ctx) => {
      const trace = getTraceContext(ctx);
      return ctx.json({
        orderId: ctx.getParam("id"),
        traceId: trace?.traceId ?? null,
        spanId: trace?.spanId ?? null,
      });
    });

    // Expose Prometheus 0.0.4 text format at /metrics
    r.get("/metrics", createPrometheusMetricsHandler(obsManager.metrics));
  },
});

void METRICS_TOKEN;
```

### Standard HTTP Metrics Recorded Automatically (`middleware.ts`)

1. `http.server.request.count` (Counter)
2. `http.server.request.duration` (Histogram, unit `"s"`)
3. `http.server.active_requests` (UpDownCounter / Gauge)
4. `http.server.errors.count` (Counter)

Route labels always normalize to `ctx.route.path` (e.g. `/api/orders/:id`) or `"UNMATCHED"` — **never** raw URLs with arbitrary IDs, preventing cardinality DoS (`ADR-035`). Query strings sanitize sensitive keys matching `DEFAULT_REDACT_QUERY_KEYS`.

---

## 4. Common Mistakes to Avoid

- **Forgetting cardinality protection on custom metrics**: Always pass bounded low-cardinality attributes (`route`, `status`, `method`), never user IDs or raw request paths.
- **Not disposing batch processors on shutdown**: Pair `observability(manager)` with `createObservabilityFeature({ manager })` (or call `await manager.shutdown()` manually) so buffered spans flush before exit.

---

## 5. Next Steps

- [Logging & Error Handling](./LOGGING_AND_ERRORS.md) — Inspect Pino request correlation (`{ traceId, spanId }`).
- [Production Deployment](../operations/DEPLOYMENT.md) — Scrape `/metrics` in Prometheus & configure graceful shutdown.
