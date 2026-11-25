// AUTO-GENERATED from docs/observability/OBSERVABILITY_METRICS.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "observability",
  "title": "Observability, Tracing & Metrics",
  "section": "Observability",
  "description": "W3C traceparent propagation, distributed spans, cardinality-bounded HTTP metrics, Prometheus exposition, and opt-in AsyncLocalStorage.",
  "keywords": [
    "observability",
    "tracing",
    "w3c",
    "metrics",
    "prometheus",
    "span",
    "opentelemetry"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "1-what-is-this-&-why-does-it-exist-adr-035",
      "text": "1. What Is This & Why Does It Exist (`ADR-035`)?",
      "level": 2
    },
    {
      "id": "2-key-exported-api-@rovixjsobservability",
      "text": "2. Key Exported API (`@rovixjs/observability`)",
      "level": 2
    },
    {
      "id": "3-complete-observability-wiring-&-metrics-endpoint-example",
      "text": "3. Complete Observability Wiring & `/metrics` Endpoint Example",
      "level": 2
    },
    {
      "id": "standard-http-metrics-recorded-automatically-middlewarets",
      "text": "Standard HTTP Metrics Recorded Automatically (`middleware.ts`)",
      "level": 3
    },
    {
      "id": "4-common-mistakes-to-avoid",
      "text": "4. Common Mistakes to Avoid",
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
      "title": "1. What Is This & Why Does It Exist (`ADR-035`)?",
      "text": "`@rovixjs/observability` provides dependency-free (Node built-ins only) distributed tracing, W3C Trace Context propagation (`traceparent`, `tracestate`), OpenTelemetry-aligned HTTP metrics, Prometheus text exposition (`/metrics`), and automatic Pino logger correlation — with zero hot-path overhead unless enabled."
    },
    {
      "title": "2. Key Exported API (`@rovixjs/observability`)",
      "table": {
        "headers": [
          "Category",
          "Verified Exports"
        ],
        "rows": [
          [
            "**Middleware & Lifecycle**",
            "`observability(optionsOrManager)`, `createObservabilityManager(options)`, `attachObservability(app, options)`, `createObservabilityFeature(options)`, `OBSERVABILITY_TOKEN`, `TRACER_TOKEN`, `METRICS_TOKEN`"
          ],
          [
            "**W3C Trace Context**",
            "`parseTraceParent`, `parseTraceState`, `serializeTraceParent`, `createRootTraceContext`, `generateTraceId`, `generateSpanId`, `isValidTraceId`, `isValidSpanId`"
          ],
          [
            "**Tracer & Samplers & Processors**",
            "`Tracer`, `SpanImpl`, `AlwaysOnSampler` (`ALWAYS_ON`), `AlwaysOffSampler` (`ALWAYS_OFF`), `ParentBasedSampler` (`PARENT_BASED`), `TraceIdRatioBasedSampler`, `SimpleSpanProcessor`, `BatchSpanProcessor`, `InMemorySpanExporter`, `ConsoleSpanExporter`"
          ],
          [
            "**Metrics & Prometheus**",
            "`MetricsRegistry`, `formatPrometheus`, `createPrometheusMetricsHandler`, `ConsoleMetricExporter`, `InMemoryMetricExporter`"
          ],
          [
            "**Request Context & Opt-in ALS**",
            "`getTraceContext`, `setTraceContext`, `getActiveSpan`, `setActiveSpan`, `hasActiveSpan`, `getMetricsRegistry`, `setMetricsRegistry`, `enableAsyncLocalStorage`, `disableAsyncLocalStorage`, `isAsyncLocalStorageEnabled`, `runWithSpan`, `getCurrentSpan`, `getCurrentTraceContext`"
          ],
          [
            "**Redaction**",
            "`sanitizeHeaders`, `sanitizeQueryString`, `sanitizeUrl`, `redactSecretsInString`, `DEFAULT_REDACT_HEADERS`, `DEFAULT_REDACT_QUERY_KEYS`"
          ]
        ]
      }
    },
    {
      "title": "3. Complete Observability Wiring & `/metrics` Endpoint Example",
      "callout": {
        "type": "note",
        "text": "`observability(manager)` works both via `createNodeHttpApplication({ observability: ... })` (running early in the request pipeline) **and** inside `features: [createObservabilityFeature({ manager })]` so `manager.shutdown()` flushes pending spans cleanly on `app.shutdown()`."
      },
      "code": {
        "id": "observability-code-1",
        "language": "typescript",
        "filename": "observability-1.ts",
        "content": "import { createNodeHttpApplication } from \"@rovixjs/node\";\nimport {\n  BatchSpanProcessor,\n  ConsoleSpanExporter,\n  ParentBasedSampler,\n  TraceIdRatioBasedSampler,\n  createObservabilityFeature,\n  createObservabilityManager,\n  createPrometheusMetricsHandler,\n  getTraceContext,\n  observability,\n  METRICS_TOKEN,\n} from \"@rovixjs/observability\";\n\nconst obsManager = createObservabilityManager({\n  serviceName: \"orders-service\",\n  maxMetricCardinality: 500, // Bounds distinct metric label combinations against memory exhaustion\n  sampler: new ParentBasedSampler({ root: new TraceIdRatioBasedSampler(0.25) }),\n  spanProcessors: [\n    new BatchSpanProcessor(new ConsoleSpanExporter(), {\n      maxQueueSize: 512,\n      scheduledDelayMillis: 5000,\n    }),\n  ],\n});\n\nexport const app = createNodeHttpApplication({\n  // Runs observability middleware early in NodeHttpApplication pipeline\n  observability: observability(obsManager),\n  // Registers OBSERVABILITY_TOKEN / TRACER_TOKEN / METRICS_TOKEN + LIFO shutdown flush\n  features: [createObservabilityFeature({ manager: obsManager })],\n  routes: (r) => {\n    r.get(\"/api/orders/:id\", (ctx) => {\n      const trace = getTraceContext(ctx);\n      return ctx.json({\n        orderId: ctx.getParam(\"id\"),\n        traceId: trace?.traceId ?? null,\n        spanId: trace?.spanId ?? null,\n      });\n    });\n\n    // Expose Prometheus 0.0.4 text format at /metrics\n    r.get(\"/metrics\", createPrometheusMetricsHandler(obsManager.metrics));\n  },\n});\n\nvoid METRICS_TOKEN;",
        "executable": true,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs/* definitions"
      }
    },
    {
      "title": "Standard HTTP Metrics Recorded Automatically (`middleware.ts`)",
      "list": [
        "`http.server.request.count` (Counter)",
        "`http.server.request.duration` (Histogram, unit `\"s\"`)",
        "`http.server.active_requests` (UpDownCounter / Gauge)",
        "`http.server.errors.count` (Counter)"
      ],
      "text": "Route labels always normalize to `ctx.route.path` (e.g. `/api/orders/:id`) or `\"UNMATCHED\"` — **never** raw URLs with arbitrary IDs, preventing cardinality DoS (`ADR-035`). Query strings sanitize sensitive keys matching `DEFAULT_REDACT_QUERY_KEYS`."
    },
    {
      "title": "4. Common Mistakes to Avoid",
      "list": [
        "**Forgetting cardinality protection on custom metrics**: Always pass bounded low-cardinality attributes (`route`, `status`, `method`), never user IDs or raw request paths.",
        "**Not disposing batch processors on shutdown**: Pair `observability(manager)` with `createObservabilityFeature({ manager })` (or call `await manager.shutdown()` manually) so buffered spans flush before exit."
      ]
    },
    {
      "title": "5. Next Steps",
      "list": [
        "[Logging & Error Handling](/docs/logging-and-error-handling) — Inspect Pino request correlation (`{ traceId, spanId }`).",
        "[Production Deployment](/docs/deployment) — Scrape `/metrics` in Prometheus & configure graceful shutdown."
      ]
    }
  ]
};

export default doc;
