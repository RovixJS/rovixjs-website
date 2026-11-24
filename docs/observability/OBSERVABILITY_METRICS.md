# RovixJS Observability, Distributed Tracing & Prometheus Metrics

**Framework Package:** `@rovixjs/observability` (`@rovixjs-internal/observability`), `@rovixjs/http`  
**Audience:** Backend Engineers, DevOps, Site Reliability Engineers (SREs), Platform Architects  
**Standards Covered:** W3C Trace Context (RFC standard `traceparent`), OpenTelemetry-compatible Spans, Prometheus Text Exposition (v0.0.4)  
**Verification:** Verified against `packages/observability/src/*` and monorepo unit test suites (36 tests)  

---

## 1. What Is This & Why Does It Exist?

In high-throughput microservice environments, understanding performance bottlenecks and diagnosing transient failures requires observing systems across two essential axes:

1. **Distributed Tracing (Request-Centric)**: Tracking a single discrete transaction as it hops through routers, controller handlers, database connections, and external APIs. This allows engineers to identify which exact operation created latency spikes.
2. **Aggregated Metrics (System-Centric)**: Continuously recording numeric time-series indicators—such as throughput (counter), active database connections (gauge), and request duration percentiles (p50, p95, p99 histogram)—to evaluate systemic health over time.

RovixJS provides a built-in, zero-dependency observability subsystem compliant with the **W3C Trace Context specification** and **OpenTelemetry** semantic conventions, accompanied by a Prometheus-compatible in-memory registry.

---

## 2. Distributed Tracing with W3C Trace Context

RovixJS natively accepts and propagates the standard W3C `traceparent` header across HTTP boundaries:

```text
format:  version-traceId-spanId-traceFlags
example: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
```

- `version`: Two-character hex identifier (`00`).
- `traceId`: 16-byte (32-character hex) unique identifier for the entire distributed trace.
- `spanId`: 8-byte (16-character hex) unique identifier for the specific hop or sub-operation.
- `traceFlags`: 8-bit bitmap (`01` indicates the trace was sampled).

### 2.1. Creating Custom Spans in Domain Services

To trace internal operations within your domain services, inject the `TRACER_TOKEN` into your service constructor. Custom child spans record attributes, timestamps, and status codes using the strongly-typed `SpanStatusCode` enum:

```typescript
import { TRACER_TOKEN, SpanStatusCode } from "@rovixjs/observability";
import type { Tracer } from "@rovixjs/observability";

export class OrderService {
  // Declare constructor injection metadata without decorators
  static readonly inject = [TRACER_TOKEN] as const;

  constructor(private readonly tracer: Tracer) {}

  async checkout(orderId: string, items: string[]): Promise<void> {
    // 1. Start a named child span with initial attributes
    const span = this.tracer.startSpan("order.checkout", {
      attributes: {
        "order.id": orderId,
        "order.items_count": items.length,
      },
    });

    try {
      // 2. Add intermediate milestone events
      await this.reserveInventory(items);
      span.addEvent("inventory.reserved", { "inventory.count": items.length });

      await this.processPayment();
      
      // 3. Set verified status using the numeric SpanStatusCode enum
      span.setStatus({ code: SpanStatusCode.OK });
    } catch (err: unknown) {
      const error = err instanceof Error ? err : new Error(String(err));
      
      // 4. Record exception details and update status to ERROR
      span.recordException(error);
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error.message,
      });
      throw error;
    } finally {
      // 5. Always end spans in a finally block to record accurate elapsed duration
      span.end();
    }
  }

  private async reserveInventory(items: string[]): Promise<void> {
    // Inventory reservation logic
  }

  private async processPayment(): Promise<void> {
    // Payment gateway logic
  }
}
```

> [!IMPORTANT]
> Always use `SpanStatusCode.OK` (`1`) and `SpanStatusCode.ERROR` (`2`) exported from `@rovixjs/observability`. Do not pass string literals (`"OK"`, `"ERROR"`), as `SpanStatus.code` is typed strictly to the `SpanStatusCode` numeric enum.

---

## 3. Prometheus Metrics Registry (`MetricsRegistry`)

RovixJS provides a high-performance in-memory metrics registry designed for thread-safe metric tracking, cardinality protection, and zero-allocation updates.

### 3.1. Defining Counters, Gauges, and Histograms

The `MetricsRegistry` supports three standard metric types. In contrast to legacy libraries, the first argument is always the metric name string, followed by an optional configuration object:

```typescript
import { MetricsRegistry } from "@rovixjs/observability";

export const metrics = new MetricsRegistry({
  maxCardinality: 1000, // Caps attribute combinations to prevent memory exhaustion
});

// 1. Counter: Monotonically increasing number (cannot decrease)
export const httpRequestsTotal = metrics.createCounter("http_requests_total", {
  description: "Total number of HTTP requests processed",
  unit: "requests",
});

// Increment counter with multidimensional attributes
httpRequestsTotal.add(1, {
  method: "GET",
  status: 200,
  route: "/api/users",
});

// 2. Gauge: Value that can increase or decrease dynamically
export const activeDatabaseConnections = metrics.createGauge("db_active_connections", {
  description: "Current number of active connections in pool",
  unit: "connections",
});

// Set absolute value or increment/decrement
activeDatabaseConnections.set(8, { pool: "primary" });
activeDatabaseConnections.add(-1, { pool: "primary" });

// 3. Histogram: Samples observations into statistical upper-bound buckets
export const httpRequestDurationSeconds = metrics.createHistogram("http_request_duration_seconds", {
  description: "HTTP request latency in seconds",
  unit: "seconds",
  boundaries: [0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1.0, 2.5, 5.0],
});

// Record duration observations with attributes
httpRequestDurationSeconds.record(0.0185, {
  method: "POST",
  route: "/api/orders",
});
```

### 3.2. Metric Signatures Reference

| Metric Kind | Factory Method | Record Method | Notes |
|---|---|---|---|
| **Counter** | `createCounter(name: string, options?: MetricOptions): Counter` | `counter.add(value: number, attributes?: MetricAttributes): void` | `value` must be non-negative (`>= 0`). |
| **Gauge** | `createGauge(name: string, options?: MetricOptions): Gauge` | `gauge.set(value: number, attributes?: MetricAttributes): void`<br/>`gauge.add(delta: number, attributes?: MetricAttributes): void` | `Gauge` is an `UpDownCounter` allowing positive and negative adjustments. |
| **Histogram** | `createHistogram(name: string, options?: HistogramOptions): Histogram` | `histogram.record(value: number, attributes?: MetricAttributes): void` | `boundaries` specifies ascending threshold array. Default boundaries: `[0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10]`. |

---

## 4. Exposing the Standard `/metrics` Endpoint

Prometheus agents scrape HTTP endpoints exposed by applications. RovixJS includes a native formatter producing Prometheus Text Exposition format v0.0.4.

```typescript
import { createPrometheusMetricsHandler } from "@rovixjs/observability";
import { createRouter } from "@rovixjs/router";
import { metrics } from "./telemetry.js";

export const metricsRouter = createRouter((r) => {
  // Mount GET /metrics route returning text/plain; version=0.0.4
  r.get("/metrics", createPrometheusMetricsHandler(metrics));
});
```

### 4.1. Sample Prometheus Exposition Output

When scraped via `curl http://localhost:3000/metrics`:

```prometheus
# HELP http_requests_total Total number of HTTP requests processed
# TYPE http_requests_total counter
http_requests_total{method="GET",route="/api/users",status="200"} 1420
http_requests_total{method="POST",route="/api/orders",status="201"} 85

# HELP db_active_connections Current number of active connections in pool
# TYPE db_active_connections gauge
db_active_connections{pool="primary"} 7

# HELP http_request_duration_seconds HTTP request latency in seconds
# TYPE http_request_duration_seconds histogram
http_request_duration_seconds_bucket{method="POST",route="/api/orders",le="0.005"} 12
http_request_duration_seconds_bucket{method="POST",route="/api/orders",le="0.01"} 45
http_request_duration_seconds_bucket{method="POST",route="/api/orders",le="0.025"} 78
http_request_duration_seconds_bucket{method="POST",route="/api/orders",le="0.05"} 84
http_request_duration_seconds_bucket{method="POST",route="/api/orders",le="+Inf"} 85
http_request_duration_seconds_sum{method="POST",route="/api/orders"} 1.4285
http_request_duration_seconds_count{method="POST",route="/api/orders"} 85
```

---

## 5. Automated HTTP Middleware (`observability`)

For turn-key monitoring without manual instrumentation on every route, RovixJS provides an automated middleware:

```typescript
import { observability } from "@rovixjs/observability";
import { createNodeHttpApplication } from "@rovixjs/node";

export const app = createNodeHttpApplication({
  configuration: configSnapshot,
});

// Register global observability middleware
app.use(
  observability({
    serviceName: "billing-service",
    propagateResponseHeaders: true, // Echoes traceparent in response headers
    redactHeaders: ["authorization", "cookie", "x-api-key"], // Masks credentials
    redactQueryKeys: ["token", "secret"],
  })
);
```

The middleware automatically:
1. Inspects incoming `traceparent` headers, continuing existing traces or generating a new root context.
2. Creates an `INTERNAL` or `SERVER` span matching route lifecycle.
3. Automatically increments `http_requests_total` and samples durations in `http_request_duration_seconds`.
4. Stamps response headers with correlation metadata.

---

## 6. Common Pitfalls & Developer Mistakes

1. **Passing Object Dictionaries to `createCounter`**:
   - ❌ *Incorrect*: `metrics.createCounter({ name: "reqs", help: "..." })`
   - ✅ *Correct*: `metrics.createCounter("reqs", { description: "..." })`
2. **Using String Literals for `SpanStatusCode`**:
   - ❌ *Incorrect*: `span.setStatus({ code: "OK" })`
   - ✅ *Correct*: `span.setStatus({ code: SpanStatusCode.OK })`
3. **Unbounded Metric Label Cardinality**:
   - ❌ *Incorrect*: Stamping metrics with raw user IDs (`{ userId: "12345" }`), which creates thousands of unique map keys and triggers memory exhaustion.
   - ✅ *Correct*: Restrict attributes to low-cardinality enum values (`method`, `statusCode`, `route`).
4. **Forgetting to End Spans**:
   - ❌ *Incorrect*: Calling `span.end()` only inside `try` block. If an exception is thrown, the span is never closed and leaks duration tracking.
   - ✅ *Correct*: Always place `span.end()` inside a `finally` block.

---

## 7. Next Steps & Related Documentation

- Review the [Logging & Error Handling Guide](../observability/LOGGING_AND_ERRORS.md) for structured Pino logs with correlation IDs.
- Follow the [Production Deployment Guide](../operations/DEPLOYMENT.md) for Kubernetes Prometheus scraping annotations.
- Explore the [Defense-in-Depth Security Suite](../security/SECURITY.md) for header redaction best practices.
