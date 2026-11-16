import React from "react";
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { routes } from "../shared/routes.js";
import { Document } from "../shared/Document.js";
import { DOCS_DATA } from "../shared/docs-data.js";
import { toFetchRequest, convertFetchResponse } from "./bridge.js";
import { generateCspNonce, createPerRequestCsp } from "./csp.js";
import type { NodeHttpRequest } from "@rovixjs-internal/node";
import type { HttpResponse } from "@rovixjs-internal/http";

const staticHandler = createStaticHandler(routes);

export interface SsrRenderResult {
  response: HttpResponse;
  renderTimeMs: number;
  payloadBytes: number;
}

export async function renderPage(
  req: NodeHttpRequest,
  manifestAssets: { js: string; css?: string } = { js: "/assets/entry.js" }
): Promise<SsrRenderResult> {
  const startTime = performance.now();
  const nonce = generateCspNonce();
  const cspHeaders = createPerRequestCsp(nonce);

  const fetchRequest = toFetchRequest(req, ["127.0.0.1", "::1"]);
  const context = await staticHandler.query(fetchRequest);

  // Branch 1: Loader returned a redirect Response or direct error response
  if (context instanceof Response) {
    const bridgeResponse = await convertFetchResponse(context, req.method);
    return {
      response: {
        ...bridgeResponse,
        headers: {
          ...bridgeResponse.headers,
          ...cspHeaders,
        },
      },
      renderTimeMs: performance.now() - startTime,
      payloadBytes: 0,
    };
  }

  // Branch 2: StaticHandlerContext -> resolve dynamic page metadata
  let pageTitle = "RovixJS — High-Performance Node.js Framework";
  let pageDescription =
    "Native Node.js framework with dual radix routing, constructor DI, and hardened security.";
  const urlPath = new URL(req.url, "http://localhost").pathname;
  let canonicalUrl = `https://rovixjs.dev${urlPath === "/" ? "" : urlPath}`;

  if (urlPath.startsWith("/docs/")) {
    const slug = urlPath.slice("/docs/".length).replace(/\/$/, "");
    const matchedDoc = DOCS_DATA.find((d) => d.slug === slug);
    if (matchedDoc) {
      pageTitle = `${matchedDoc.title} — RovixJS Documentation`;
      pageDescription = matchedDoc.description;
    }
  }

  const router = createStaticRouter(staticHandler.dataRoutes, context);

  // Render Document with hydrate={false}
  const html =
    "<!DOCTYPE html>" +
    renderToString(
      <Document
        nonce={nonce}
        assets={manifestAssets}
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalUrl}
        context={context}
      >
        <StaticRouterProvider router={router} context={context} hydrate={false} />
      </Document>
    );

  const renderTimeMs = performance.now() - startTime;
  const payloadBytes = Buffer.byteLength(html, "utf8");

  // RFC 9110 HEAD method restriction: zero body bytes on wire
  const isHead = (req.method || "GET").toUpperCase() === "HEAD";

  return {
    response: {
      statusCode: context.statusCode || 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "content-length": String(payloadBytes),
        ...cspHeaders,
      },
      body: isHead ? undefined : html,
    },
    renderTimeMs,
    payloadBytes,
  };
}
