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
      "id": "1-learn-the-three-pillars-of-telemetry-adr-035",
      "text": "1. Learn: The Three Pillars of Telemetry (`ADR-035`)",
      "level": 2
    },
    {
      "id": "critical-architectural-rules",
      "text": "Critical Architectural Rules",
      "level": 3
    },
    {
      "id": "2-quick-start-tracing-+-logging-+-metrics-together",
      "text": "2. Quick Start: Tracing + Logging + `/metrics` Together",
      "level": 2
    },
    {
      "id": "3-explore-api-exported-symbols-&-built-in-metrics",
      "text": "3. Explore API: Exported Symbols & Built-In Metrics",
      "level": 2
    },
    {
      "id": "@rovixjs-internalobservability-surface",
      "text": "`@rovixjs-internal/observability` Surface",
      "level": 3
    },
    {
      "id": "built-in-http-metrics-recorded-automatically",
      "text": "Built-In HTTP Metrics Recorded Automatically",
      "level": 3
    },
    {
      "id": "4-practical-example-propagating-spans-across-nested-async-services-als",
      "text": "4. Practical Example: Propagating Spans Across Nested Async Services (ALS)",
      "level": 2
    },
    {
      "id": "5-practice-progressive-exercises",
      "text": "5. Practice: Progressive Exercises",
      "level": 2
    },
    {
      "id": "exercise-1-beginner-secret-redaction-on-urls-&-headers",
      "text": "Exercise 1 (Beginner): Secret Redaction on URLs & Headers",
      "level": 3
    },
    {
      "id": "exercise-2-intermediate-custom-business-metric-+-prometheus-export",
      "text": "Exercise 2 (Intermediate): Custom Business Metric + Prometheus Export",
      "level": 3
    },
    {
      "id": "6-build-monitored-order-checkout-api-mini-project",
      "text": "6. Build: Monitored Order Checkout API Mini-Project",
      "level": 2
    },
    {
      "id": "objective",
      "text": "Objective",
      "level": 3
    },
    {
      "id": "7-common-mistakes-&-troubleshooting",
      "text": "7. Common Mistakes & Troubleshooting",
      "level": 2
    },
    {
      "id": "8-next-steps",
      "text": "8. Next Steps",
      "level": 2
    }
  ],
  "sections": [
    {
      "title": "1. Learn: The Three Pillars of Telemetry (`ADR-035`)",
      "text": "`@rovixjs-internal/observability` delivers dependency-free (Node built-ins only), OpenTelemetry-aligned distributed tracing, W3C Trace Context propagation (`traceparent`, `tracestate`), cardinality-guarded HTTP metrics, Prometheus text exposition (`/metrics`), and automatic correlation with `@rovixjs-internal/logger-pino`.",
      "code": {
        "id": "observability-code-1",
        "language": "text",
        "content": "┌────────────────────────────────────────────────────────────────────────┐\n│                        TELEMETRY TRIAD                                 │\n├──────────────────┬─────────────────────────────┬───────────────────────┤\n│ Logs             │ Traces                      │ Metrics               │\n│ (Discrete Events)│ (Context & Causality Graph) │ (Bounded Aggregates)  │\n├──────────────────┼─────────────────────────────┼───────────────────────┤\n│ What happened?   │ Where and how long?         │ How much / how fast?  │\n│ pino + reqId +   │ Root/child spans shared     │ Counters, gauges,     │\n│ traceId / spanId │ via W3C traceparent         │ latency histograms    │\n└──────────────────┴─────────────────────────────┴───────────────────────┘",
        "executable": false,
        "verificationType": "none",
        "skipReason": "non-code-artifact",
        "verificationNotes": "Configuration, template, diagram, or terminal output illustration"
      }
    },
    {
      "title": "Critical Architectural Rules",
      "headingLevel": 3,
      "list": [
        "**Middleware Ordering Matters**: Pass `observability()` in `createApplication({ observability })` (so it runs **before** global `app.use(requestLogger())`), guaranteeing `traceId` and `spanId` exist before the child logger binds.",
        "**Typed Context Accessors**: `ctx.span` and `ctx.logger` are typed `unknown` on generic `RouteContext`. Always call **`getActiveSpan(ctx)`** / **`getTraceContext(ctx)`** / **`getRequestLogger(ctx)`** for full TypeScript types without unsafe casts.",
        "**Cardinality Guards**: Built-in HTTP metrics label `http.route` using matched route patterns (`/orders/:id` or `\"UNMATCHED\"`) — never raw dynamic URLs — preventing unbounded metric explosion."
      ]
    },
    {
      "title": "2. Quick Start: Tracing + Logging + `/metrics` Together",
      "callout": {
        "type": "note",
        "text": "Under TypeScript `exactOptionalPropertyTypes: true`, type-parameterize `observability<{ readonly request: HttpRequest }>(manager)` when assigning to `createApplication({ observability })`. Running `src/observability-quickstart.ts` with `requestLogger()` also requires installing the optional peer dependency `pino` (`pnpm add pino`)."
      }
    },
    {
      "text": "**File:** `src/observability-quickstart.ts`",
      "code": {
        "id": "observability-code-2",
        "language": "typescript",
        "filename": "src/observability-quickstart.ts",
        "content": "import type { HttpRequest } from \"@rovixjs-internal/http\";\nimport { createLogger, getRequestLogger, requestLogger } from \"@rovixjs-internal/logger-pino\";\nimport { createApplication } from \"@rovixjs-internal/node\";\nimport {\n  InMemorySpanExporter,\n  createObservabilityManager,\n  createPrometheusMetricsHandler,\n  getActiveSpan,\n  observability,\n} from \"@rovixjs-internal/observability\";\n\nconst spanExporter = new InMemorySpanExporter();\nconst obsManager = createObservabilityManager({\n  serviceName: \"orders-service\",\n  spanExporters: [spanExporter],\n});\n\nconst logger = createLogger({ level: \"info\", name: \"orders-service\" });\n\nconst app = createApplication({\n  observability: observability<{ readonly request: HttpRequest }>(obsManager),\n});\n\napp.use(requestLogger({ logger }));\n\napp.get(\"/orders/:id\", (ctx) => {\n  const span = getActiveSpan(ctx);\n  span?.setAttribute(\"order.id\", ctx.getParam(\"id\") ?? \"unknown\");\n\n  const log = getRequestLogger(ctx);\n  log.info({ orderId: ctx.getParam(\"id\") }, \"Fetched order\");\n\n  return ctx.json({ id: ctx.getParam(\"id\"), traceId: span?.spanContext.traceId });\n});\n\napp.get(\"/metrics\", createPrometheusMetricsHandler(obsManager.metrics));\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\nconst orderRes = await fetch(`${baseUrl}/orders/ord-7`);\nconst metricsRes = await fetch(`${baseUrl}/metrics`);\n\nconsole.log(\"traceparent header:\", orderRes.headers.get(\"traceparent\"));\nconsole.log(\"Order JSON:\", await orderRes.json());\nconsole.log(\"Exported spans:\", spanExporter.getFinishedSpans().length);\nconsole.log(\"Metrics sample:\\n\" + (await metricsRes.text()).split(\"\\n\").slice(0, 6).join(\"\\n\"));\n\nawait app.shutdown();",
        "executable": true,
        "verificationType": "execute",
        "requiresExternal": true,
        "verificationNotes": "Executable Markdown tutorial (compiles strictly; runtime requires optional peer or external service)"
      }
    },
    {
      "title": "3. Explore API: Exported Symbols & Built-In Metrics"
    },
    {
      "title": "`@rovixjs-internal/observability` Surface",
      "headingLevel": 3,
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
            "**Tracer & Processors**",
            "`Tracer` (`startSpan`, `startActiveSpan`), `SpanImpl`, `AlwaysOnSampler`, `AlwaysOffSampler`, `ParentBasedSampler`, `TraceIdRatioBasedSampler`, `SimpleSpanProcessor`, `BatchSpanProcessor`, `InMemorySpanExporter`, `ConsoleSpanExporter`"
          ],
          [
            "**Metrics & Prometheus**",
            "`MetricsRegistry` (`createCounter`, `createGauge`, `createHistogram`, `getMetrics`), `formatPrometheus`, `createPrometheusMetricsHandler`, `InMemoryMetricExporter`, `ConsoleMetricExporter`"
          ],
          [
            "**Context & AsyncLocalStorage**",
            "`getTraceContext`, `getActiveSpan`, `getMetricsRegistry`, `enableAsyncLocalStorage`, `disableAsyncLocalStorage`, `runWithSpan`, `getCurrentSpan`, `getCurrentTraceContext`"
          ],
          [
            "**Redaction**",
            "`sanitizeHeaders`, `sanitizeQueryString`, `sanitizeUrl`, `redactSecretsInString`, `DEFAULT_REDACT_HEADERS`, `DEFAULT_REDACT_QUERY_KEYS`"
          ]
        ]
      }
    },
    {
      "title": "Built-In HTTP Metrics Recorded Automatically",
      "headingLevel": 3,
      "table": {
        "headers": [
          "Metric Name",
          "Type",
          "Unit",
          "Standard Labels"
        ],
        "rows": [
          [
            "`http.server.request.count`",
            "Counter",
            "—",
            "`http.request.method`, `http.route`, `http.response.status_code`"
          ],
          [
            "`http.server.request.duration`",
            "Histogram",
            "seconds",
            "`http.request.method`, `http.route`, `http.response.status_code`"
          ],
          [
            "`http.server.active_requests`",
            "Gauge",
            "—",
            "`http.request.method`"
          ],
          [
            "`http.server.errors.count`",
            "Counter",
            "—",
            "`http.request.method`, `http.route`, `error.type`"
          ]
        ]
      }
    },
    {
      "title": "4. Practical Example: Propagating Spans Across Nested Async Services (ALS)",
      "text": "**File:** `src/tracing-als.ts`",
      "code": {
        "id": "observability-code-3",
        "language": "typescript",
        "filename": "src/tracing-als.ts",
        "content": "import {\n  InMemorySpanExporter,\n  SimpleSpanProcessor,\n  SpanStatusCode,\n  Tracer,\n  enableAsyncLocalStorage,\n  getCurrentSpan,\n  runWithSpan,\n} from \"@rovixjs-internal/observability\";\n\nenableAsyncLocalStorage();\nconst exporter = new InMemorySpanExporter();\nconst tracer = new Tracer(\"payments\", \"1.0.0\", {\n  processors: [new SimpleSpanProcessor(exporter)],\n});\n\nasync function chargeCard(amount: number): Promise<string> {\n  const active = getCurrentSpan();\n  active?.addEvent(\"card.authorized\", { amount });\n  return \"tx_9001\";\n}\n\nconst rootSpan = tracer.startSpan(\"checkout.execute\");\ntry {\n  const txId = await runWithSpan(rootSpan, () => chargeCard(49.5));\n  rootSpan.setAttribute(\"transaction.id\", txId);\n  rootSpan.setStatus({ code: SpanStatusCode.OK });\n} finally {\n  rootSpan.end();\n}\n\nconsole.log(\"Span events:\", exporter.getFinishedSpans()[0]?.events.length);",
        "executable": false,
        "verificationType": "compile",
        "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
      }
    },
    {
      "title": "5. Practice: Progressive Exercises"
    },
    {
      "title": "Exercise 1 (Beginner): Secret Redaction on URLs & Headers",
      "headingLevel": 3,
      "list": [
        "**Objective**: Verify passwords, tokens, and authorization values mask cleanly before hitting spans or logs.",
        "**Suggested File**: `src/exercises/ex1-redact.ts`"
      ]
    },
    {
      "title": "Exercise 2 (Intermediate): Custom Business Metric + Prometheus Export",
      "headingLevel": 3,
      "list": [
        "**Objective**: Create a `MetricsRegistry`, record `\"orders.created\"` with label `{ tier: \"pro\" }`, and export Prometheus exposition text via `formatPrometheus`.",
        "**Suggested File**: `src/exercises/ex2-custom-metric.ts`"
      ]
    },
    {
      "details": {
        "summary": "Solutions for Exercises 1 and 2",
        "sections": [
          {
            "text": "**File:** `src/exercises/ex1-redact.ts`",
            "code": {
              "id": "observability-code-4",
              "language": "typescript",
              "filename": "src/exercises/ex1-redact.ts",
              "content": "import { redactSecrets } from \"@rovixjs-internal/logger-pino\";\nimport { sanitizeUrl } from \"@rovixjs-internal/observability\";\n\nconsole.log(sanitizeUrl(\"/login?username=ada&password=secret123&token=abc\"));\nconsole.log(redactSecrets(\"Authorization: Bearer top-secret\"));",
              "executable": false,
              "verificationType": "compile",
              "requiresExternal": true,
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          },
          {
            "text": "**File:** `src/exercises/ex2-custom-metric.ts`",
            "code": {
              "id": "observability-code-5",
              "language": "typescript",
              "filename": "src/exercises/ex2-custom-metric.ts",
              "content": "import { MetricsRegistry, formatPrometheus } from \"@rovixjs-internal/observability\";\n\nconst registry = new MetricsRegistry();\nconst ordersCounter = registry.createCounter(\"orders.created\", {\n  description: \"Total completed orders\",\n});\n\nordersCounter.add(3, { tier: \"pro\" });\nconsole.log(formatPrometheus(registry.getMetrics()));",
              "executable": false,
              "verificationType": "compile",
              "verificationNotes": "TypeScript snippet compiled against installed @rovixjs-internal/* definitions"
            }
          }
        ]
      }
    },
    {
      "title": "6. Build: Monitored Order Checkout API Mini-Project"
    },
    {
      "title": "Objective",
      "headingLevel": 3,
      "text": "Combine `observability`, `requestLogger`, custom business child spans (`SpanKind.INTERNAL`), custom counter metrics, structured in-memory log capture, and a Prometheus `/metrics` endpoint."
    },
    {
      "text": "**File:** `src/server.ts`",
      "code": {
        "id": "observability-code-6",
        "language": "typescript",
        "filename": "src/server.ts",
        "content": "import { Writable } from \"node:stream\";\nimport type { HttpRequest } from \"@rovixjs-internal/http\";\nimport { createLogger, getRequestLogger, requestLogger } from \"@rovixjs-internal/logger-pino\";\nimport { BadRequestError, createApplication } from \"@rovixjs-internal/node\";\nimport {\n  InMemorySpanExporter,\n  SpanKind,\n  SpanStatusCode,\n  createObservabilityManager,\n  createPrometheusMetricsHandler,\n  getActiveSpan,\n  observability,\n} from \"@rovixjs-internal/observability\";\n\nconst logLines: string[] = [];\nconst memoryLogStream = new Writable({\n  write(chunk: Buffer, _encoding, callback) {\n    logLines.push(chunk.toString(\"utf8\").trim());\n    callback();\n  },\n});\n\nconst logger = createLogger({\n  destination: memoryLogStream,\n  level: \"info\",\n  name: \"checkout-api\",\n});\n\nconst spanExporter = new InMemorySpanExporter();\nconst manager = createObservabilityManager({\n  serviceName: \"checkout-api\",\n  spanExporters: [spanExporter],\n});\nconst checkoutCounter = manager.metrics.createCounter(\"checkout.completed\");\n\nconst app = createApplication({\n  bodyParser: true,\n  logger: logger.asCoreLogger(),\n  observability: observability<{ readonly request: HttpRequest }>(manager),\n});\n\napp.use(requestLogger({ logger }));\n\napp.post(\"/checkout\", async (ctx) => {\n  const reqLog = getRequestLogger(ctx);\n  const parentSpan = getActiveSpan(ctx);\n\n  const body = await ctx.readJson<{ itemId?: unknown; quantity?: unknown }>();\n  if (typeof body?.itemId !== \"string\" || typeof body.quantity !== \"number\" || body.quantity <= 0) {\n    throw new BadRequestError(\"itemId and positive quantity are required.\");\n  }\n\n  const childSpan = manager.tracer.startSpan(\n    \"inventory.reserve\",\n    { kind: SpanKind.INTERNAL, attributes: { \"item.id\": body.itemId, quantity: body.quantity } },\n    parentSpan?.spanContext,\n  );\n  childSpan.setStatus({ code: SpanStatusCode.OK });\n  childSpan.end();\n\n  checkoutCounter.add(1, { item: body.itemId });\n  reqLog.info({ itemId: body.itemId, quantity: body.quantity }, \"Checkout processed\");\n\n  return ctx.json(\n    { accepted: true, itemId: body.itemId, traceId: parentSpan?.spanContext.traceId },\n    201,\n  );\n});\n\napp.get(\"/metrics\", createPrometheusMetricsHandler(manager.metrics));\n\nconst addr = await app.listen(0, \"127.0.0.1\");\nconst baseUrl = `http://${addr.host}:${String(addr.port)}`;\n\ntry {\n  const res = await fetch(`${baseUrl}/checkout`, {\n    method: \"POST\",\n    headers: { \"content-type\": \"application/json\" },\n    body: JSON.stringify({ itemId: \"sku-42\", quantity: 2 }),\n  });\n\n  console.log(\"POST /checkout:\", res.status, await res.json());\n  console.log(\n    \"Spans recorded:\",\n    spanExporter.getFinishedSpans().map((s) => s.name),\n  );\n  console.log(\"Structured log entry:\", logLines.at(-1));\n} finally {\n  await app.shutdown();\n  await manager.shutdown();\n}",
        "executable": true,
        "verificationType": "execute",
        "requiresExternal": true,
        "verificationNotes": "Executable Markdown tutorial (compiles strictly; runtime requires optional peer or external service)"
      }
    },
    {
      "title": "7. Common Mistakes & Troubleshooting",
      "table": {
        "headers": [
          "Symptom",
          "Cause",
          "Solution"
        ],
        "rows": [
          [
            "`getActiveSpan(ctx)` returns `undefined`",
            "Omitted `observability: observability(manager)` in options",
            "Pass `observability(manager)` (with `createObservabilityFeature({ manager })` if using DI tokens)."
          ],
          [
            "TS error `'ctx.span' is of type 'unknown'`",
            "Accessed `ctx.span` directly instead of typed helper",
            "Use `getActiveSpan(ctx)`, `getTraceContext(ctx)`, and `getRequestLogger(ctx)`."
          ],
          [
            "Unbounded metric memory growth",
            "Used raw user IDs or dynamic paths as custom metric labels",
            "Always stick to low-cardinality tags (`route`, `status`, `method`)."
          ]
        ]
      }
    },
    {
      "title": "8. Next Steps",
      "list": [
        "[Logging & Error Correlation](/docs/logging-and-error-handling) — Configure Pino log redaction and RFC 7807 error logging.",
        "[Testing Guide](/docs/testing) — Assert emitted telemetry spans using `InMemorySpanExporter`."
      ]
    }
  ]
};

export default doc;
