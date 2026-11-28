import assert from "node:assert";
import http from "node:http";
import { buildServerApp, resolveManifestAssets } from "../dist/server/main.js";
import { DOCS_DATA } from "../dist/server/main.js";

console.log(
  "=== STARTING FULL ROVIXJS WEBSITE LIVE INTEGRATION TEST SUITE ===\n",
);

const TEST_PORT = 4155;
const BASE_URL = `http://127.0.0.1:${TEST_PORT}`;

const app = buildServerApp({ port: TEST_PORT, host: "127.0.0.1" });
await app.server.listen();
console.log(`[PASS] Server started successfully on ${BASE_URL}\n`);

let passed = 0;
let total = 0;

function it(name, fn) {
  total++;
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}:`, err.message);
    throw err;
  }
}

async function itAsync(name, fn) {
  total++;
  try {
    await fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}:`, err.message);
    throw err;
  }
}

const keepAliveAgent = new http.Agent({ keepAlive: true, maxSockets: 10 });

// Helper for raw http.request
function rawRequest(options, postData) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        host: "127.0.0.1",
        port: TEST_PORT,
        agent: keepAliveAgent,
        ...options,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode,
            headers: res.headers,
            body: Buffer.concat(chunks),
            text: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );
    req.on("error", reject);
    if (postData) {
      req.write(postData);
    }
    req.end();
  });
}

try {
  // 1. Health Check Endpoint
  console.log("[1] Health Check Endpoint Test");
  const healthRes = await rawRequest({ path: "/api/health", method: "GET" });
  it("Health check returns 200 OK", () =>
    assert.strictEqual(healthRes.statusCode, 200));
  const healthJson = JSON.parse(healthRes.text);
  it("Health status is ok", () => assert.strictEqual(healthJson.status, "ok"));
  it("Framework identifier is RovixJS", () =>
    assert.strictEqual(healthJson.framework, "RovixJS"));
  it("Uptime is a number", () =>
    assert.strictEqual(typeof healthJson.uptime, "number"));

  // 2. SSR HTML Document Generation & Structure
  console.log("\n[2] SSR HTML Document Generation & Structure");
  const homeRes = await rawRequest({ path: "/", method: "GET" });
  it("Home route returns 200 OK", () =>
    assert.strictEqual(homeRes.statusCode, 200));
  it("Starts with valid <!DOCTYPE html>", () =>
    assert(homeRes.text.startsWith("<!DOCTYPE html>")));
  it('Contains <html lang="en" class="light">', () =>
    assert(homeRes.text.includes('<html lang="en" class="light">')));
  it('Contains <div id="root">', () =>
    assert(homeRes.text.includes('<div id="root">')));
  it("SSR rendered title in HTML", () =>
    assert(homeRes.text.includes("The Native, High-Performance")));
  it("SSR rendered features in HTML", () =>
    assert(homeRes.text.includes("Dual Radix-Tree Router")));
  it("SSR rendered CLI command in HTML", () =>
    assert(homeRes.text.includes("npm create rovixjs@latest my-app")));
  it("SSR identifies the framework as a preview", () =>
    assert(homeRes.text.includes("RovixJS Preview")));
  it("SSR renders committed Phase 10 benchmark evidence", () =>
    assert(homeRes.text.includes("4,141.24 req/s")));
  it("SSR does not claim an unreleased v1.0.0", () =>
    assert(!homeRes.text.includes("RovixJS v1.0.0")));
  it("SSR does not publish the unverified 132,400 req/s comparison", () =>
    assert(!homeRes.text.includes("132,400 req/s")));

  const cspHeader = homeRes.headers["content-security-policy"];
  it("Content-Security-Policy header is present", () => assert(cspHeader));
  it("CSP includes 'strict-dynamic'", () =>
    assert(cspHeader.includes("'strict-dynamic'")));
  it("CSP strictly omits 'unsafe-inline'", () =>
    assert(!cspHeader.includes("'unsafe-inline'")));

  const nonceMatch = cspHeader.match(/'nonce-([^']+)'/);
  it("Nonce extracted from CSP header", () =>
    assert(nonceMatch && nonceMatch[1]));
  const cspNonce = nonceMatch[1];
  it("Hydration script contains exact CSP nonce", () => {
    assert(homeRes.text.includes(`<script nonce="${cspNonce}">`));
  });
  it("Contains JSON.parse hydration payload", () => {
    assert(
      homeRes.text.includes("window.__staticRouterHydrationData = JSON.parse("),
    );
  });

  // Test cryptographic isolation (consecutive requests receive distinct nonces)
  const homeRes2 = await rawRequest({ path: "/", method: "GET" });
  const cspHeader2 = homeRes2.headers["content-security-policy"];
  const nonceMatch2 = cspHeader2.match(/'nonce-([^']+)'/);
  it("Consecutive requests receive unique CSP nonces", () => {
    assert.notStrictEqual(cspNonce, nonceMatch2[1]);
  });

  // 3. All Documentation Pages Direct SSR Navigation
  console.log(`\n[3] All ${DOCS_DATA.length} Documentation Pages Direct SSR Navigation`);
  for (let i = 0; i < DOCS_DATA.length; i++) {
    const doc = DOCS_DATA[i];
    const docRes = await rawRequest({
      path: `/docs/${doc.slug}`,
      method: "GET",
    });
    it(`Doc page /docs/${doc.slug} returns 200 OK, canonical URL, unique IDs, and JSON-LD breadcrumbs`, () => {
      assert.strictEqual(docRes.statusCode, 200);
      const titleEscaped = doc.title.replace(/&/g, "&amp;");
      const sectionEscaped = doc.section.replace(/&/g, "&amp;");
      assert(
        docRes.text.includes(titleEscaped) || docRes.text.includes(doc.title),
      );
      assert(
        docRes.text.includes(sectionEscaped) ||
          docRes.text.includes(doc.section),
      );
      assert(
        docRes.text.includes('"@type":"BreadcrumbList"'),
        "Contains BreadcrumbList JSON-LD",
      );
      assert(
        docRes.text.includes(`/docs/${doc.slug}`),
        `Contains canonical/path reference for /docs/${doc.slug}`,
      );
      assert(docRes.text.includes("<h1"), `Rendered <h1> on /docs/${doc.slug}`);
      // Verify zero duplicate DOM element IDs in SSR output
      const ids = Array.from(docRes.text.matchAll(/\sid="([^"]+)"/g)).map((m) => m[1]);
      const seenIds = new Set();
      const dupIds = [];
      for (const id of ids) {
        if (seenIds.has(id)) dupIds.push(id);
        seenIds.add(id);
      }
      assert.strictEqual(
        dupIds.length,
        0,
        `Duplicate DOM IDs on /docs/${doc.slug}: ${dupIds.slice(0, 5).join(", ")}`,
      );
    });
  }

  // 3B. SEO Discovery Endpoints (/robots.txt & /sitemap.xml)
  console.log("\n[3B] SEO Discovery Endpoints (/robots.txt & /sitemap.xml)");
  const robotsRes = await rawRequest({ path: "/robots.txt", method: "GET" });
  it("GET /robots.txt returns 200 text/plain with Sitemap directive", () => {
    assert.strictEqual(robotsRes.statusCode, 200);
    assert(String(robotsRes.headers["content-type"] || "").includes("text/plain"));
    assert(robotsRes.text.includes("Sitemap:"));
  });

  const sitemapRes = await rawRequest({ path: "/sitemap.xml", method: "GET" });
  it(`GET /sitemap.xml returns 200 application/xml covering all ${DOCS_DATA.length} doc pages`, () => {
    assert.strictEqual(sitemapRes.statusCode, 200);
    assert(String(sitemapRes.headers["content-type"] || "").includes("application/xml"));
    assert(sitemapRes.text.includes("<urlset"));
    for (const doc of DOCS_DATA) {
      assert(sitemapRes.text.includes(`/docs/${doc.slug}`), `Missing /docs/${doc.slug} in sitemap.xml`);
    }
  });

  // 4. Nested Routes & Error Boundaries
  console.log("\n[4] Error Boundaries & 404 Handling");
  const notFoundRoute = await rawRequest({
    path: "/definitely-non-existent-page",
    method: "GET",
  });
  it("Unknown route returns 404", () =>
    assert.strictEqual(notFoundRoute.statusCode, 404));
  it("Unknown route renders 404 in HTML", () =>
    assert(notFoundRoute.text.includes("404")));

  const notFoundDoc = await rawRequest({
    path: "/docs/non-existent-doc-topic",
    method: "GET",
  });
  it("Unknown doc topic returns 404", () =>
    assert.strictEqual(notFoundDoc.statusCode, 404));
  it("Unknown doc topic renders 404 in ErrorBoundary", () =>
    assert(notFoundDoc.text.includes("404")));

  const gatedCrashDoc = await rawRequest({ path: "/docs/crash", method: "GET" });
  it("Gated /docs/crash returns 404 in default production mode", () =>
    assert.strictEqual(gatedCrashDoc.statusCode, 404));

  const gatedRedirectRes = await rawRequest({ path: "/redirect-test", method: "GET" });
  it("Gated /redirect-test returns 404 in default production mode", () =>
    assert.strictEqual(gatedRedirectRes.statusCode, 404));

  process.env.ROVIX_ENABLE_TEST_ROUTES = "1";
  try {
    const crashDoc = await rawRequest({ path: "/docs/crash", method: "GET" });
    it("Crash test route returns 500 when test routes enabled", () =>
      assert.strictEqual(crashDoc.statusCode, 500));
    it("Crash renders 500 in ErrorBoundary", () =>
      assert(crashDoc.text.includes("500")));

    // 5. Redirect Handling
    console.log("\n[5] Redirect Handling");
    const redirectRes = await rawRequest({
      path: "/redirect-test",
      method: "GET",
    });
    it("Redirect route returns 302 when test routes enabled", () =>
      assert.strictEqual(redirectRes.statusCode, 302));
    it("Location header is /redirect-target", () =>
      assert.strictEqual(redirectRes.headers.location, "/redirect-target"));
  } finally {
    delete process.env.ROVIX_ENABLE_TEST_ROUTES;
  }

  const docsIndexRes = await rawRequest({ path: "/docs", method: "GET" });
  it("Docs index redirect returns 302", () =>
    assert.strictEqual(docsIndexRes.statusCode, 302));
  it("Docs index redirects to /docs/overview", () =>
    assert.strictEqual(docsIndexRes.headers.location, "/docs/overview"));

  // 6. HEAD Method RFC 9110 Compliance
  console.log("\n[6] HEAD Method RFC 9110 Compliance");
  const headHome = await rawRequest({ path: "/", method: "HEAD" });
  it("HEAD / returns 200 OK", () =>
    assert.strictEqual(headHome.statusCode, 200));
  it("HEAD response body is strictly 0 bytes", () =>
    assert.strictEqual(headHome.body.length, 0));
  it("HEAD Content-Length matches GET Content-Length", () => {
    assert.strictEqual(
      headHome.headers["content-length"],
      homeRes.headers["content-length"],
    );
  });
  it("HEAD Content-Type is text/html; charset=utf-8", () => {
    assert.strictEqual(
      headHome.headers["content-type"],
      "text/html; charset=utf-8",
    );
  });

  // 7. POST Request & Body Streaming
  console.log("\n[7] POST Request & Body Streaming");
  const echoPayload = JSON.stringify({
    framework: "RovixJS",
    test: true,
    timestamp: Date.now(),
  });
  const echoRes = await rawRequest(
    {
      path: "/api/echo",
      method: "POST",
      headers: { "content-type": "application/json" },
    },
    echoPayload,
  );
  it("POST /api/echo returns 200 OK", () =>
    assert.strictEqual(echoRes.statusCode, 200));
  const echoJson = JSON.parse(echoRes.text);
  it("POST body received byte-for-byte", () =>
    assert.strictEqual(echoJson.received, echoPayload));

  // 8. Static Asset Delivery & Cache Headers
  console.log("\n[8] Static Asset Delivery & Cache Headers");
  const assets = resolveManifestAssets();
  it("Client entry JS resolved from manifest", () => assert(assets.js));
  it("Client compiled CSS resolved from manifest", () => assert(assets.css));

  const jsAssetRes = await rawRequest({ path: assets.js, method: "GET" });
  it("Static JS asset returns 200 OK", () =>
    assert.strictEqual(jsAssetRes.statusCode, 200));
  it("Static JS has application/javascript Content-Type", () => {
    assert(
      jsAssetRes.headers["content-type"].includes("application/javascript"),
    );
  });
  it("Static JS has immutable Cache-Control header", () => {
    assert.strictEqual(
      jsAssetRes.headers["cache-control"],
      "public, max-age=31536000, immutable",
    );
  });
  it("Static JS has nosniff header", () => {
    assert.strictEqual(jsAssetRes.headers["x-content-type-options"], "nosniff");
  });

  if (assets.css) {
    const cssAssetRes = await rawRequest({ path: assets.css, method: "GET" });
    it("Static CSS asset returns 200 OK", () =>
      assert.strictEqual(cssAssetRes.statusCode, 200));
    it("Static CSS has text/css Content-Type", () => {
      assert(cssAssetRes.headers["content-type"].includes("text/css"));
    });
    it("Static CSS has immutable Cache-Control header", () => {
      assert.strictEqual(
        cssAssetRes.headers["cache-control"],
        "public, max-age=31536000, immutable",
      );
    });
  }

  // 8B. Brand Assets Delivery (Favicon & SVG Logo)
  console.log("\n[8B] Official Brand Assets Delivery");
  const faviconRes = await rawRequest({ path: "/favicon.ico", method: "GET" });
  it("Favicon endpoint /favicon.ico returns 200 OK", () =>
    assert.strictEqual(faviconRes.statusCode, 200));
  it("Favicon has image/x-icon Content-Type", () => {
    assert(faviconRes.headers["content-type"].includes("image/x-icon"));
  });

  const logoRes = await rawRequest({
    path: "/assets/rovixjs-logo.svg",
    method: "GET",
  });
  it("Official logo /assets/rovixjs-logo.svg returns 200 OK", () =>
    assert.strictEqual(logoRes.statusCode, 200));
  it("Official logo has image/svg+xml Content-Type", () => {
    assert(logoRes.headers["content-type"].includes("image/svg+xml"));
  });

  // 9. Static Traversal Defenses
  console.log("\n[9] Static Traversal Security Defenses");
  const trav1 = await rawRequest({
    path: "/assets/../manifest.json",
    method: "GET",
  });
  it("Raw /assets/../ traversal blocked with 403", () =>
    assert.strictEqual(trav1.statusCode, 403));

  const trav2 = await rawRequest({
    path: "/assets/%2e%2e/manifest.json",
    method: "GET",
  });
  it("Encoded /assets/%2e%2e/ blocked with 403", () =>
    assert.strictEqual(trav2.statusCode, 403));

  const trav3 = await rawRequest({
    path: "/assets/nonexistent.js",
    method: "GET",
  });
  it("Non-existent asset returns 404", () =>
    assert.strictEqual(trav3.statusCode, 404));

  // 10. Connection Abort Handling
  console.log("\n[10] Connection Abort Signal Handling");
  await itAsync(
    "Client connection abort handled cleanly without server crash",
    async () => {
      const req = http.request({
        host: "127.0.0.1",
        port: TEST_PORT,
        path: "/",
        method: "GET",
      });
      req.on("error", () => {});
      req.write("data");
      req.destroy(); // Abort connection
      await new Promise((r) => setTimeout(r, 50));
      // Verify server remains healthy
      const checkRes = await rawRequest({ path: "/api/health", method: "GET" });
      assert.strictEqual(checkRes.statusCode, 200);
    },
  );

  // 10B. Concurrent Requests & Nonce Isolation Test
  console.log("\n[10B] Concurrent Parallel Requests & Nonce Isolation");
  await itAsync(
    "20 concurrent parallel requests maintain strict data and nonce isolation",
    async () => {
      const testTargets = [
        { path: "/", expected: "The Native, High-Performance" },
        { path: "/docs/getting-started", expected: "Getting Started" },
        { path: "/docs/security", expected: "Security Suite" },
        { path: "/docs/installation", expected: "Installation" },
      ];

      const tasks = Array.from({ length: 20 }, (_, idx) => {
        const target = testTargets[idx % testTargets.length];
        return rawRequest({ path: target.path, method: "GET" }).then((res) => ({
          res,
          target,
          idx,
        }));
      });

      const results = await Promise.all(tasks);
      const nonces = new Set();

      for (const { res, target } of results) {
        assert.strictEqual(res.statusCode, 200);
        assert(
          res.text.includes(target.expected),
          `Expected ${target.expected} in concurrent response`,
        );
        const csp = res.headers["content-security-policy"] || "";
        const match = csp.match(/'nonce-([^']+)'/);
        assert(match, "Nonce must be present");
        nonces.add(match[1]);
      }

      assert.strictEqual(
        nonces.size,
        20,
        `Expected 20 unique nonces across 20 parallel requests, got ${nonces.size}`,
      );
    },
  );

  // 11. Performance Benchmarks (50 Consecutive SSR Requests)
  console.log("\n[11] SSR Performance Benchmarks (50 Consecutive Requests)");

  // Warm-up 10 requests for JIT optimization
  for (let w = 0; w < 10; w++) {
    await rawRequest({ path: "/", method: "GET" });
  }

  const latencies = [];
  const startHeap = process.memoryUsage().heapUsed;

  for (let i = 0; i < 50; i++) {
    const t0 = performance.now();
    const res = await rawRequest({ path: "/", method: "GET" });
    const t1 = performance.now();
    assert.strictEqual(res.statusCode, 200);
    latencies.push(t1 - t0);
  }

  latencies.sort((a, b) => a - b);
  const minLat = latencies[0];
  const avgLat = latencies.reduce((a, b) => a + b, 0) / latencies.length;
  const p50Lat = latencies[Math.floor(latencies.length * 0.5)];
  const p95Lat = latencies[Math.floor(latencies.length * 0.95)];
  const maxLat = latencies[latencies.length - 1];
  const endHeap = process.memoryUsage().heapUsed;
  const heapDeltaMb = (endHeap - startHeap) / (1024 * 1024);

  console.log(`  Requests: 50`);
  console.log(`  Min Latency: ${minLat.toFixed(2)} ms`);
  console.log(`  Avg Latency: ${avgLat.toFixed(2)} ms`);
  console.log(`  p50 Latency: ${p50Lat.toFixed(2)} ms`);
  console.log(`  p95 Latency: ${p95Lat.toFixed(2)} ms`);
  console.log(`  Max Latency: ${maxLat.toFixed(2)} ms`);
  console.log(`  Heap Delta: ${heapDeltaMb.toFixed(2)} MB`);

  it("p50 latency is well within budget (< 150ms)", () => assert(p50Lat < 150));
  it("p95 latency is well within budget (< 300ms)", () => assert(p95Lat < 300));

  console.log("\n======================================================");
  console.log(`ALL INTEGRATION TESTS PASSED: ${passed}/${total}`);
  console.log("======================================================");
} finally {
  keepAliveAgent.destroy();
  await app.server.close();
  console.log("[PASS] Server closed cleanly.");
}
