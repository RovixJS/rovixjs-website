// AUTO-GENERATED from docs/api-reference/API_OBSERVABILITY_LOGGING.md via scripts/sync-docs.mjs. Do not edit manually.
import type { DocItem } from "../types.js";

const doc: DocItem = {
  "slug": "api-observability-logging",
  "title": "API Reference — Logging & Observability",
  "section": "API Reference",
  "description": "Complete AST-verified symbol reference for @rovixjs-internal/logger-pino and @rovixjs-internal/observability (119 exports).",
  "keywords": [
    "api",
    "logger-pino",
    "observability",
    "Tracer",
    "MetricsRegistry",
    "formatPrometheus"
  ],
  "status": "stable",
  "headings": [
    {
      "id": "packages-covered",
      "text": "Packages Covered",
      "level": 2
    },
    {
      "id": "@rovixjs-internallogger-pino",
      "text": "`@rovixjs-internal/logger-pino`",
      "level": 2
    },
    {
      "id": "childloggeroptions",
      "text": "`ChildLoggerOptions`",
      "level": 3
    },
    {
      "id": "createerrorserializer",
      "text": "`createErrorSerializer`",
      "level": 3
    },
    {
      "id": "createlogger",
      "text": "`createLogger`",
      "level": 3
    },
    {
      "id": "createloggingfeature",
      "text": "`createLoggingFeature`",
      "level": 3
    },
    {
      "id": "defaultcensor",
      "text": "`DEFAULT_CENSOR`",
      "level": 3
    },
    {
      "id": "defaultredactpaths",
      "text": "`DEFAULT_REDACT_PATHS`",
      "level": 3
    },
    {
      "id": "frameworkerrorserializer",
      "text": "`frameworkErrorSerializer`",
      "level": 3
    },
    {
      "id": "getloggertoken",
      "text": "`getLoggerToken`",
      "level": 3
    },
    {
      "id": "getrequestlogger",
      "text": "`getRequestLogger`",
      "level": 3
    },
    {
      "id": "hasrequestlogger",
      "text": "`hasRequestLogger`",
      "level": 3
    },
    {
      "id": "logbindings",
      "text": "`LogBindings`",
      "level": 3
    },
    {
      "id": "logfn",
      "text": "`LogFn`",
      "level": 3
    },
    {
      "id": "logger",
      "text": "`Logger`",
      "level": 3
    },
    {
      "id": "loggertoken",
      "text": "`LOGGER_TOKEN`",
      "level": 3
    },
    {
      "id": "loggeroptions",
      "text": "`LoggerOptions`",
      "level": 3
    },
    {
      "id": "loggingfeatureoptions",
      "text": "`LoggingFeatureOptions`",
      "level": 3
    },
    {
      "id": "loglevel",
      "text": "`LogLevel`",
      "level": 3
    },
    {
      "id": "logserializer",
      "text": "`LogSerializer`",
      "level": 3
    },
    {
      "id": "prettyoptions",
      "text": "`PrettyOptions`",
      "level": 3
    },
    {
      "id": "redactionoptions",
      "text": "`RedactionOptions`",
      "level": 3
    },
    {
      "id": "redactsecrets",
      "text": "`redactSecrets`",
      "level": 3
    },
    {
      "id": "requestloggertoken",
      "text": "`REQUEST_LOGGER_TOKEN`",
      "level": 3
    },
    {
      "id": "requestlogger",
      "text": "`requestLogger`",
      "level": 3
    },
    {
      "id": "requestloggeroptions",
      "text": "`RequestLoggerOptions`",
      "level": 3
    },
    {
      "id": "requestserializer",
      "text": "`requestSerializer`",
      "level": 3
    },
    {
      "id": "resolvedredaction",
      "text": "`ResolvedRedaction`",
      "level": 3
    },
    {
      "id": "resolveredaction",
      "text": "`resolveRedaction`",
      "level": 3
    },
    {
      "id": "responseserializer",
      "text": "`responseSerializer`",
      "level": 3
    },
    {
      "id": "setrequestlogger",
      "text": "`setRequestLogger`",
      "level": 3
    },
    {
      "id": "@rovixjs-internalobservability",
      "text": "`@rovixjs-internal/observability`",
      "level": 2
    },
    {
      "id": "alwaysoff",
      "text": "`ALWAYS_OFF`",
      "level": 3
    },
    {
      "id": "alwayson",
      "text": "`ALWAYS_ON`",
      "level": 3
    },
    {
      "id": "alwaysoffsampler",
      "text": "`AlwaysOffSampler`",
      "level": 3
    },
    {
      "id": "alwaysonsampler",
      "text": "`AlwaysOnSampler`",
      "level": 3
    },
    {
      "id": "applicationwithuse",
      "text": "`ApplicationWithUse`",
      "level": 3
    },
    {
      "id": "attachobservability",
      "text": "`attachObservability`",
      "level": 3
    },
    {
      "id": "batchspanprocessor",
      "text": "`BatchSpanProcessor`",
      "level": 3
    },
    {
      "id": "batchspanprocessoroptions",
      "text": "`BatchSpanProcessorOptions`",
      "level": 3
    },
    {
      "id": "consolemetricexporter",
      "text": "`ConsoleMetricExporter`",
      "level": 3
    },
    {
      "id": "consolespanexporter",
      "text": "`ConsoleSpanExporter`",
      "level": 3
    },
    {
      "id": "counter",
      "text": "`Counter`",
      "level": 3
    },
    {
      "id": "countervaluesnapshot",
      "text": "`CounterValueSnapshot`",
      "level": 3
    },
    {
      "id": "createobservabilityfeature",
      "text": "`createObservabilityFeature`",
      "level": 3
    },
    {
      "id": "createobservabilitymanager",
      "text": "`createObservabilityManager`",
      "level": 3
    },
    {
      "id": "createprometheusmetricshandler",
      "text": "`createPrometheusMetricsHandler`",
      "level": 3
    },
    {
      "id": "createroottracecontext",
      "text": "`createRootTraceContext`",
      "level": 3
    },
    {
      "id": "defaultredactheaders",
      "text": "`DEFAULT_REDACT_HEADERS`",
      "level": 3
    },
    {
      "id": "defaultredactquerykeys",
      "text": "`DEFAULT_REDACT_QUERY_KEYS`",
      "level": 3
    },
    {
      "id": "disableasynclocalstorage",
      "text": "`disableAsyncLocalStorage`",
      "level": 3
    },
    {
      "id": "enableasynclocalstorage",
      "text": "`enableAsyncLocalStorage`",
      "level": 3
    },
    {
      "id": "formatprometheus",
      "text": "`formatPrometheus`",
      "level": 3
    },
    {
      "id": "gauge",
      "text": "`Gauge`",
      "level": 3
    },
    {
      "id": "generatespanid",
      "text": "`generateSpanId`",
      "level": 3
    },
    {
      "id": "generatetraceid",
      "text": "`generateTraceId`",
      "level": 3
    },
    {
      "id": "getactivespan",
      "text": "`getActiveSpan`",
      "level": 3
    },
    {
      "id": "getcurrentspan",
      "text": "`getCurrentSpan`",
      "level": 3
    },
    {
      "id": "getcurrenttracecontext",
      "text": "`getCurrentTraceContext`",
      "level": 3
    },
    {
      "id": "getmetricsregistry",
      "text": "`getMetricsRegistry`",
      "level": 3
    },
    {
      "id": "gettracecontext",
      "text": "`getTraceContext`",
      "level": 3
    },
    {
      "id": "hasactivespan",
      "text": "`hasActiveSpan`",
      "level": 3
    },
    {
      "id": "histogram",
      "text": "`Histogram`",
      "level": 3
    },
    {
      "id": "histogrambucketsnapshot",
      "text": "`HistogramBucketSnapshot`",
      "level": 3
    },
    {
      "id": "histogramoptions",
      "text": "`HistogramOptions`",
      "level": 3
    },
    {
      "id": "histogramvaluesnapshot",
      "text": "`HistogramValueSnapshot`",
      "level": 3
    },
    {
      "id": "inmemorymetricexporter",
      "text": "`InMemoryMetricExporter`",
      "level": 3
    },
    {
      "id": "inmemoryspanexporter",
      "text": "`InMemorySpanExporter`",
      "level": 3
    },
    {
      "id": "isasynclocalstorageenabled",
      "text": "`isAsyncLocalStorageEnabled`",
      "level": 3
    },
    {
      "id": "isvalidspanid",
      "text": "`isValidSpanId`",
      "level": 3
    },
    {
      "id": "isvalidtraceid",
      "text": "`isValidTraceId`",
      "level": 3
    },
    {
      "id": "metricattributes",
      "text": "`MetricAttributes`",
      "level": 3
    },
    {
      "id": "metricattributevalue",
      "text": "`MetricAttributeValue`",
      "level": 3
    },
    {
      "id": "metricexporter",
      "text": "`MetricExporter`",
      "level": 3
    },
    {
      "id": "metricoptions",
      "text": "`MetricOptions`",
      "level": 3
    },
    {
      "id": "metricstoken",
      "text": "`METRICS_TOKEN`",
      "level": 3
    },
    {
      "id": "metricsnapshot",
      "text": "`MetricSnapshot`",
      "level": 3
    },
    {
      "id": "metricsregistry",
      "text": "`MetricsRegistry`",
      "level": 3
    },
    {
      "id": "metricsregistryoptions",
      "text": "`MetricsRegistryOptions`",
      "level": 3
    },
    {
      "id": "metrictype",
      "text": "`MetricType`",
      "level": 3
    },
    {
      "id": "observability",
      "text": "`observability`",
      "level": 3
    },
    {
      "id": "observabilitytoken",
      "text": "`OBSERVABILITY_TOKEN`",
      "level": 3
    },
    {
      "id": "observabilityfeatureoptions",
      "text": "`ObservabilityFeatureOptions`",
      "level": 3
    },
    {
      "id": "observabilitymanager",
      "text": "`ObservabilityManager`",
      "level": 3
    },
    {
      "id": "observabilityoptions",
      "text": "`ObservabilityOptions`",
      "level": 3
    },
    {
      "id": "parentbased",
      "text": "`PARENT_BASED`",
      "level": 3
    },
    {
      "id": "parentbasedsampler",
      "text": "`ParentBasedSampler`",
      "level": 3
    },
    {
      "id": "parsetraceparent",
      "text": "`parseTraceParent`",
      "level": 3
    },
    {
      "id": "parsetracestate",
      "text": "`parseTraceState`",
      "level": 3
    },
    {
      "id": "readablespan",
      "text": "`ReadableSpan`",
      "level": 3
    },
    {
      "id": "redactsecretsinstring",
      "text": "`redactSecretsInString`",
      "level": 3
    },
    {
      "id": "runwithspan",
      "text": "`runWithSpan`",
      "level": 3
    },
    {
      "id": "sampler",
      "text": "`Sampler`",
      "level": 3
    },
    {
      "id": "samplingdecision",
      "text": "`SamplingDecision`",
      "level": 3
    },
    {
      "id": "samplingresult",
      "text": "`SamplingResult`",
      "level": 3
    },
    {
      "id": "sanitizeheaders",
      "text": "`sanitizeHeaders`",
      "level": 3
    },
    {
      "id": "sanitizequerystring",
      "text": "`sanitizeQueryString`",
      "level": 3
    },
    {
      "id": "sanitizeurl",
      "text": "`sanitizeUrl`",
      "level": 3
    },
    {
      "id": "serializetraceparent",
      "text": "`serializeTraceParent`",
      "level": 3
    },
    {
      "id": "setactivespan",
      "text": "`setActiveSpan`",
      "level": 3
    },
    {
      "id": "setmetricsregistry",
      "text": "`setMetricsRegistry`",
      "level": 3
    },
    {
      "id": "settracecontext",
      "text": "`setTraceContext`",
      "level": 3
    },
    {
      "id": "simplespanprocessor",
      "text": "`SimpleSpanProcessor`",
      "level": 3
    },
    {
      "id": "span",
      "text": "`Span`",
      "level": 3
    },
    {
      "id": "spanattributes",
      "text": "`SpanAttributes`",
      "level": 3
    },
    {
      "id": "spanattributevalue",
      "text": "`SpanAttributeValue`",
      "level": 3
    },
    {
      "id": "spanevent",
      "text": "`SpanEvent`",
      "level": 3
    },
    {
      "id": "spanexporter",
      "text": "`SpanExporter`",
      "level": 3
    },
    {
      "id": "spanimpl",
      "text": "`SpanImpl`",
      "level": 3
    },
    {
      "id": "spankind",
      "text": "`SpanKind`",
      "level": 3
    },
    {
      "id": "spanoptions",
      "text": "`SpanOptions`",
      "level": 3
    },
    {
      "id": "spanprocessor",
      "text": "`SpanProcessor`",
      "level": 3
    },
    {
      "id": "spanstatus",
      "text": "`SpanStatus`",
      "level": 3
    },
    {
      "id": "spanstatuscode",
      "text": "`SpanStatusCode`",
      "level": 3
    },
    {
      "id": "traceflagsnone",
      "text": "`TRACE_FLAGS_NONE`",
      "level": 3
    },
    {
      "id": "traceflagssampled",
      "text": "`TRACE_FLAGS_SAMPLED`",
      "level": 3
    },
    {
      "id": "tracecontext",
      "text": "`TraceContext`",
      "level": 3
    },
    {
      "id": "traceidratiobasedsampler",
      "text": "`TraceIdRatioBasedSampler`",
      "level": 3
    },
    {
      "id": "tracer",
      "text": "`Tracer`",
      "level": 3
    },
    {
      "id": "tracertoken",
      "text": "`TRACER_TOKEN`",
      "level": 3
    },
    {
      "id": "traceroptions",
      "text": "`TracerOptions`",
      "level": 3
    },
    {
      "id": "updowncounter",
      "text": "`UpDownCounter`",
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
            "`@rovixjs-internal/logger-pino`",
            "29",
            "Implemented",
            "Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware."
          ],
          [
            "`@rovixjs-internal/observability`",
            "90",
            "Implemented",
            "Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler."
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/logger-pino`",
      "text": "Structured Pino logger wrapper, secret key redaction, serializers, and requestLogger middleware. Total AST-verified exports: **29**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`ChildLoggerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`createErrorSerializer`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`createLogger`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`createLoggingFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`DEFAULT_CENSOR`",
            "`const`",
            "Exported const from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`DEFAULT_REDACT_PATHS`",
            "`const`",
            "Exported const from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`frameworkErrorSerializer`",
            "`const`",
            "Exported const from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`getLoggerToken`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`getRequestLogger`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`hasRequestLogger`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`LogBindings`",
            "`type`",
            "Exported type from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`LogFn`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`Logger`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`LOGGER_TOKEN`",
            "`const`",
            "Exported const from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`LoggerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`LoggingFeatureOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`LogLevel`",
            "`type`",
            "Exported type from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`LogSerializer`",
            "`type`",
            "Exported type from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`PrettyOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`RedactionOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`redactSecrets`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`REQUEST_LOGGER_TOKEN`",
            "`const`",
            "Exported const from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`requestLogger`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`RequestLoggerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`requestSerializer`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`ResolvedRedaction`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`resolveRedaction`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`responseSerializer`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ],
          [
            "`setRequestLogger`",
            "`function`",
            "Exported function from `@rovixjs-internal/logger-pino`."
          ]
        ]
      }
    },
    {
      "title": "`ChildLoggerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-1",
        "language": "typescript",
        "filename": "api-observability-logging-1.ts",
        "content": "export interface ChildLoggerOptions {\n    readonly level?: LogLevel | undefined;\n    readonly redact?: readonly string[] | RedactionOptions | undefined;\n    readonly serializers?: Readonly<Record<string, LogSerializer>> | undefined;\n}",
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
            "`level`",
            "Optional",
            "`LogLevel | undefined`"
          ],
          [
            "`redact`",
            "Optional",
            "`readonly string[] | RedactionOptions | undefined`"
          ],
          [
            "`serializers`",
            "Optional",
            "`Readonly<Record<string, LogSerializer>> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`createErrorSerializer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-2",
        "language": "typescript",
        "filename": "api-observability-logging-2.ts",
        "content": "export declare function createErrorSerializer(): (err: unknown) => Record<string, unknown>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`createLogger`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-3",
        "language": "typescript",
        "filename": "api-observability-logging-3.ts",
        "content": "export declare function createLogger(options?: LoggerOptions): Logger;",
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
            "Optional",
            "`LoggerOptions`"
          ]
        ]
      }
    },
    {
      "title": "`createLoggingFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-4",
        "language": "typescript",
        "filename": "api-observability-logging-4.ts",
        "content": "export declare function createLoggingFeature(options?: LoggingFeatureOptions): FeatureDefinition;",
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
            "Optional",
            "`LoggingFeatureOptions`"
          ]
        ]
      }
    },
    {
      "title": "`DEFAULT_CENSOR`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-5",
        "language": "typescript",
        "filename": "api-observability-logging-5.ts",
        "content": "export declare const DEFAULT_CENSOR = \"[REDACTED]\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_REDACT_PATHS`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-6",
        "language": "typescript",
        "filename": "api-observability-logging-6.ts",
        "content": "export declare const DEFAULT_REDACT_PATHS: readonly string[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`frameworkErrorSerializer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-7",
        "language": "typescript",
        "filename": "api-observability-logging-7.ts",
        "content": "export declare const frameworkErrorSerializer: (err: unknown) => Record<string, unknown>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getLoggerToken`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-8",
        "language": "typescript",
        "filename": "api-observability-logging-8.ts",
        "content": "export declare function getLoggerToken(name?: string): Token<Logger>;",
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
      "title": "`getRequestLogger`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-9",
        "language": "typescript",
        "filename": "api-observability-logging-9.ts",
        "content": "export declare function getRequestLogger(context: object): Logger;",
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
            "`context`",
            "Required",
            "`object`"
          ]
        ]
      }
    },
    {
      "title": "`hasRequestLogger`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-10",
        "language": "typescript",
        "filename": "api-observability-logging-10.ts",
        "content": "export declare function hasRequestLogger(context: object): boolean;",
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
            "`context`",
            "Required",
            "`object`"
          ]
        ]
      }
    },
    {
      "title": "`LogBindings`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-11",
        "language": "typescript",
        "filename": "api-observability-logging-11.ts",
        "content": "export type LogBindings = Readonly<Record<string, unknown>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`LogFn`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-12",
        "language": "typescript",
        "filename": "api-observability-logging-12.ts",
        "content": "export interface LogFn {\n    (message: string, ...args: readonly unknown[]): void;\n    (object: Record<string, unknown> | object, message?: string, ...args: readonly unknown[]): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`Logger`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-13",
        "language": "typescript",
        "filename": "api-observability-logging-13.ts",
        "content": "export interface Logger {\n    readonly level: LogLevel;\n    readonly raw: unknown;\n    trace: LogFn;\n    debug: LogFn;\n    info: LogFn;\n    warn: LogFn;\n    error: LogFn;\n    fatal: LogFn;\n    child(bindings: LogBindings, options?: ChildLoggerOptions): Logger;\n    flush(): Promise<void>;\n    asCoreLogger(): CoreLogger;\n}",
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
            "`level`",
            "Required",
            "`LogLevel`"
          ],
          [
            "`raw`",
            "Required",
            "`unknown`"
          ],
          [
            "`trace`",
            "Required",
            "`LogFn`"
          ],
          [
            "`debug`",
            "Required",
            "`LogFn`"
          ],
          [
            "`info`",
            "Required",
            "`LogFn`"
          ],
          [
            "`warn`",
            "Required",
            "`LogFn`"
          ],
          [
            "`error`",
            "Required",
            "`LogFn`"
          ],
          [
            "`fatal`",
            "Required",
            "`LogFn`"
          ],
          [
            "`child`",
            "Required",
            "`Logger`"
          ],
          [
            "`flush`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`asCoreLogger`",
            "Required",
            "`CoreLogger`"
          ]
        ]
      }
    },
    {
      "title": "`LOGGER_TOKEN`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-14",
        "language": "typescript",
        "filename": "api-observability-logging-14.ts",
        "content": "export declare const LOGGER_TOKEN: Token<Logger>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`LoggerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-15",
        "language": "typescript",
        "filename": "api-observability-logging-15.ts",
        "content": "export interface LoggerOptions {\n    readonly base?: LogBindings | null | undefined;\n    readonly destination?: unknown;\n    readonly enabled?: boolean | undefined;\n    readonly formatters?: Readonly<Record<string, unknown>> | undefined;\n    readonly level?: LogLevel | undefined;\n    readonly messageKey?: string | undefined;\n    readonly name?: string | undefined;\n    readonly pinoInstance?: unknown;\n    readonly pretty?: boolean | PrettyOptions | undefined;\n    readonly redact?: readonly string[] | RedactionOptions | undefined;\n    readonly serializers?: Readonly<Record<string, LogSerializer>> | undefined;\n    readonly timestamp?: boolean | (() => string) | undefined;\n}",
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
            "`base`",
            "Optional",
            "`LogBindings | null | undefined`"
          ],
          [
            "`destination`",
            "Optional",
            "`unknown`"
          ],
          [
            "`enabled`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`formatters`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ],
          [
            "`level`",
            "Optional",
            "`LogLevel | undefined`"
          ],
          [
            "`messageKey`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`pinoInstance`",
            "Optional",
            "`unknown`"
          ],
          [
            "`pretty`",
            "Optional",
            "`boolean | PrettyOptions | undefined`"
          ],
          [
            "`redact`",
            "Optional",
            "`readonly string[] | RedactionOptions | undefined`"
          ],
          [
            "`serializers`",
            "Optional",
            "`Readonly<Record<string, LogSerializer>> | undefined`"
          ],
          [
            "`timestamp`",
            "Optional",
            "`boolean | (() => string) | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`LoggingFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-16",
        "language": "typescript",
        "filename": "api-observability-logging-16.ts",
        "content": "export interface LoggingFeatureOptions {\n    readonly global?: boolean | undefined;\n    readonly logger?: Logger | undefined;\n    readonly name?: string | undefined;\n    readonly options?: LoggerOptions | undefined;\n}",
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
            "`global`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`logger`",
            "Optional",
            "`Logger | undefined`"
          ],
          [
            "`name`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`options`",
            "Optional",
            "`LoggerOptions | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`LogLevel`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-17",
        "language": "typescript",
        "filename": "api-observability-logging-17.ts",
        "content": "export type LogLevel = \"trace\" | \"debug\" | \"info\" | \"warn\" | \"error\" | \"fatal\" | \"silent\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`LogSerializer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-18",
        "language": "typescript",
        "filename": "api-observability-logging-18.ts",
        "content": "export type LogSerializer = (value: unknown) => unknown;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`PrettyOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-19",
        "language": "typescript",
        "filename": "api-observability-logging-19.ts",
        "content": "export interface PrettyOptions {\n    readonly colorize?: boolean | undefined;\n    readonly errorLikeObjectKeys?: readonly string[] | undefined;\n    readonly hideObject?: boolean | undefined;\n    readonly ignore?: string | undefined;\n    readonly minimumLevel?: LogLevel | undefined;\n    readonly singleLine?: boolean | undefined;\n    readonly sync?: boolean | undefined;\n    readonly translateTime?: boolean | string | undefined;\n}",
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
            "`colorize`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`errorLikeObjectKeys`",
            "Optional",
            "`readonly string[] | undefined`"
          ],
          [
            "`hideObject`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`ignore`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`minimumLevel`",
            "Optional",
            "`LogLevel | undefined`"
          ],
          [
            "`singleLine`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`sync`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`translateTime`",
            "Optional",
            "`boolean | string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`RedactionOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-20",
        "language": "typescript",
        "filename": "api-observability-logging-20.ts",
        "content": "export interface RedactionOptions {\n    readonly censor?: string | ((value: unknown, path: readonly string[]) => unknown) | undefined;\n    readonly paths?: readonly string[] | undefined;\n    readonly remove?: boolean | undefined;\n}",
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
            "`censor`",
            "Optional",
            "`string | ((value: unknown, path: readonly string[]) => unknown) | undefined`"
          ],
          [
            "`paths`",
            "Optional",
            "`readonly string[] | undefined`"
          ],
          [
            "`remove`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`redactSecrets`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-21",
        "language": "typescript",
        "filename": "api-observability-logging-21.ts",
        "content": "export declare function redactSecrets(text: string): string;",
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
      "title": "`REQUEST_LOGGER_TOKEN`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-22",
        "language": "typescript",
        "filename": "api-observability-logging-22.ts",
        "content": "export declare const REQUEST_LOGGER_TOKEN: Token<Logger>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`requestLogger`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-23",
        "language": "typescript",
        "filename": "api-observability-logging-23.ts",
        "content": "export declare function requestLogger<TContext extends {\n    readonly request: HttpRequest;\n} = {\n    readonly request: HttpRequest;\n}>(options?: RequestLoggerOptions): HttpMiddleware<TContext>;",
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
            "Optional",
            "`RequestLoggerOptions`"
          ]
        ]
      }
    },
    {
      "title": "`RequestLoggerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-24",
        "language": "typescript",
        "filename": "api-observability-logging-24.ts",
        "content": "export interface RequestLoggerOptions {\n    readonly customErrorMessage?: ((context: unknown, error: unknown, durationMs: number) => string) | undefined;\n    readonly customLogLevel?: ((context: unknown, durationMs: number, error?: unknown) => LogLevel) | undefined;\n    readonly customProps?: ((context: unknown, error?: unknown) => Record<string, unknown>) | undefined;\n    readonly customSuccessMessage?: ((context: unknown, durationMs: number) => string) | undefined;\n    readonly generateRequestId?: ((request: HttpRequest) => string) | undefined;\n    readonly headerName?: string | undefined;\n    readonly includeResponseHeaders?: boolean | undefined;\n    readonly logger?: Logger | undefined;\n}",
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
            "`customErrorMessage`",
            "Optional",
            "`((context: unknown, error: unknown, durationMs: number) => string) | undefined`"
          ],
          [
            "`customLogLevel`",
            "Optional",
            "`((context: unknown, durationMs: number, error?: unknown) => LogLevel) | undefined`"
          ],
          [
            "`customProps`",
            "Optional",
            "`((context: unknown, error?: unknown) => Record<string, unknown>) | undefined`"
          ],
          [
            "`customSuccessMessage`",
            "Optional",
            "`((context: unknown, durationMs: number) => string) | undefined`"
          ],
          [
            "`generateRequestId`",
            "Optional",
            "`((request: HttpRequest) => string) | undefined`"
          ],
          [
            "`headerName`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`includeResponseHeaders`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`logger`",
            "Optional",
            "`Logger | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`requestSerializer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-25",
        "language": "typescript",
        "filename": "api-observability-logging-25.ts",
        "content": "export declare function requestSerializer(req: unknown): Record<string, unknown>;",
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
            "`req`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`ResolvedRedaction`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-26",
        "language": "typescript",
        "filename": "api-observability-logging-26.ts",
        "content": "export interface ResolvedRedaction {\n    readonly censor: string | ((value: unknown, path: readonly string[]) => unknown);\n    readonly paths: readonly string[];\n    readonly remove: boolean;\n}",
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
            "`censor`",
            "Required",
            "`string | ((value: unknown, path: readonly string[]) => unknown)`"
          ],
          [
            "`paths`",
            "Required",
            "`readonly string[]`"
          ],
          [
            "`remove`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`resolveRedaction`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-27",
        "language": "typescript",
        "filename": "api-observability-logging-27.ts",
        "content": "export declare function resolveRedaction(redact?: readonly string[] | RedactionOptions): ResolvedRedaction;",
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
            "`redact`",
            "Optional",
            "`readonly string[] | RedactionOptions`"
          ]
        ]
      }
    },
    {
      "title": "`responseSerializer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-28",
        "language": "typescript",
        "filename": "api-observability-logging-28.ts",
        "content": "export declare function responseSerializer(res: unknown): Record<string, unknown>;",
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
            "`res`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`setRequestLogger`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/logger-pino` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-29",
        "language": "typescript",
        "filename": "api-observability-logging-29.ts",
        "content": "export declare function setRequestLogger(context: object, logger: Logger): void;",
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
            "`context`",
            "Required",
            "`object`"
          ],
          [
            "`logger`",
            "Required",
            "`Logger`"
          ]
        ]
      }
    },
    {
      "title": "`@rovixjs-internal/observability`",
      "text": "Tracer, W3C propagation, samplers, MetricsRegistry, cardinality capping, and Prometheus handler. Total AST-verified exports: **90**.",
      "table": {
        "headers": [
          "Symbol",
          "Kind",
          "Summary"
        ],
        "rows": [
          [
            "`ALWAYS_OFF`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`ALWAYS_ON`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`AlwaysOffSampler`",
            "`class`",
            "Sampler that never samples any trace or span."
          ],
          [
            "`AlwaysOnSampler`",
            "`class`",
            "Sampler that always samples every trace and span."
          ],
          [
            "`ApplicationWithUse`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`attachObservability`",
            "`function`",
            "Attaches observability to an application via its .use() method."
          ],
          [
            "`BatchSpanProcessor`",
            "`class`",
            "Batch span processor that buffers completed spans and flushes them in batches."
          ],
          [
            "`BatchSpanProcessorOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`ConsoleMetricExporter`",
            "`class`",
            "Console metric exporter for local development."
          ],
          [
            "`ConsoleSpanExporter`",
            "`class`",
            "Console span exporter for local development."
          ],
          [
            "`Counter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`CounterValueSnapshot`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`createObservabilityFeature`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`createObservabilityManager`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`createPrometheusMetricsHandler`",
            "`function`",
            "Creates an HTTP route handler that exposes metrics in Prometheus text format."
          ],
          [
            "`createRootTraceContext`",
            "`function`",
            "Creates a fresh root TraceContext."
          ],
          [
            "`DEFAULT_REDACT_HEADERS`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`DEFAULT_REDACT_QUERY_KEYS`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`disableAsyncLocalStorage`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`enableAsyncLocalStorage`",
            "`function`",
            "Opt-in AsyncLocalStorage configuration."
          ],
          [
            "`formatPrometheus`",
            "`function`",
            "Formats metrics in the standard Prometheus text exposition format (version 0.0.4)."
          ],
          [
            "`Gauge`",
            "`type`",
            "Exported type from `@rovixjs-internal/observability`."
          ],
          [
            "`generateSpanId`",
            "`function`",
            "Generates a valid 8-byte (16 hex characters) span ID."
          ],
          [
            "`generateTraceId`",
            "`function`",
            "Generates a valid 16-byte (32 hex characters) trace ID."
          ],
          [
            "`getActiveSpan`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`getCurrentSpan`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`getCurrentTraceContext`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`getMetricsRegistry`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`getTraceContext`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`hasActiveSpan`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`Histogram`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`HistogramBucketSnapshot`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`HistogramOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`HistogramValueSnapshot`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`InMemoryMetricExporter`",
            "`class`",
            "In-memory metric exporter for testing."
          ],
          [
            "`InMemorySpanExporter`",
            "`class`",
            "In-memory span exporter for testing and diagnostics."
          ],
          [
            "`isAsyncLocalStorageEnabled`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`isValidSpanId`",
            "`function`",
            "Validates a span ID."
          ],
          [
            "`isValidTraceId`",
            "`function`",
            "Validates a trace ID."
          ],
          [
            "`MetricAttributes`",
            "`type`",
            "Exported type from `@rovixjs-internal/observability`."
          ],
          [
            "`MetricAttributeValue`",
            "`type`",
            "Exported type from `@rovixjs-internal/observability`."
          ],
          [
            "`MetricExporter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`MetricOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`METRICS_TOKEN`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`MetricSnapshot`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`MetricsRegistry`",
            "`class`",
            "Exported class from `@rovixjs-internal/observability`."
          ],
          [
            "`MetricsRegistryOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`MetricType`",
            "`type`",
            "Exported type from `@rovixjs-internal/observability`."
          ],
          [
            "`observability`",
            "`function`",
            "Observability middleware for RovixJS HTTP request lifecycle."
          ],
          [
            "`OBSERVABILITY_TOKEN`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`ObservabilityFeatureOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`ObservabilityManager`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`ObservabilityOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`PARENT_BASED`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`ParentBasedSampler`",
            "`class`",
            "Sampler that honors the parent's sampling decision if present, otherwise falls back to a root sampler (default: AlwaysOn)."
          ],
          [
            "`parseTraceParent`",
            "`function`",
            "Parses a W3C traceparent header value. Format: {version}-{traceId}-{parentSpanId}-{traceFlags} Returns undefined if invalid."
          ],
          [
            "`parseTraceState`",
            "`function`",
            "Parses and sanitizes a W3C tracestate header value."
          ],
          [
            "`ReadableSpan`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`redactSecretsInString`",
            "`function`",
            "Redacts database URLs and bearer tokens in strings (e.g. error messages)."
          ],
          [
            "`runWithSpan`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`Sampler`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`SamplingDecision`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`SamplingResult`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`sanitizeHeaders`",
            "`function`",
            "Redacts sensitive headers from a header record."
          ],
          [
            "`sanitizeQueryString`",
            "`function`",
            "Sanitizes and redacts sensitive query parameters from a URL query string."
          ],
          [
            "`sanitizeUrl`",
            "`function`",
            "Sanitizes a URL path and query, redacting basic auth and sensitive query parameters."
          ],
          [
            "`serializeTraceParent`",
            "`function`",
            "Serializes a TraceContext to a W3C traceparent header string."
          ],
          [
            "`setActiveSpan`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`setMetricsRegistry`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`setTraceContext`",
            "`function`",
            "Exported function from `@rovixjs-internal/observability`."
          ],
          [
            "`SimpleSpanProcessor`",
            "`class`",
            "Simple span processor that synchronously forwards completed spans to an exporter."
          ],
          [
            "`Span`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanAttributes`",
            "`type`",
            "Exported type from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanAttributeValue`",
            "`type`",
            "Exported type from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanEvent`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanExporter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanImpl`",
            "`class`",
            "Exported class from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanKind`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanProcessor`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanStatus`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`SpanStatusCode`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`TRACE_FLAGS_NONE`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`TRACE_FLAGS_SAMPLED`",
            "`const`",
            "OpenTelemetry and W3C Trace Context compatible contracts and types."
          ],
          [
            "`TraceContext`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`TraceIdRatioBasedSampler`",
            "`class`",
            "Sampler that deterministically samples a fraction of traces based on traceId."
          ],
          [
            "`Tracer`",
            "`class`",
            "Exported class from `@rovixjs-internal/observability`."
          ],
          [
            "`TRACER_TOKEN`",
            "`const`",
            "Exported const from `@rovixjs-internal/observability`."
          ],
          [
            "`TracerOptions`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ],
          [
            "`UpDownCounter`",
            "`interface`",
            "Exported interface from `@rovixjs-internal/observability`."
          ]
        ]
      }
    },
    {
      "title": "`ALWAYS_OFF`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-30",
        "language": "typescript",
        "filename": "api-observability-logging-30.ts",
        "content": "export declare const ALWAYS_OFF: Readonly<AlwaysOffSampler>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ALWAYS_ON`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-31",
        "language": "typescript",
        "filename": "api-observability-logging-31.ts",
        "content": "export declare const ALWAYS_ON: Readonly<AlwaysOnSampler>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`AlwaysOffSampler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Sampler that never samples any trace or span."
      ],
      "code": {
        "id": "api-observability-logging-code-32",
        "language": "typescript",
        "filename": "api-observability-logging-32.ts",
        "content": "export declare class AlwaysOffSampler implements Sampler {\n    shouldSample(): SamplingResult;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`AlwaysOnSampler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Sampler that always samples every trace and span."
      ],
      "code": {
        "id": "api-observability-logging-code-33",
        "language": "typescript",
        "filename": "api-observability-logging-33.ts",
        "content": "export declare class AlwaysOnSampler implements Sampler {\n    shouldSample(): SamplingResult;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ApplicationWithUse`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-34",
        "language": "typescript",
        "filename": "api-observability-logging-34.ts",
        "content": "export interface ApplicationWithUse<TContext = unknown> {\n    use(...middleware: readonly HttpMiddleware<TContext>[]): unknown;\n}",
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
            "`use`",
            "Required",
            "`unknown`"
          ]
        ]
      }
    },
    {
      "title": "`attachObservability`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Attaches observability to an application via its .use() method."
      ],
      "code": {
        "id": "api-observability-logging-code-35",
        "language": "typescript",
        "filename": "api-observability-logging-35.ts",
        "content": "export declare function attachObservability<TContext extends {\n    readonly request: HttpRequest;\n} = {\n    readonly request: HttpRequest;\n}>(app: ApplicationWithUse<TContext>, options?: ObservabilityOptions): ObservabilityManager;",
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
            "`app`",
            "Required",
            "`ApplicationWithUse<TContext>`"
          ],
          [
            "`options`",
            "Optional",
            "`ObservabilityOptions`"
          ]
        ]
      }
    },
    {
      "title": "`BatchSpanProcessor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Batch span processor that buffers completed spans and flushes them in batches."
      ],
      "code": {
        "id": "api-observability-logging-code-36",
        "language": "typescript",
        "filename": "api-observability-logging-36.ts",
        "content": "export declare class BatchSpanProcessor implements SpanProcessor {\n    #private;\n    constructor(exporter: SpanExporter, options?: BatchSpanProcessorOptions);\n    onStart(): void;\n    onEnd(span: ReadableSpan): void;\n    forceFlush(): Promise<void>;\n    shutdown(): Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`BatchSpanProcessorOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-37",
        "language": "typescript",
        "filename": "api-observability-logging-37.ts",
        "content": "export interface BatchSpanProcessorOptions {\n    readonly maxQueueSize?: number | undefined;\n    readonly scheduledDelayMillis?: number | undefined;\n    readonly maxExportBatchSize?: number | undefined;\n}",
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
            "`maxQueueSize`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`scheduledDelayMillis`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`maxExportBatchSize`",
            "Optional",
            "`number | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ConsoleMetricExporter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Console metric exporter for local development."
      ],
      "code": {
        "id": "api-observability-logging-code-38",
        "language": "typescript",
        "filename": "api-observability-logging-38.ts",
        "content": "export declare class ConsoleMetricExporter implements MetricExporter {\n    #private;\n    export(metrics: readonly MetricSnapshot[]): void;\n    shutdown(): void;\n    forceFlush(): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ConsoleSpanExporter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Console span exporter for local development."
      ],
      "code": {
        "id": "api-observability-logging-code-39",
        "language": "typescript",
        "filename": "api-observability-logging-39.ts",
        "content": "export declare class ConsoleSpanExporter implements SpanExporter {\n    #private;\n    export(spans: readonly ReadableSpan[]): void;\n    shutdown(): void;\n    forceFlush(): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`Counter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-40",
        "language": "typescript",
        "filename": "api-observability-logging-40.ts",
        "content": "export interface Counter {\n    readonly name: string;\n    readonly description?: string | undefined;\n    readonly unit?: string | undefined;\n    add(value: number, attributes?: MetricAttributes): void;\n}",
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
            "`description`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`unit`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`add`",
            "Required",
            "`void`"
          ]
        ]
      }
    },
    {
      "title": "`CounterValueSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-41",
        "language": "typescript",
        "filename": "api-observability-logging-41.ts",
        "content": "export interface CounterValueSnapshot {\n    readonly attributes: MetricAttributes;\n    readonly value: number;\n}",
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
            "`attributes`",
            "Required",
            "`MetricAttributes`"
          ],
          [
            "`value`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`createObservabilityFeature`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-42",
        "language": "typescript",
        "filename": "api-observability-logging-42.ts",
        "content": "export declare function createObservabilityFeature(options?: ObservabilityFeatureOptions): FeatureDefinition;",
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
            "Optional",
            "`ObservabilityFeatureOptions`"
          ]
        ]
      }
    },
    {
      "title": "`createObservabilityManager`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-43",
        "language": "typescript",
        "filename": "api-observability-logging-43.ts",
        "content": "export declare function createObservabilityManager(options?: ObservabilityOptions): ObservabilityManager;",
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
            "Optional",
            "`ObservabilityOptions`"
          ]
        ]
      }
    },
    {
      "title": "`createPrometheusMetricsHandler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Creates an HTTP route handler that exposes metrics in Prometheus text format."
      ],
      "code": {
        "id": "api-observability-logging-code-44",
        "language": "typescript",
        "filename": "api-observability-logging-44.ts",
        "content": "export declare function createPrometheusMetricsHandler(registry: MetricsRegistry): () => HttpResponse;",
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
            "`registry`",
            "Required",
            "`MetricsRegistry`"
          ]
        ]
      }
    },
    {
      "title": "`createRootTraceContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Creates a fresh root TraceContext."
      ],
      "code": {
        "id": "api-observability-logging-code-45",
        "language": "typescript",
        "filename": "api-observability-logging-45.ts",
        "content": "export declare function createRootTraceContext(sampled?: boolean): TraceContext;",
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
            "`sampled`",
            "Optional",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`DEFAULT_REDACT_HEADERS`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-46",
        "language": "typescript",
        "filename": "api-observability-logging-46.ts",
        "content": "export declare const DEFAULT_REDACT_HEADERS: readonly string[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`DEFAULT_REDACT_QUERY_KEYS`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-47",
        "language": "typescript",
        "filename": "api-observability-logging-47.ts",
        "content": "export declare const DEFAULT_REDACT_QUERY_KEYS: readonly string[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`disableAsyncLocalStorage`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-48",
        "language": "typescript",
        "filename": "api-observability-logging-48.ts",
        "content": "export declare function disableAsyncLocalStorage(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`enableAsyncLocalStorage`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Opt-in AsyncLocalStorage configuration."
      ],
      "code": {
        "id": "api-observability-logging-code-49",
        "language": "typescript",
        "filename": "api-observability-logging-49.ts",
        "content": "export declare function enableAsyncLocalStorage(): void;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`formatPrometheus`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Formats metrics in the standard Prometheus text exposition format (version 0.0.4)."
      ],
      "code": {
        "id": "api-observability-logging-code-50",
        "language": "typescript",
        "filename": "api-observability-logging-50.ts",
        "content": "export declare function formatPrometheus(registryOrSnapshots: MetricsRegistry | readonly MetricSnapshot[]): string;",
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
            "`registryOrSnapshots`",
            "Required",
            "`MetricsRegistry | readonly MetricSnapshot[]`"
          ]
        ]
      }
    },
    {
      "title": "`Gauge`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-51",
        "language": "typescript",
        "filename": "api-observability-logging-51.ts",
        "content": "export type Gauge = UpDownCounter;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`generateSpanId`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Generates a valid 8-byte (16 hex characters) span ID."
      ],
      "code": {
        "id": "api-observability-logging-code-52",
        "language": "typescript",
        "filename": "api-observability-logging-52.ts",
        "content": "export declare function generateSpanId(): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`generateTraceId`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Generates a valid 16-byte (32 hex characters) trace ID."
      ],
      "code": {
        "id": "api-observability-logging-code-53",
        "language": "typescript",
        "filename": "api-observability-logging-53.ts",
        "content": "export declare function generateTraceId(): string;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getActiveSpan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-54",
        "language": "typescript",
        "filename": "api-observability-logging-54.ts",
        "content": "export declare function getActiveSpan(target: object): Span | undefined;",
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
            "`target`",
            "Required",
            "`object`"
          ]
        ]
      }
    },
    {
      "title": "`getCurrentSpan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-55",
        "language": "typescript",
        "filename": "api-observability-logging-55.ts",
        "content": "export declare function getCurrentSpan(): Span | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getCurrentTraceContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-56",
        "language": "typescript",
        "filename": "api-observability-logging-56.ts",
        "content": "export declare function getCurrentTraceContext(): TraceContext | undefined;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`getMetricsRegistry`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-57",
        "language": "typescript",
        "filename": "api-observability-logging-57.ts",
        "content": "export declare function getMetricsRegistry(target: object): MetricsRegistry | undefined;",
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
            "`target`",
            "Required",
            "`object`"
          ]
        ]
      }
    },
    {
      "title": "`getTraceContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-58",
        "language": "typescript",
        "filename": "api-observability-logging-58.ts",
        "content": "export declare function getTraceContext(target: object): TraceContext | undefined;",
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
            "`target`",
            "Required",
            "`object`"
          ]
        ]
      }
    },
    {
      "title": "`hasActiveSpan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-59",
        "language": "typescript",
        "filename": "api-observability-logging-59.ts",
        "content": "export declare function hasActiveSpan(target: object): boolean;",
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
            "`target`",
            "Required",
            "`object`"
          ]
        ]
      }
    },
    {
      "title": "`Histogram`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-60",
        "language": "typescript",
        "filename": "api-observability-logging-60.ts",
        "content": "export interface Histogram {\n    readonly name: string;\n    readonly description?: string | undefined;\n    readonly unit?: string | undefined;\n    readonly boundaries: readonly number[];\n    record(value: number, attributes?: MetricAttributes): void;\n}",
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
            "`description`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`unit`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`boundaries`",
            "Required",
            "`readonly number[]`"
          ],
          [
            "`record`",
            "Required",
            "`void`"
          ]
        ]
      }
    },
    {
      "title": "`HistogramBucketSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-61",
        "language": "typescript",
        "filename": "api-observability-logging-61.ts",
        "content": "export interface HistogramBucketSnapshot {\n    readonly boundary: number;\n    readonly count: number;\n}",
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
            "`boundary`",
            "Required",
            "`number`"
          ],
          [
            "`count`",
            "Required",
            "`number`"
          ]
        ]
      }
    },
    {
      "title": "`HistogramOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-62",
        "language": "typescript",
        "filename": "api-observability-logging-62.ts",
        "content": "export interface HistogramOptions extends MetricOptions {\n    readonly boundaries?: readonly number[] | undefined;\n}",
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
            "`boundaries`",
            "Optional",
            "`readonly number[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`HistogramValueSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-63",
        "language": "typescript",
        "filename": "api-observability-logging-63.ts",
        "content": "export interface HistogramValueSnapshot {\n    readonly attributes: MetricAttributes;\n    readonly count: number;\n    readonly sum: number;\n    readonly min: number;\n    readonly max: number;\n    readonly buckets: readonly HistogramBucketSnapshot[];\n}",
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
            "`attributes`",
            "Required",
            "`MetricAttributes`"
          ],
          [
            "`count`",
            "Required",
            "`number`"
          ],
          [
            "`sum`",
            "Required",
            "`number`"
          ],
          [
            "`min`",
            "Required",
            "`number`"
          ],
          [
            "`max`",
            "Required",
            "`number`"
          ],
          [
            "`buckets`",
            "Required",
            "`readonly HistogramBucketSnapshot[]`"
          ]
        ]
      }
    },
    {
      "title": "`InMemoryMetricExporter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** In-memory metric exporter for testing."
      ],
      "code": {
        "id": "api-observability-logging-code-64",
        "language": "typescript",
        "filename": "api-observability-logging-64.ts",
        "content": "export declare class InMemoryMetricExporter implements MetricExporter {\n    #private;\n    getExportedMetrics(): readonly MetricSnapshot[];\n    export(metrics: readonly MetricSnapshot[]): void;\n    reset(): void;\n    shutdown(): void;\n    forceFlush(): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`InMemorySpanExporter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** In-memory span exporter for testing and diagnostics."
      ],
      "code": {
        "id": "api-observability-logging-code-65",
        "language": "typescript",
        "filename": "api-observability-logging-65.ts",
        "content": "export declare class InMemorySpanExporter implements SpanExporter {\n    #private;\n    getFinishedSpans(): readonly ReadableSpan[];\n    export(spans: readonly ReadableSpan[]): void;\n    reset(): void;\n    shutdown(): void;\n    forceFlush(): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`isAsyncLocalStorageEnabled`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-66",
        "language": "typescript",
        "filename": "api-observability-logging-66.ts",
        "content": "export declare function isAsyncLocalStorageEnabled(): boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`isValidSpanId`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Validates a span ID."
      ],
      "code": {
        "id": "api-observability-logging-code-67",
        "language": "typescript",
        "filename": "api-observability-logging-67.ts",
        "content": "export declare function isValidSpanId(spanId: string): boolean;",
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
            "`spanId`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`isValidTraceId`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Validates a trace ID."
      ],
      "code": {
        "id": "api-observability-logging-code-68",
        "language": "typescript",
        "filename": "api-observability-logging-68.ts",
        "content": "export declare function isValidTraceId(traceId: string): boolean;",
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
            "`traceId`",
            "Required",
            "`string`"
          ]
        ]
      }
    },
    {
      "title": "`MetricAttributes`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-69",
        "language": "typescript",
        "filename": "api-observability-logging-69.ts",
        "content": "export type MetricAttributes = Readonly<Record<string, MetricAttributeValue>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MetricAttributeValue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-70",
        "language": "typescript",
        "filename": "api-observability-logging-70.ts",
        "content": "export type MetricAttributeValue = string | number | boolean;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MetricExporter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-71",
        "language": "typescript",
        "filename": "api-observability-logging-71.ts",
        "content": "export interface MetricExporter {\n    export(metrics: readonly MetricSnapshot[]): Promise<void> | void;\n    shutdown(): Promise<void> | void;\n    forceFlush(): Promise<void> | void;\n}",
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
            "`export`",
            "Required",
            "`Promise<void> | void`"
          ],
          [
            "`shutdown`",
            "Required",
            "`Promise<void> | void`"
          ],
          [
            "`forceFlush`",
            "Required",
            "`Promise<void> | void`"
          ]
        ]
      }
    },
    {
      "title": "`MetricOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-72",
        "language": "typescript",
        "filename": "api-observability-logging-72.ts",
        "content": "export interface MetricOptions {\n    readonly description?: string | undefined;\n    readonly unit?: string | undefined;\n}",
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
            "`description`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`unit`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`METRICS_TOKEN`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-73",
        "language": "typescript",
        "filename": "api-observability-logging-73.ts",
        "content": "export declare const METRICS_TOKEN: Token<MetricsRegistry>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MetricSnapshot`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-74",
        "language": "typescript",
        "filename": "api-observability-logging-74.ts",
        "content": "export interface MetricSnapshot {\n    readonly name: string;\n    readonly type: MetricType;\n    readonly description?: string | undefined;\n    readonly unit?: string | undefined;\n    readonly values: readonly (CounterValueSnapshot | HistogramValueSnapshot)[];\n}",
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
            "`type`",
            "Required",
            "`MetricType`"
          ],
          [
            "`description`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`unit`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`values`",
            "Required",
            "`readonly (CounterValueSnapshot | HistogramValueSnapshot)[]`"
          ]
        ]
      }
    },
    {
      "title": "`MetricsRegistry`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-75",
        "language": "typescript",
        "filename": "api-observability-logging-75.ts",
        "content": "export declare class MetricsRegistry {\n    #private;\n    constructor(options?: MetricsRegistryOptions);\n    createCounter(name: string, options?: MetricOptions): Counter;\n    createGauge(name: string, options?: MetricOptions): Gauge;\n    createHistogram(name: string, options?: HistogramOptions): Histogram;\n    getMetrics(): readonly MetricSnapshot[];\n    flush(): Promise<void>;\n    reset(): void;\n    shutdown(): Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`MetricsRegistryOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-76",
        "language": "typescript",
        "filename": "api-observability-logging-76.ts",
        "content": "export interface MetricsRegistryOptions {\n    readonly maxCardinality?: number | undefined;\n    readonly exporters?: readonly MetricExporter[] | undefined;\n}",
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
            "`maxCardinality`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`exporters`",
            "Optional",
            "`readonly MetricExporter[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`MetricType`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-77",
        "language": "typescript",
        "filename": "api-observability-logging-77.ts",
        "content": "export type MetricType = \"counter\" | \"gauge\" | \"histogram\";",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`observability`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Observability middleware for RovixJS HTTP request lifecycle."
      ],
      "code": {
        "id": "api-observability-logging-code-78",
        "language": "typescript",
        "filename": "api-observability-logging-78.ts",
        "content": "export declare function observability<TContext extends {\n    readonly request: HttpRequest;\n    route?: {\n        path?: string;\n    };\n} = {\n    readonly request: HttpRequest;\n    route?: {\n        path?: string;\n    };\n}>(options?: ObservabilityOptions | ObservabilityManager): HttpMiddleware<TContext>;",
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
            "Optional",
            "`ObservabilityOptions | ObservabilityManager`"
          ]
        ]
      }
    },
    {
      "title": "`OBSERVABILITY_TOKEN`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-79",
        "language": "typescript",
        "filename": "api-observability-logging-79.ts",
        "content": "export declare const OBSERVABILITY_TOKEN: Token<ObservabilityManager>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ObservabilityFeatureOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-80",
        "language": "typescript",
        "filename": "api-observability-logging-80.ts",
        "content": "export interface ObservabilityFeatureOptions extends ObservabilityOptions {\n    readonly name?: string | undefined;\n    readonly global?: boolean | undefined;\n    readonly manager?: ObservabilityManager | undefined;\n}",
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
            "Optional",
            "`string | undefined`"
          ],
          [
            "`global`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`manager`",
            "Optional",
            "`ObservabilityManager | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`ObservabilityManager`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-81",
        "language": "typescript",
        "filename": "api-observability-logging-81.ts",
        "content": "export interface ObservabilityManager {\n    readonly tracer: Tracer;\n    readonly metrics: MetricsRegistry;\n    shutdown(): Promise<void>;\n    forceFlush(): Promise<void>;\n}",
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
            "`tracer`",
            "Required",
            "`Tracer`"
          ],
          [
            "`metrics`",
            "Required",
            "`MetricsRegistry`"
          ],
          [
            "`shutdown`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`forceFlush`",
            "Required",
            "`Promise<void>`"
          ]
        ]
      }
    },
    {
      "title": "`ObservabilityOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-82",
        "language": "typescript",
        "filename": "api-observability-logging-82.ts",
        "content": "export interface ObservabilityOptions {\n    readonly serviceName?: string | undefined;\n    readonly sampler?: Sampler | undefined;\n    readonly spanProcessors?: readonly SpanProcessor[] | undefined;\n    readonly spanExporters?: readonly SpanExporter[] | undefined;\n    readonly metricExporters?: readonly MetricExporter[] | undefined;\n    readonly propagateResponseHeaders?: boolean | undefined;\n    readonly redactHeaders?: readonly string[] | undefined;\n    readonly redactQueryKeys?: readonly string[] | undefined;\n    readonly recordRequestSize?: boolean | undefined;\n    readonly recordResponseSize?: boolean | undefined;\n    readonly maxMetricCardinality?: number | undefined;\n    readonly asyncLocalStorage?: boolean | undefined;\n}",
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
            "`serviceName`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`sampler`",
            "Optional",
            "`Sampler | undefined`"
          ],
          [
            "`spanProcessors`",
            "Optional",
            "`readonly SpanProcessor[] | undefined`"
          ],
          [
            "`spanExporters`",
            "Optional",
            "`readonly SpanExporter[] | undefined`"
          ],
          [
            "`metricExporters`",
            "Optional",
            "`readonly MetricExporter[] | undefined`"
          ],
          [
            "`propagateResponseHeaders`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`redactHeaders`",
            "Optional",
            "`readonly string[] | undefined`"
          ],
          [
            "`redactQueryKeys`",
            "Optional",
            "`readonly string[] | undefined`"
          ],
          [
            "`recordRequestSize`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`recordResponseSize`",
            "Optional",
            "`boolean | undefined`"
          ],
          [
            "`maxMetricCardinality`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`asyncLocalStorage`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`PARENT_BASED`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-83",
        "language": "typescript",
        "filename": "api-observability-logging-83.ts",
        "content": "export declare const PARENT_BASED: Readonly<ParentBasedSampler>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`ParentBasedSampler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Sampler that honors the parent's sampling decision if present, otherwise falls back to a root sampler (default: AlwaysOn)."
      ],
      "code": {
        "id": "api-observability-logging-code-84",
        "language": "typescript",
        "filename": "api-observability-logging-84.ts",
        "content": "export declare class ParentBasedSampler implements Sampler {\n    #private;\n    constructor(options?: {\n        root?: Sampler;\n    });\n    shouldSample(parentContext: TraceContext | undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>): SamplingResult;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`parseTraceParent`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Parses a W3C traceparent header value. Format: {version}-{traceId}-{parentSpanId}-{traceFlags} Returns undefined if invalid."
      ],
      "code": {
        "id": "api-observability-logging-code-85",
        "language": "typescript",
        "filename": "api-observability-logging-85.ts",
        "content": "export declare function parseTraceParent(headerValue?: string | readonly string[]): TraceContext | undefined;",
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
            "`headerValue`",
            "Optional",
            "`string | readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`parseTraceState`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Parses and sanitizes a W3C tracestate header value."
      ],
      "code": {
        "id": "api-observability-logging-code-86",
        "language": "typescript",
        "filename": "api-observability-logging-86.ts",
        "content": "export declare function parseTraceState(headerValue?: string | readonly string[]): string | undefined;",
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
            "`headerValue`",
            "Optional",
            "`string | readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`ReadableSpan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-87",
        "language": "typescript",
        "filename": "api-observability-logging-87.ts",
        "content": "export interface ReadableSpan {\n    readonly name: string;\n    readonly kind: SpanKind;\n    readonly spanContext: TraceContext;\n    readonly parentSpanId?: string | undefined;\n    readonly startTime: number;\n    readonly endTime?: number | undefined;\n    readonly durationMs?: number | undefined;\n    readonly status: SpanStatus;\n    readonly attributes: SpanAttributes;\n    readonly events: readonly SpanEvent[];\n    readonly ended: boolean;\n}",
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
            "`kind`",
            "Required",
            "`SpanKind`"
          ],
          [
            "`spanContext`",
            "Required",
            "`TraceContext`"
          ],
          [
            "`parentSpanId`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`startTime`",
            "Required",
            "`number`"
          ],
          [
            "`endTime`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`durationMs`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`status`",
            "Required",
            "`SpanStatus`"
          ],
          [
            "`attributes`",
            "Required",
            "`SpanAttributes`"
          ],
          [
            "`events`",
            "Required",
            "`readonly SpanEvent[]`"
          ],
          [
            "`ended`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`redactSecretsInString`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Redacts database URLs and bearer tokens in strings (e.g. error messages)."
      ],
      "code": {
        "id": "api-observability-logging-code-88",
        "language": "typescript",
        "filename": "api-observability-logging-88.ts",
        "content": "export declare function redactSecretsInString(text: string): string;",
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
      "title": "`runWithSpan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-89",
        "language": "typescript",
        "filename": "api-observability-logging-89.ts",
        "content": "export declare function runWithSpan<T>(span: Span, fn: () => T | Promise<T>): T | Promise<T>;",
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
            "`span`",
            "Required",
            "`Span`"
          ],
          [
            "`fn`",
            "Required",
            "`() => T | Promise<T>`"
          ]
        ]
      }
    },
    {
      "title": "`Sampler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-90",
        "language": "typescript",
        "filename": "api-observability-logging-90.ts",
        "content": "export interface Sampler {\n    shouldSample(parentContext: TraceContext | undefined, traceId: string, spanName: string, spanKind: SpanKind, attributes?: Readonly<Record<string, SpanAttributeValue>>): SamplingResult;\n}",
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
            "`shouldSample`",
            "Required",
            "`SamplingResult`"
          ]
        ]
      }
    },
    {
      "title": "`SamplingDecision`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-91",
        "language": "typescript",
        "filename": "api-observability-logging-91.ts",
        "content": "export declare const SamplingDecision: {\n    readonly NOT_RECORD: 0;\n    readonly RECORD_ONLY: 1;\n    readonly RECORD_AND_SAMPLE: 2;\n};\nexport type SamplingDecision = (typeof SamplingDecision)[keyof typeof SamplingDecision];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`SamplingResult`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-92",
        "language": "typescript",
        "filename": "api-observability-logging-92.ts",
        "content": "export interface SamplingResult {\n    readonly decision: SamplingDecision;\n    readonly attributes?: Readonly<Record<string, SpanAttributeValue>> | undefined;\n}",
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
            "`decision`",
            "Required",
            "`SamplingDecision`"
          ],
          [
            "`attributes`",
            "Optional",
            "`Readonly<Record<string, SpanAttributeValue>> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`sanitizeHeaders`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Redacts sensitive headers from a header record."
      ],
      "code": {
        "id": "api-observability-logging-code-93",
        "language": "typescript",
        "filename": "api-observability-logging-93.ts",
        "content": "export declare function sanitizeHeaders(headers: Readonly<Record<string, unknown>>, redactHeaderNames?: readonly string[]): Record<string, string>;",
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
            "`headers`",
            "Required",
            "`Readonly<Record<string, unknown>>`"
          ],
          [
            "`redactHeaderNames`",
            "Optional",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`sanitizeQueryString`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Sanitizes and redacts sensitive query parameters from a URL query string."
      ],
      "code": {
        "id": "api-observability-logging-code-94",
        "language": "typescript",
        "filename": "api-observability-logging-94.ts",
        "content": "export declare function sanitizeQueryString(queryString: string, redactKeys?: readonly string[]): string;",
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
            "`queryString`",
            "Required",
            "`string`"
          ],
          [
            "`redactKeys`",
            "Optional",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`sanitizeUrl`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Sanitizes a URL path and query, redacting basic auth and sensitive query parameters."
      ],
      "code": {
        "id": "api-observability-logging-code-95",
        "language": "typescript",
        "filename": "api-observability-logging-95.ts",
        "content": "export declare function sanitizeUrl(url: string, redactKeys?: readonly string[]): string;",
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
            "`string`"
          ],
          [
            "`redactKeys`",
            "Optional",
            "`readonly string[]`"
          ]
        ]
      }
    },
    {
      "title": "`serializeTraceParent`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented",
        "**Description:** Serializes a TraceContext to a W3C traceparent header string."
      ],
      "code": {
        "id": "api-observability-logging-code-96",
        "language": "typescript",
        "filename": "api-observability-logging-96.ts",
        "content": "export declare function serializeTraceParent(context: TraceContext): string;",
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
            "`context`",
            "Required",
            "`TraceContext`"
          ]
        ]
      }
    },
    {
      "title": "`setActiveSpan`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-97",
        "language": "typescript",
        "filename": "api-observability-logging-97.ts",
        "content": "export declare function setActiveSpan(target: object, span: Span): void;",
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
            "`target`",
            "Required",
            "`object`"
          ],
          [
            "`span`",
            "Required",
            "`Span`"
          ]
        ]
      }
    },
    {
      "title": "`setMetricsRegistry`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-98",
        "language": "typescript",
        "filename": "api-observability-logging-98.ts",
        "content": "export declare function setMetricsRegistry(target: object, registry: MetricsRegistry): void;",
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
            "`target`",
            "Required",
            "`object`"
          ],
          [
            "`registry`",
            "Required",
            "`MetricsRegistry`"
          ]
        ]
      }
    },
    {
      "title": "`setTraceContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `function` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-99",
        "language": "typescript",
        "filename": "api-observability-logging-99.ts",
        "content": "export declare function setTraceContext(target: object, context: TraceContext): void;",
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
            "`target`",
            "Required",
            "`object`"
          ],
          [
            "`context`",
            "Required",
            "`TraceContext`"
          ]
        ]
      }
    },
    {
      "title": "`SimpleSpanProcessor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Simple span processor that synchronously forwards completed spans to an exporter."
      ],
      "code": {
        "id": "api-observability-logging-code-100",
        "language": "typescript",
        "filename": "api-observability-logging-100.ts",
        "content": "export declare class SimpleSpanProcessor implements SpanProcessor {\n    #private;\n    constructor(exporter: SpanExporter);\n    onStart(): void;\n    onEnd(span: ReadableSpan): void;\n    shutdown(): Promise<void>;\n    forceFlush(): Promise<void>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`Span`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-101",
        "language": "typescript",
        "filename": "api-observability-logging-101.ts",
        "content": "export interface Span extends ReadableSpan {\n    updateName(name: string): this;\n    setAttribute(key: string, value: SpanAttributeValue): this;\n    setAttributes(attributes: Record<string, SpanAttributeValue>): this;\n    setStatus(status: SpanStatus): this;\n    recordException(exception: unknown, time?: number): this;\n    addEvent(name: string, attributes?: Record<string, unknown>, time?: number): this;\n    end(endTime?: number): void;\n    isRecording(): boolean;\n}",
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
            "`updateName`",
            "Required",
            "`this`"
          ],
          [
            "`setAttribute`",
            "Required",
            "`this`"
          ],
          [
            "`setAttributes`",
            "Required",
            "`this`"
          ],
          [
            "`setStatus`",
            "Required",
            "`this`"
          ],
          [
            "`recordException`",
            "Required",
            "`this`"
          ],
          [
            "`addEvent`",
            "Required",
            "`this`"
          ],
          [
            "`end`",
            "Required",
            "`void`"
          ],
          [
            "`isRecording`",
            "Required",
            "`boolean`"
          ]
        ]
      }
    },
    {
      "title": "`SpanAttributes`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-102",
        "language": "typescript",
        "filename": "api-observability-logging-102.ts",
        "content": "export type SpanAttributes = Readonly<Record<string, SpanAttributeValue>>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`SpanAttributeValue`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `type` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-103",
        "language": "typescript",
        "filename": "api-observability-logging-103.ts",
        "content": "export type SpanAttributeValue = string | number | boolean | readonly string[] | readonly number[] | readonly boolean[];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`SpanEvent`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-104",
        "language": "typescript",
        "filename": "api-observability-logging-104.ts",
        "content": "export interface SpanEvent {\n    readonly name: string;\n    readonly time: number;\n    readonly attributes?: Readonly<Record<string, unknown>> | undefined;\n}",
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
            "`time`",
            "Required",
            "`number`"
          ],
          [
            "`attributes`",
            "Optional",
            "`Readonly<Record<string, unknown>> | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`SpanExporter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-105",
        "language": "typescript",
        "filename": "api-observability-logging-105.ts",
        "content": "export interface SpanExporter {\n    export(spans: readonly ReadableSpan[]): Promise<void> | void;\n    shutdown(): Promise<void> | void;\n    forceFlush(): Promise<void> | void;\n}",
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
            "`export`",
            "Required",
            "`Promise<void> | void`"
          ],
          [
            "`shutdown`",
            "Required",
            "`Promise<void> | void`"
          ],
          [
            "`forceFlush`",
            "Required",
            "`Promise<void> | void`"
          ]
        ]
      }
    },
    {
      "title": "`SpanImpl`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-106",
        "language": "typescript",
        "filename": "api-observability-logging-106.ts",
        "content": "export declare class SpanImpl implements Span {\n    #private;\n    constructor(name: string, spanContext: TraceContext, options: {\n        parentSpanId?: string | undefined;\n        kind?: SpanKind | undefined;\n        startTime?: number | undefined;\n        recording?: boolean | undefined;\n        attributes?: Record<string, SpanAttributeValue> | undefined;\n        onEnd: (span: ReadableSpan) => void;\n    });\n    get name(): string;\n    updateName(value: string): this;\n    get kind(): SpanKind;\n    get spanContext(): TraceContext;\n    get parentSpanId(): string | undefined;\n    get startTime(): number;\n    get endTime(): number | undefined;\n    get durationMs(): number | undefined;\n    get status(): SpanStatus;\n    get attributes(): SpanAttributes;\n    get events(): readonly SpanEvent[];\n    get ended(): boolean;\n    isRecording(): boolean;\n    setAttribute(key: string, value: SpanAttributeValue): this;\n    setAttributes(attributes: Record<string, SpanAttributeValue>): this;\n    setStatus(status: SpanStatus): this;\n    recordException(exception: unknown, time?: number): this;\n    addEvent(name: string, attributes?: Record<string, unknown>, time?: number): this;\n    end(endTime?: number): void;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`SpanKind`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-107",
        "language": "typescript",
        "filename": "api-observability-logging-107.ts",
        "content": "export declare const SpanKind: {\n    readonly INTERNAL: 0;\n    readonly SERVER: 1;\n    readonly CLIENT: 2;\n    readonly PRODUCER: 3;\n    readonly CONSUMER: 4;\n};\nexport type SpanKind = (typeof SpanKind)[keyof typeof SpanKind];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`SpanOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-108",
        "language": "typescript",
        "filename": "api-observability-logging-108.ts",
        "content": "export interface SpanOptions {\n    readonly kind?: SpanKind | undefined;\n    readonly attributes?: Record<string, SpanAttributeValue> | undefined;\n    readonly startTime?: number | undefined;\n    readonly parent?: TraceContext | undefined;\n}",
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
            "Optional",
            "`SpanKind | undefined`"
          ],
          [
            "`attributes`",
            "Optional",
            "`Record<string, SpanAttributeValue> | undefined`"
          ],
          [
            "`startTime`",
            "Optional",
            "`number | undefined`"
          ],
          [
            "`parent`",
            "Optional",
            "`TraceContext | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`SpanProcessor`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-109",
        "language": "typescript",
        "filename": "api-observability-logging-109.ts",
        "content": "export interface SpanProcessor {\n    onStart(span: Span, parentContext?: TraceContext): void;\n    onEnd(span: ReadableSpan): void;\n    shutdown(): Promise<void>;\n    forceFlush(): Promise<void>;\n}",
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
            "`onStart`",
            "Required",
            "`void`"
          ],
          [
            "`onEnd`",
            "Required",
            "`void`"
          ],
          [
            "`shutdown`",
            "Required",
            "`Promise<void>`"
          ],
          [
            "`forceFlush`",
            "Required",
            "`Promise<void>`"
          ]
        ]
      }
    },
    {
      "title": "`SpanStatus`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-110",
        "language": "typescript",
        "filename": "api-observability-logging-110.ts",
        "content": "export interface SpanStatus {\n    readonly code: SpanStatusCode;\n    readonly message?: string | undefined;\n}",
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
            "`code`",
            "Required",
            "`SpanStatusCode`"
          ],
          [
            "`message`",
            "Optional",
            "`string | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`SpanStatusCode`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-111",
        "language": "typescript",
        "filename": "api-observability-logging-111.ts",
        "content": "export declare const SpanStatusCode: {\n    readonly UNSET: 0;\n    readonly OK: 1;\n    readonly ERROR: 2;\n};\nexport type SpanStatusCode = (typeof SpanStatusCode)[keyof typeof SpanStatusCode];",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`TRACE_FLAGS_NONE`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-112",
        "language": "typescript",
        "filename": "api-observability-logging-112.ts",
        "content": "export declare const TRACE_FLAGS_NONE = 0;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`TRACE_FLAGS_SAMPLED`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented",
        "**Description:** OpenTelemetry and W3C Trace Context compatible contracts and types."
      ],
      "code": {
        "id": "api-observability-logging-code-113",
        "language": "typescript",
        "filename": "api-observability-logging-113.ts",
        "content": "export declare const TRACE_FLAGS_SAMPLED = 1;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`TraceContext`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-114",
        "language": "typescript",
        "filename": "api-observability-logging-114.ts",
        "content": "export interface TraceContext {\n    readonly traceId: string;\n    readonly spanId: string;\n    readonly traceFlags: number;\n    readonly traceState?: string | undefined;\n    readonly isRemote?: boolean | undefined;\n}",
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
            "`traceId`",
            "Required",
            "`string`"
          ],
          [
            "`spanId`",
            "Required",
            "`string`"
          ],
          [
            "`traceFlags`",
            "Required",
            "`number`"
          ],
          [
            "`traceState`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`isRemote`",
            "Optional",
            "`boolean | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`TraceIdRatioBasedSampler`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented",
        "**Description:** Sampler that deterministically samples a fraction of traces based on traceId."
      ],
      "code": {
        "id": "api-observability-logging-code-115",
        "language": "typescript",
        "filename": "api-observability-logging-115.ts",
        "content": "export declare class TraceIdRatioBasedSampler implements Sampler {\n    #private;\n    constructor(ratio: number);\n    get ratio(): number;\n    shouldSample(_parentContext: TraceContext | undefined, traceId: string): SamplingResult;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`Tracer`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `class` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-116",
        "language": "typescript",
        "filename": "api-observability-logging-116.ts",
        "content": "export declare class Tracer {\n    #private;\n    constructor(name: string, version?: string, options?: TracerOptions);\n    get name(): string;\n    get version(): string | undefined;\n    startSpan(name: string, options?: SpanOptions, parentContext?: TraceContext): Span;\n    startActiveSpan<T>(name: string, fn: (span: Span) => Promise<T> | T, options?: SpanOptions, parentContext?: TraceContext): Promise<T>;\n}",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`TRACER_TOKEN`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `const` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-117",
        "language": "typescript",
        "filename": "api-observability-logging-117.ts",
        "content": "export declare const TRACER_TOKEN: Token<Tracer>;",
        "executable": false,
        "verificationType": "none",
        "verificationNotes": "Type definition, API signature, or structural TypeScript snippet"
      }
    },
    {
      "title": "`TracerOptions`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-118",
        "language": "typescript",
        "filename": "api-observability-logging-118.ts",
        "content": "export interface TracerOptions {\n    readonly sampler?: Sampler | undefined;\n    readonly processors?: readonly SpanProcessor[] | undefined;\n}",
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
            "`sampler`",
            "Optional",
            "`Sampler | undefined`"
          ],
          [
            "`processors`",
            "Optional",
            "`readonly SpanProcessor[] | undefined`"
          ]
        ]
      }
    },
    {
      "title": "`UpDownCounter`",
      "headingLevel": 3,
      "list": [
        "**Package:** `@rovixjs-internal/observability` · **Kind:** `interface` · **Status:** Implemented"
      ],
      "code": {
        "id": "api-observability-logging-code-119",
        "language": "typescript",
        "filename": "api-observability-logging-119.ts",
        "content": "export interface UpDownCounter {\n    readonly name: string;\n    readonly description?: string | undefined;\n    readonly unit?: string | undefined;\n    add(value: number, attributes?: MetricAttributes): void;\n    set(value: number, attributes?: MetricAttributes): void;\n}",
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
            "`description`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`unit`",
            "Optional",
            "`string | undefined`"
          ],
          [
            "`add`",
            "Required",
            "`void`"
          ],
          [
            "`set`",
            "Required",
            "`void`"
          ]
        ]
      }
    }
  ]
};

export default doc;
