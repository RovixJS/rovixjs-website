import assert from "node:assert";
import React, { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { hydrateRoot } from "react-dom/client";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import { JSDOM } from "jsdom";
import { routes, Document, serializeErrors, DOCS_DATA } from "../dist/server/main.js";

console.log("=== Running React 19 & React Router 7 Hydration Suite (JSDOM) ===\n");

let passed = 0;
let total = 0;

async function it(name, fn) {
  total++;
  try {
    await fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}:`, err);
    throw err;
  }
}

const staticHandler = createStaticHandler(routes);

// HYD-1: Server SSR HTML Document Generation
let ssrHtml = "";
let ssrContext;
await it("HYD-1: StaticHandler queries root and renders Document shell", async () => {
  const req = new Request("http://localhost:3000/");
  ssrContext = await staticHandler.query(req);
  assert.strictEqual(ssrContext instanceof Response, false);

  const router = createStaticRouter(staticHandler.dataRoutes, ssrContext);
  const nonce = "test-csp-nonce-12345";

  ssrHtml =
    "<!DOCTYPE html>" +
    renderToString(
      React.createElement(
        Document,
        {
          nonce,
          assets: { js: "/assets/entry.js", css: "/assets/style.css" },
          title: "RovixJS Test",
          description: "Test description",
          context: ssrContext,
        },
        React.createElement(StaticRouterProvider, { router, context: ssrContext, hydrate: false })
      )
    );

  assert(ssrHtml.startsWith("<!DOCTYPE html>"));
  assert(ssrHtml.includes('<div id="root">'));
  assert(ssrHtml.includes("window.__staticRouterHydrationData = JSON.parse("));
  assert(ssrHtml.includes('nonce="test-csp-nonce-12345"'));
});

// HYD-2: Client Hydration in JSDOM with Zero Errors
await it("HYD-2: React 19 hydrateRoot hydrates server HTML without mismatch errors", async () => {
  const dom = new JSDOM(ssrHtml, {
    url: "http://localhost:3000/",
    runScripts: "dangerously",
  });

  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  globalThis.window.__staticRouterHydrationData = dom.window.__staticRouterHydrationData;

  const scriptTags = Array.from(dom.window.document.querySelectorAll("script"));
  const scriptTag = scriptTags.find((s) => s.textContent.includes("__staticRouterHydrationData"));
  assert(scriptTag, "Hydration script tag exists in DOM");

  const parsedData = dom.window.__staticRouterHydrationData;
  assert(parsedData, "Hydration data parsed by JSDOM script execution");
  assert(parsedData.loaderData, "loaderData present in hydration data");

  const recoverableErrors = [];
  const clientRouter = createBrowserRouter(routes, {
    window: dom.window,
    hydrationData: parsedData,
  });

  const rootElement = dom.window.document.getElementById("root");
  assert(rootElement, "DOM container #root exists");

  const root = hydrateRoot(
    rootElement,
    React.createElement(
      StrictMode,
      null,
      React.createElement(RouterProvider, { router: clientRouter })
    ),
    {
      onRecoverableError(err) {
        recoverableErrors.push(err);
      },
    }
  );

  assert.strictEqual(
    recoverableErrors.length,
    0,
    `Expected 0 recoverable errors, got: ${recoverableErrors}`
  );
  assert(rootElement.textContent.includes("RovixJS"), "Container preserves hydrated content");

  // HYD-3: Client-side Navigation
  await clientRouter.navigate("/docs/getting-started");
  // Allow microtasks to complete DOM update
  await new Promise((r) => setTimeout(r, 80));

  assert(
    rootElement.textContent.includes("Getting Started"),
    "Client-side navigation updated DOM to Getting Started"
  );
  assert(
    rootElement.textContent.includes("Quick Start via CLI"),
    "Client-side navigation rendered topic sections"
  );
  root.unmount();
});

// HYD-4: 404 RouteErrorResponse Serialization & Hydration
await it("HYD-4: 404 RouteErrorResponse serializes status and renders ErrorBoundary", async () => {
  const req = new Request("http://localhost:3000/docs/non-existent-topic");
  const errContext = await staticHandler.query(req);

  assert.strictEqual(errContext.statusCode, 404);
  const serialized = serializeErrors(errContext.errors);
  assert(serialized, "Errors serialized");

  const router = createStaticRouter(staticHandler.dataRoutes, errContext);
  const errHtml = renderToString(
    React.createElement(
      Document,
      {
        nonce: "test-err-nonce",
        assets: { js: "/assets/entry.js" },
        title: "404",
        description: "Not found",
        context: errContext,
      },
      React.createElement(StaticRouterProvider, { router, context: errContext, hydrate: false })
    )
  );

  assert(errHtml.includes("404"), "ErrorBoundary rendered 404");
  assert(errHtml.includes("Not Found"), "ErrorBoundary rendered Not Found text");
});

// HYD-5: 500 TypeError Serialization (requires explicit ROVIX_ENABLE_TEST_ROUTES=1)
await it("HYD-5: /docs/crash is 404 by default and returns 500 TypeError when test routes enabled", async () => {
  const defaultCtx = await staticHandler.query(new Request("http://localhost:3000/docs/crash"));
  assert.strictEqual(defaultCtx.statusCode, 404);

  process.env.ROVIX_ENABLE_TEST_ROUTES = "1";
  try {
    const req = new Request("http://localhost:3000/docs/crash");
    const errContext = await staticHandler.query(req);

    assert.strictEqual(errContext.statusCode, 500);
    const serialized = serializeErrors(errContext.errors);
    assert(serialized, "Errors serialized");

    const router = createStaticRouter(staticHandler.dataRoutes, errContext);
    const errHtml = renderToString(
      React.createElement(
        Document,
        {
          nonce: "test-crash-nonce",
          assets: { js: "/assets/entry.js" },
          title: "500",
          description: "Crash",
          context: errContext,
        },
        React.createElement(StaticRouterProvider, { router, context: errContext, hydrate: false })
      )
    );

    assert(errHtml.includes("500"), "ErrorBoundary rendered 500 status");
    assert(errHtml.includes("Simulated server loader crash"), "ErrorBoundary rendered error message");
  } finally {
    delete process.env.ROVIX_ENABLE_TEST_ROUTES;
  }
});

// HYD-6: Redirect Handling
await it("HYD-6: Loader redirect returns Response with status 302 and Location when enabled", async () => {
  process.env.ROVIX_ENABLE_TEST_ROUTES = "1";
  try {
    const req = new Request("http://localhost:3000/redirect-test");
    const res = await staticHandler.query(req);
    assert(res instanceof Response, "Expected Response from redirect");
    assert.strictEqual(res.status, 302);
    assert.strictEqual(res.headers.get("Location"), "/redirect-target");
  } finally {
    delete process.env.ROVIX_ENABLE_TEST_ROUTES;
  }
});

console.log(`\n[PASS] React 19 Hydration Suite: ${passed}/${total} passed.\n`);
