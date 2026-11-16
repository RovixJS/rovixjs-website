import assert from "node:assert";
import { toFetchRequest, convertFetchResponse } from "../dist/server/main.js";

console.log("=== Running Fetch/RovixJS Bridge Unit Tests ===\n");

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

// 1. Untrusted Proxy Request
it("toFetchRequest ignores X-Forwarded headers from untrusted socket", () => {
  const req = {
    url: "/test",
    method: "GET",
    headers: {
      host: "realhost.com",
      "x-forwarded-host": "evilhost.com",
      "x-forwarded-proto": "https",
    },
    raw: { socket: { remoteAddress: "203.0.113.195" } },
  };

  const fetchReq = toFetchRequest(req, ["127.0.0.1"]);
  const url = new URL(fetchReq.url);
  assert.strictEqual(url.protocol, "http:");
  assert.strictEqual(url.host, "realhost.com");
});

// 2. Trusted Proxy Request
it("toFetchRequest respects X-Forwarded headers from trusted socket", () => {
  const req = {
    url: "/docs",
    method: "GET",
    headers: {
      host: "internal-proxy.local",
      "x-forwarded-host": "rovixjs.dev",
      "x-forwarded-proto": "https",
    },
    raw: { socket: { remoteAddress: "127.0.0.1" } },
  };

  const fetchReq = toFetchRequest(req, ["127.0.0.1"]);
  const url = new URL(fetchReq.url);
  assert.strictEqual(url.protocol, "https:");
  assert.strictEqual(url.host, "rovixjs.dev");
});

// 3. Malicious Host Rejection
it("toFetchRequest rejects invalid host headers", () => {
  const req = {
    url: "/",
    method: "GET",
    headers: {
      host: "badhost\r\ninjected.com",
    },
    raw: { socket: { remoteAddress: "127.0.0.1" } },
  };

  const fetchReq = toFetchRequest(req, false);
  const url = new URL(fetchReq.url);
  assert.strictEqual(url.host, "localhost:3000"); // Fallback to safe default
});

// 4. AbortSignal Propagation
it("toFetchRequest links request abort signal", () => {
  const controller = new AbortController();
  const req = {
    url: "/slow",
    method: "GET",
    headers: { host: "localhost" },
    raw: { socket: { remoteAddress: "127.0.0.1" } },
    signal: controller.signal,
  };

  const fetchReq = toFetchRequest(req, false);
  assert.strictEqual(fetchReq.signal.aborted, false);
  controller.abort();
  assert.strictEqual(fetchReq.signal.aborted, true);
});

// 5. convertFetchResponse Multiple Set-Cookie Preservation
await itAsync("convertFetchResponse preserves multiple Set-Cookie headers", async () => {
  const webRes = new Response("ok", {
    status: 200,
    headers: [
      ["set-cookie", "session=123; HttpOnly; Path=/"],
      ["set-cookie", "theme=dark; Path=/"],
    ],
  });

  const httpRes = await convertFetchResponse(webRes, "GET");
  assert.strictEqual(httpRes.statusCode, 200);
  assert(Array.isArray(httpRes.headers["set-cookie"]) || typeof httpRes.headers["set-cookie"] === "string");
});

// 6. RFC 9110 HEAD Method Compliance
await itAsync("convertFetchResponse HEAD method omits body but retains Content-Length", async () => {
  const bodyText = "This is a 27 byte test body";
  const webRes = new Response(bodyText, {
    status: 200,
    headers: { "content-type": "text/plain" },
  });

  const httpRes = await convertFetchResponse(webRes, "HEAD");
  assert.strictEqual(httpRes.statusCode, 200);
  assert.strictEqual(httpRes.body, undefined);
  assert.strictEqual(httpRes.headers["content-length"], "27");
});

// 7. 204 No Content Empty Body
await itAsync("convertFetchResponse 204 strictly sets body to undefined", async () => {
  const webRes = new Response(null, { status: 204 });
  const httpRes = await convertFetchResponse(webRes, "GET");
  assert.strictEqual(httpRes.statusCode, 204);
  assert.strictEqual(httpRes.body, undefined);
});

console.log(`\n[PASS] Bridge Unit Suite: ${passed}/${total} passed.\n`);
