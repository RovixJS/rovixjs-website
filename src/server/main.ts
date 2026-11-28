if (!process.env.NODE_ENV || process.env.NODE_ENV === "test") {
  process.env.NODE_ENV = "production";
}

import {
  createNodeHttpServer,
  createNodeHttpApplication,
  createHttpErrorHandler,
  type HttpResponse,
  type NodeHttpRequest,
} from "@rovixjs-internal/node";
import type { HttpRequestHeaderValue } from "@rovixjs-internal/http";
import { createRouter } from "@rovixjs-internal/router";
import { securityHeaders, rateLimit } from "@rovixjs-internal/security";
import { renderPage } from "./entry.js";
import { serveStaticAsset } from "./static.js";
export { routes } from "../shared/routes.js";
export { Document, serializeErrors } from "../shared/Document.js";
import { ALL_DOCS_SUMMARY, DOCS_DATA, searchDocs } from "../shared/docs-data.js";

export { DOCS_DATA, searchDocs };
export { renderPage, serveStaticAsset };
export { isPathContained } from "./static.js";
export { toFetchRequest, convertFetchResponse } from "./bridge.js";
export { generateCspNonce, createPerRequestCsp } from "./csp.js";

import { readFileSync, existsSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export interface ServerOptions {
  port?: number;
  host?: string;
}

export function resolveManifestAssets(): { js: string; css?: string } {
  const assets: { js: string; css?: string } = { js: "/assets/entry.js", css: undefined };
  const moduleDir = dirname(fileURLToPath(import.meta.url));
  const candidates = [
    resolve(process.cwd(), "dist", "client", ".vite", "manifest.json"),
    resolve(process.cwd(), "dist", "server", "manifest.json"),
    resolve(moduleDir, "manifest.json"),
  ];

  for (const manifestPath of candidates) {
    if (!existsSync(manifestPath)) continue;
    try {
      const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
      const entry = manifest["src/client/entry.tsx"];
      if (entry) {
        assets.js = "/" + entry.file;
        if (entry.css && entry.css.length > 0) {
          assets.css = "/" + entry.css[0];
        }
        return assets;
      }
    } catch {}
  }
  return assets;
}

export function buildServerApp(options: ServerOptions = {}) {
  const port = options.port ?? Number(process.env.PORT || 3000);
  const host = options.host ?? (process.env.HOST || "127.0.0.1");

  const manifestAssets = resolveManifestAssets();

  const router = createRouter((r) => {
    // 1. Global Baseline Security Headers (dynamic CSP compiled per request in renderPage)
    r.use(
      securityHeaders({
        contentSecurityPolicy: false,
        frameOptions: "DENY",
        xContentTypeOptions: "nosniff",
        referrerPolicy: "strict-origin-when-cross-origin",
      })
    );

    // 2. Sliding-Window Rate Limiting
    r.use(
      rateLimit({
        windowMs: 60_000,
        maxRequests: 10_000,
      })
    );

    // 3. Health & Telemetry Endpoint
    r.get("/api/health", async () => ({
      statusCode: 200,
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        status: "ok",
        framework: "RovixJS",
        phase: "Phase 01 — Native Backend Integration",
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        memory: process.memoryUsage(),
      }),
    }));

    // 4. Request Body Echo Endpoint
    r.post("/api/echo", async (ctx) => {
      const chunks: Buffer[] = [];
      const reqBody = ctx.request.body as AsyncIterable<Uint8Array> | undefined;
      if (reqBody && Symbol.asyncIterator in Object(reqBody)) {
        for await (const chunk of reqBody) {
          chunks.push(Buffer.from(chunk));
        }
      }
      const rawBody = Buffer.concat(chunks).toString("utf8");
      return {
        statusCode: 200,
        headers: { "content-type": "application/json; charset=utf-8" },
        body: JSON.stringify({ received: rawBody, method: ctx.request.method }),
      };
    });

    // 5. Static Assets Delivery (Hashed assets with immutable caching & traversal protection)
    r.get("/assets/*path", async (ctx) => {
      return serveStaticAsset(ctx.request as NodeHttpRequest);
    });

    // 5b. Direct Favicon Endpoint
    r.get("/favicon.ico", async (ctx) => {
      const staticReq = { ...(ctx.request as NodeHttpRequest), url: "/assets/favicon.ico" };
      return serveStaticAsset(staticReq);
    });

    // 5c. SEO Robots & XML Sitemap Endpoints
    r.get("/robots.txt", async () => ({
      statusCode: 200,
      headers: { "content-type": "text/plain; charset=utf-8" },
      body: "User-agent: *\nAllow: /\nSitemap: https://rovixjs.dev/sitemap.xml\n",
    }));

    r.get("/sitemap.xml", async () => {
      const urls = [
        "https://rovixjs.dev/",
        ...ALL_DOCS_SUMMARY.map((d) => `https://rovixjs.dev/docs/${d.slug}`),
      ];
      const urlEntries = urls
        .map((u) => `  <url><loc>${u}</loc><changefreq>weekly</changefreq></url>`)
        .join("\n");
      return {
        statusCode: 200,
        headers: { "content-type": "application/xml; charset=utf-8" },
        body: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`,
      };
    });

    // 6. SSR Web Routes (GET & HEAD)
    const handleSsr = async (ctx: { request: unknown }) => {
      try {
        const { response } = await renderPage(ctx.request as NodeHttpRequest, manifestAssets);
        return response;
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : "Unknown SSR error";
        return {
          statusCode: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
          body: `<!DOCTYPE html><html><body style="font-family:sans-serif;padding:2rem;background:#070b14;color:#f87171"><h1>500 — Server SSR Error</h1><pre>${errorMsg}</pre></body></html>`,
        };
      }
    };

    r.on(["GET", "HEAD"], "/", handleSsr);
    r.on(["GET", "HEAD"], "/*path", handleSsr);
  });

  const app = createNodeHttpApplication({
    configuration: {
      defaults: {
        server: { host, port },
        environment: process.env.NODE_ENV || "production",
      },
      validate: (config: unknown) => config,
    },
    http: {
      host,
      port,
    },
    handler: router.handle,
  });

  return { server: app.server, router, app, port, host };
}

function copyIncomingHeaders(
  source: IncomingMessage["headers"]
): Readonly<Record<string, HttpRequestHeaderValue>> {
  const headers: Record<string, HttpRequestHeaderValue> = Object.create(null);
  for (const name of Object.keys(source)) {
    const value = source[name];
    headers[name] =
      typeof value === "string" || value === undefined ? value : Object.freeze(value.slice());
  }
  return Object.freeze(headers);
}

function writeNodeHttpResponse(
  res: ServerResponse,
  result: HttpResponse,
  method: string
): void {
  res.statusCode = result.statusCode;
  if (result.headers !== undefined) {
    for (const [name, value] of Object.entries(result.headers)) {
      if (value !== undefined) {
        res.setHeader(
          name,
          typeof value === "number" || typeof value === "string" ? value : [...value]
        );
      }
    }
  }
  if (method.toUpperCase() === "HEAD") {
    res.end();
    return;
  }
  res.end(result.body);
}

export function resolveVercelRequestUrl(rawUrl: string | undefined): string {
  const fallback = rawUrl && rawUrl.length > 0 ? rawUrl : "/";
  try {
    const parsed = new URL(fallback, "http://localhost");
    const rewrittenPath = parsed.searchParams.get("__pathname");
    if (parsed.searchParams.has("__pathname")) {
      parsed.searchParams.delete("__pathname");
    }
    const pathname =
      parsed.pathname === "/api/ssr" && rewrittenPath !== null
        ? rewrittenPath.startsWith("/")
          ? rewrittenPath
          : `/${rewrittenPath}`
        : parsed.pathname;
    const search = parsed.searchParams.toString();
    return search ? `${pathname}?${search}` : pathname;
  } catch {
    return fallback;
  }
}

export function createVercelHandler(options: ServerOptions = {}) {
  const { app } = buildServerApp(options);
  const errorHandler = createHttpErrorHandler({
    environment: process.env.NODE_ENV === "production" ? "production" : "development",
  });

  return async function vercelHandler(
    req: IncomingMessage,
    res: ServerResponse
  ): Promise<void> {
    const controller = new AbortController();
    const abort = () => controller.abort();
    const abortOnPrematureClose = () => {
      if (!res.writableFinished) {
        abort();
      }
    };

    req.once("aborted", abort);
    res.once("close", abortOnPrematureClose);

    try {
      const method = req.method || "GET";
      const url = resolveVercelRequestUrl(req.url);
      const httpRequest: NodeHttpRequest = Object.freeze({
        body: req,
        headers: copyIncomingHeaders(req.headers),
        method,
        raw: req,
        signal: controller.signal,
        url,
      });

      let result: HttpResponse;
      try {
        result = await app.handle(httpRequest);
      } catch (cause) {
        result = await errorHandler(cause, httpRequest);
      }

      writeNodeHttpResponse(res, result, method);
    } catch {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader("content-type", "text/plain; charset=utf-8");
        res.end("Internal Server Error");
      } else if (!res.destroyed) {
        res.destroy();
      }
    } finally {
      req.off("aborted", abort);
      res.off("close", abortOnPrematureClose);
    }
  };
}

// Auto-run if executed directly as entry script
const isMainScript =
  process.argv[1]?.endsWith("main.js") ||
  process.argv[1]?.endsWith("main.ts") ||
  process.argv[1]?.endsWith("server.js");

if (isMainScript && !process.env.VERCEL) {
  const { server, port, host } = buildServerApp();
  await server.listen();
  console.log(`[RovixJS Server] Listening on http://${host}:${port}`);

  const shutdown = async () => {
    console.log("\n[RovixJS Server] Shutting down cleanly...");
    await server.close();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}
