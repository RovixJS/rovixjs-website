import assert from "node:assert";
import { isPathContained, serveStaticAsset } from "../dist/server/main.js";
import { resolve } from "node:path";

console.log("=== Running Unit Security & Path Traversal Tests ===\n");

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

// 1. Lexical Containment Tests
it("isPathContained accepts valid subpath", () => {
  const root = resolve(process.cwd(), "dist", "client", "assets");
  const valid = resolve(root, "entry.js");
  assert.strictEqual(isPathContained(root, valid), true);
});

it("isPathContained rejects parent directory escape", () => {
  const root = resolve(process.cwd(), "dist", "client", "assets");
  const escape = resolve(root, "..", "manifest.json");
  assert.strictEqual(isPathContained(root, escape), false);
});

it("isPathContained rejects root itself", () => {
  const root = resolve(process.cwd(), "dist", "client", "assets");
  assert.strictEqual(isPathContained(root, root), false);
});

// 2. serveStaticAsset Request Filter Tests
await itAsync("serveStaticAsset blocks null byte in URL", async () => {
  const req = { url: "/assets/entry\0.js" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 400);
});

await itAsync("serveStaticAsset blocks encoded null byte in URL", async () => {
  const req = { url: "/assets/entry%00.js" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 400);
});

await itAsync("serveStaticAsset blocks backslashes", async () => {
  const req = { url: "/assets/..\\secret" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 400);
});

await itAsync("serveStaticAsset blocks raw .. traversal", async () => {
  const req = { url: "/assets/../manifest.json" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 403);
});

await itAsync("serveStaticAsset blocks encoded %2e%2e traversal", async () => {
  const req = { url: "/assets/%2e%2e/manifest.json" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 403);
});

await itAsync("serveStaticAsset rejects non-assets route prefix", async () => {
  const req = { url: "/manifest.json" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 404);
});

await itAsync("serveStaticAsset rejects directory trailing slash", async () => {
  const req = { url: "/assets/" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 404);
});

await itAsync("serveStaticAsset returns 404 on missing file", async () => {
  const req = { url: "/assets/definitely-not-found-xyz.js" };
  const res = await serveStaticAsset(req);
  assert.strictEqual(res.statusCode, 404);
});

console.log(`\n[PASS] Security Unit Suite: ${passed}/${total} passed.\n`);
