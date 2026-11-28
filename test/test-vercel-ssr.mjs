import assert from "node:assert";
import http from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

process.env.VERCEL = "1";

const { default: vercelHandler } = await import("../api/ssr.mjs");
const { DOCS_DATA, resolveManifestAssets, resolveVercelRequestUrl } = await import(
  "../dist/server/main.js"
);

console.log("=== Running Vercel Serverless SSR & Config Verification Suite ===\n");

let passed = 0;
let total = 0;

function it(name, fn) {
  total++;
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passed++;
  } catch (err) {
    console.error(`  ✗ ${name}:`, err);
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
    console.error(`  ✗ ${name}:`, err);
    throw err;
  }
}

// 1. Validate vercel.json and build artifacts
console.log("[1] Vercel Configuration & Build Artifact Verification");
const rootDir = process.cwd();
const vercelConfig = JSON.parse(readFileSync(resolve(rootDir, "vercel.json"), "utf8"));

it("vercel.json disables SPA framework preset override", () => {
  assert.strictEqual(vercelConfig.framework, null);
  assert.strictEqual(vercelConfig.buildCommand, "npm run build");
  assert.strictEqual(vercelConfig.outputDirectory, "dist/client");
});

it("vercel.json configures api/ssr.mjs with dist/server/** includeFiles", () => {
  assert.strictEqual(vercelConfig.functions?.["api/ssr.mjs"]?.includeFiles, "dist/server/**");
});

it("vercel.json rewrites root and dynamic routes to /api/ssr without index.html catch-all", () => {
  assert(Array.isArray(vercelConfig.rewrites) && vercelConfig.rewrites.length >= 2);
  for (const rule of vercelConfig.rewrites) {
    assert(!rule.destination.includes("index.html"), "Must not rewrite to index.html");
    assert(rule.destination.startsWith("/api/ssr"), "Rewrite destination must target /api/ssr");
  }
});

it("Build outputs dist/server/main.js, dist/server/manifest.json, and dist/client/.vite/manifest.json without index.html", () => {
  assert(existsSync(resolve(rootDir, "dist/server/main.js")));
  assert(existsSync(resolve(rootDir, "dist/server/manifest.json")));
  assert(existsSync(resolve(rootDir, "dist/client/.vite/manifest.json")));
  assert(!existsSync(resolve(rootDir, "dist/client/index.html")));
  assert(existsSync(resolve(rootDir, "dist/client/favicon.ico")));
  assert(existsSync(resolve(rootDir, "dist/client/assets/rovixjs-logo.svg")));
});

it("Manifest entry JS and CSS files exist in dist/client", () => {
  const assets = resolveManifestAssets();
  assert(assets.js.startsWith("/assets/"));
  assert(assets.css && assets.css.startsWith("/assets/"));
  assert(existsSync(resolve(rootDir, "dist/client", assets.js.slice(1))));
  assert(existsSync(resolve(rootDir, "dist/client", assets.css.slice(1))));
});

// 2. Unit test resolveVercelRequestUrl
console.log("\n[2] Vercel Rewrite URL Normalization Tests");
it("Normalizes /api/ssr?__pathname=/ to /", () => {
  assert.strictEqual(resolveVercelRequestUrl("/api/ssr?__pathname=/"), "/");
});

it("Normalizes /api/ssr?__pathname=/docs/getting-started preserving extra query params", () => {
  assert.strictEqual(
    resolveVercelRequestUrl("/api/ssr?__pathname=/docs/getting-started&tab=examples"),
    "/docs/getting-started?tab=examples"
  );
});

it("Strips __pathname when Vercel preserved original pathname", () => {
  assert.strictEqual(
    resolveVercelRequestUrl("/docs/getting-started?__pathname=/docs/getting-started&q=router"),
    "/docs/getting-started?q=router"
  );
});

it("Handles direct requests without __pathname unchanged", () => {
  assert.strictEqual(resolveVercelRequestUrl("/docs/security"), "/docs/security");
  assert.strictEqual(resolveVercelRequestUrl("/"), "/");
});

// 3. Simulated Vercel Node.js Serverless Function HTTP tests
console.log("\n[3] Simulated Vercel Serverless HTTP Runtime Tests");
const server = http.createServer((req, res) => {
  void vercelHandler(req, res);
});

await new Promise((resolveListen) => server.listen(0, "127.0.0.1", resolveListen));
const address = server.address();
const port = typeof address === "object" && address ? address.port : 0;

function request(path, method = "GET", body = undefined, headers = {}) {
  return new Promise((resolveReq, rejectReq) => {
    const req = http.request(
      {
        host: "127.0.0.1",
        port,
        path,
        method,
        headers,
      },
      (res) => {
        const chunks = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const buf = Buffer.concat(chunks);
          resolveReq({
            statusCode: res.statusCode,
            headers: res.headers,
            body: buf,
            text: buf.toString("utf8"),
          });
        });
      }
    );
    req.on("error", rejectReq);
    if (body !== undefined) {
      req.write(body);
    }
    req.end();
  });
}

try {
  await itAsync("Rewritten homepage /api/ssr?__pathname=/ renders 200 SSR HTML with SEO & assets", async () => {
    const res = await request("/api/ssr?__pathname=/");
    assert.strictEqual(res.statusCode, 200);
    assert(res.text.startsWith("<!DOCTYPE html>"));
    assert(res.text.includes('<div id="root">'));
    assert(res.text.includes("The Native, High-Performance"));
    assert(res.text.includes('<link rel="canonical" href="https://rovixjs.dev"'));
    assert(res.text.includes("window.__staticRouterHydrationData = JSON.parse("));
    assert(res.headers["content-security-policy"]);
  });

  await itAsync("Direct homepage / renders 200 SSR HTML", async () => {
    const res = await request("/");
    assert.strictEqual(res.statusCode, 200);
    assert(res.text.includes("The Native, High-Performance"));
  });

  await itAsync("Rewritten /docs/getting-started renders 200 SSR HTML with metadata", async () => {
    const res = await request("/api/ssr?__pathname=/docs/getting-started");
    assert.strictEqual(res.statusCode, 200);
    assert(res.text.includes("Getting Started"));
    assert(res.text.includes('<link rel="canonical" href="https://rovixjs.dev/docs/getting-started"'));
    assert(res.text.includes('"@type":"BreadcrumbList"'));
  });

  await itAsync(`All ${DOCS_DATA.length} documentation routes render 200 via /api/ssr rewrite`, async () => {
    for (const doc of DOCS_DATA) {
      const res = await request(`/api/ssr?__pathname=/docs/${encodeURIComponent(doc.slug)}`);
      assert.strictEqual(res.statusCode, 200, `Expected 200 for /docs/${doc.slug}`);
      assert(
        res.text.includes(`/docs/${doc.slug}`),
        `Expected canonical/path for /docs/${doc.slug}`
      );
      assert(res.text.includes("<h1"), `Expected <h1> for /docs/${doc.slug}`);
    }
  });

  await itAsync("/docs index redirects 302 to /docs/overview", async () => {
    const res = await request("/api/ssr?__pathname=/docs");
    assert.strictEqual(res.statusCode, 302);
    assert.strictEqual(res.headers.location, "/docs/overview");
  });

  await itAsync("/robots.txt and /sitemap.xml remain intact", async () => {
    const robots = await request("/api/ssr?__pathname=/robots.txt");
    assert.strictEqual(robots.statusCode, 200);
    assert(String(robots.headers["content-type"]).includes("text/plain"));
    assert(robots.text.includes("Sitemap: https://rovixjs.dev/sitemap.xml"));

    const sitemap = await request("/api/ssr?__pathname=/sitemap.xml");
    assert.strictEqual(sitemap.statusCode, 200);
    assert(String(sitemap.headers["content-type"]).includes("application/xml"));
    assert(sitemap.text.includes("https://rovixjs.dev/docs/getting-started"));
  });

  await itAsync("/api/health and /api/echo work through Vercel handler", async () => {
    const health = await request("/api/ssr?__pathname=/api/health");
    assert.strictEqual(health.statusCode, 200);
    const healthJson = JSON.parse(health.text);
    assert.strictEqual(healthJson.status, "ok");

    const payload = JSON.stringify({ ok: true, target: "vercel" });
    const echo = await request(
      "/api/ssr?__pathname=/api/echo",
      "POST",
      payload,
      { "content-type": "application/json" }
    );
    assert.strictEqual(echo.statusCode, 200);
    assert.strictEqual(JSON.parse(echo.text).received, payload);
  });

  await itAsync("HEAD / returns 200 with 0 body bytes and valid content-length", async () => {
    const head = await request("/api/ssr?__pathname=/", "HEAD");
    assert.strictEqual(head.statusCode, 200);
    assert.strictEqual(head.body.length, 0);
    assert(Number(head.headers["content-length"]) > 0);
  });

  await itAsync("Unknown routes and unknown doc slugs return 404 SSR HTML", async () => {
    const unknown = await request("/api/ssr?__pathname=/definitely-not-a-page");
    assert.strictEqual(unknown.statusCode, 404);
    assert(unknown.text.includes("404"));

    const unknownDoc = await request("/api/ssr?__pathname=/docs/nonexistent-slug");
    assert.strictEqual(unknownDoc.statusCode, 404);
    assert(unknownDoc.text.includes("404"));
  });

  console.log(`\n=== ALL VERCEL SSR VERIFICATION TESTS PASSED: ${passed}/${total} ===`);
} finally {
  delete process.env.VERCEL;
  await new Promise((resolveClose) => server.close(resolveClose));
}
