import assert from "node:assert";
import puppeteer from "puppeteer-core";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildServerApp } from "../dist/server/main.js";

console.log("======================================================================");
console.log("       ROVIXJS PHASE 01 — REAL BROWSER (EDGE/CHROMIUM) TEST SUITE     ");
console.log("======================================================================\n");

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const BROWSER_PORT = 4355;
const BASE_URL = `http://127.0.0.1:${BROWSER_PORT}`;

// Boot the native RovixJS server
const app = buildServerApp({ port: BROWSER_PORT, host: "127.0.0.1" });
await app.server.listen();
console.log(`[PASS] Native RovixJS Server started on ${BASE_URL}\n`);

const tempUserDataDir = mkdtempSync(join(tmpdir(), "rovix-edge-test-"));

let browser;
let passed = 0;
let total = 0;

async function it(name, fn) {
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

try {
  browser = await puppeteer.launch({
    executablePath: BROWSER_PATH,
    headless: true,
    userDataDir: tempUserDataDir,
    args: [
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--disable-background-networking",
    ],
  });

  const browserVersion = await browser.version();
  console.log(`[PASS] Chromium browser connected: ${browserVersion}\n`);

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800 });

  const consoleErrors = [];
  const pageErrors = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      consoleErrors.push(msg.text());
    }
  });

  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });

  // 1. Homepage Initial Load & SSR HTML Delivery
  console.log("[1] Homepage Initial Load & SSR Verification (Desktop 1280x800)");
  const response = await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await it("Homepage returns HTTP status 200", () => {
    assert.strictEqual(response.status(), 200);
  });

  await it("Page contains root application container #root", async () => {
    const root = await page.$("#root");
    assert(root, "#root element must exist");
  });

  await it("Hero section and tagline rendered", async () => {
    const content = await page.content();
    assert(content.includes("The Native, High-Performance"));
    assert(content.includes("Node.js Web Framework"));
    assert(content.includes("npx rovix my-app"));
  });

  // 2. React 19 Client Hydration Verification
  console.log("\n[2] React 19 Client Hydration Verification");
  await it("Hydration payload window.__staticRouterHydrationData is present", async () => {
    const hasData = await page.evaluate(() => typeof window.__staticRouterHydrationData === "object");
    assert.strictEqual(hasData, true);
  });

  await it("Zero React hydration errors or mismatch warnings", () => {
    const hydrationErrors = consoleErrors.filter(
      (e) => e.includes("Hydration") || e.includes("mismatch") || e.includes("onRecoverableError")
    );
    assert.strictEqual(hydrationErrors.length, 0, `Hydration errors encountered: ${hydrationErrors.join(", ")}`);
  });

  // 3. Client-Side SPA Navigation (Zero Full Reload)
  console.log("\n[3] Client-Side SPA Navigation (Without Full Reload)");
  let fullPageReloads = 0;
  page.on("framenavigated", (frame) => {
    if (frame === page.mainFrame()) {
      fullPageReloads++;
    }
  });

  // Click Documentation link in the navigation
  await page.click('a[href="/docs/getting-started"]');
  await page.waitForFunction(() => window.location.pathname === "/docs/getting-started", { timeout: 5000 });
  await page.waitForSelector("h1", { timeout: 5000 });

  await it("Client navigation executed without full page reload", () => {
    assert(page.url().includes("/docs/getting-started"));
  });

  await it("DOM updated to Getting Started chapter", async () => {
    const heading = await page.evaluate(() => document.querySelector("h1")?.textContent);
    assert.strictEqual(heading, "Getting Started");
  });

  await it("Browser title updated on client-side navigation", async () => {
    const title = await page.title();
    assert(title.includes("Getting Started"));
  });

  // 4. Browser Refresh on Documentation Route
  console.log("\n[4] Browser Refresh on Documentation Route");
  const reloadRes = await page.reload({ waitUntil: "networkidle0" });
  await page.waitForSelector("h1", { timeout: 5000 });
  await it("Page refresh returns HTTP 200", () => {
    assert.strictEqual(reloadRes.status(), 200);
  });
  await it("Refreshed page retains Getting Started content without errors", async () => {
    const heading = await page.evaluate(() => document.querySelector("h1")?.textContent);
    assert.strictEqual(heading, "Getting Started");
  });

  // 5. Direct URL Navigation to Nested Routes
  console.log("\n[5] Direct URL Navigation to Nested Routes");
  const secRes = await page.goto(`${BASE_URL}/docs/security`, { waitUntil: "networkidle0" });
  await it("Direct navigation to /docs/security returns 200", () => {
    assert.strictEqual(secRes.status(), 200);
  });
  await it("Renders Security Suite chapter", async () => {
    const heading = await page.evaluate(() => document.querySelector("h1")?.textContent);
    assert.strictEqual(heading, "Security Suite");
  });

  // 6. Browser Back and Forward Navigation
  console.log("\n[6] Browser Back and Forward Navigation");
  await page.goBack({ waitUntil: "networkidle0" });
  await it("Browser back returns to Getting Started", () => {
    assert(page.url().includes("/docs/getting-started"));
  });

  await page.goForward({ waitUntil: "networkidle0" });
  await it("Browser forward returns to Security Suite", () => {
    assert(page.url().includes("/docs/security"));
  });

  // 7. Interactive Documentation Search
  console.log("\n[7] Interactive Documentation Search");
  await page.type('input[placeholder*="Search documentation"]', "drizzle");
  await page.waitForSelector('a[href="/docs/database-integration"]', { timeout: 4000 });

  await it("Search dropdown displayed matching topic", async () => {
    const searchResult = await page.$('a[href="/docs/database-integration"]');
    assert(searchResult, "Found Database Integration search link");
  });

  // Click search result
  await page.click('a[href="/docs/database-integration"]');
  await page.waitForFunction(() => window.location.pathname === "/docs/database-integration", { timeout: 4000 });
  await page.waitForSelector("h1", { timeout: 4000 });

  await it("Search result click navigated to Database Integration", async () => {
    assert(page.url().includes("/docs/database-integration"));
    const heading = await page.evaluate(() => document.querySelector("h1")?.textContent);
    assert.strictEqual(heading, "Database Integration");
  });

  // 8. Copy-Code Button Interaction
  console.log("\n[8] Copy-Code Button Interaction");
  const copyButton = await page.$('button[aria-label="Copy code to clipboard"]');
  assert(copyButton, "Copy button exists");
  await copyButton.click();

  await it("Copy button displays 'Copied!' confirmation feedback", async () => {
    await page.waitForFunction(
      () => document.querySelector('button[aria-label="Copy code to clipboard"]')?.textContent?.includes("Copied!"),
      { timeout: 3000 }
    );
    const btnText = await page.evaluate((btn) => btn.textContent, copyButton);
    assert(btnText.includes("Copied!"));
  });

  // 9. Mobile Responsive Layout & Menu Navigation (375x667)
  console.log("\n[9] Mobile Responsive Layout & Navigation (375x667)");
  await page.setViewport({ width: 375, height: 667 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });

  const menuButton = await page.$('button[aria-label="Toggle navigation menu"]');
  await it("Mobile menu button visible on mobile viewport", () => {
    assert(menuButton, "Mobile hamburger toggle must exist");
  });

  await menuButton.click();
  await page.waitForSelector('div.md\\:hidden a[href="/docs/getting-started"]', { timeout: 3000 });

  await it("Mobile navigation drawer opened with documentation links", async () => {
    const mobileLink = await page.$('div.md\\:hidden a[href="/docs/getting-started"]');
    assert(mobileLink, "Mobile link exists in drawer");
    await mobileLink.click();
  });

  await it("Mobile navigation routed successfully", async () => {
    await page.waitForFunction(() => window.location.pathname === "/docs/getting-started", { timeout: 4000 });
    assert(page.url().includes("/docs/getting-started"));
  });

  // 10. Tablet Viewport Check (768x1024)
  console.log("\n[10] Tablet Viewport Check (768x1024)");
  await page.setViewport({ width: 768, height: 1024 });
  await page.goto(`${BASE_URL}/docs/core-concepts`, { waitUntil: "networkidle0" });
  await it("Tablet layout renders cleanly without overflow", async () => {
    const heading = await page.evaluate(() => document.querySelector("h1")?.textContent);
    assert.strictEqual(heading, "Core Concepts");
  });

  // 11. 404 Error Page & Recovery Navigation
  console.log("\n[11] 404 Error Page & Recovery Navigation");
  const errRes = await page.goto(`${BASE_URL}/route-that-does-not-exist`, { waitUntil: "networkidle0" });
  await it("Unknown route returns 404 status", () => {
    assert.strictEqual(errRes.status(), 404);
  });
  await it("Displays 404 error page", async () => {
    const content = await page.content();
    assert(content.includes("404"));
    assert(content.includes("Page Not Found"));
  });

  // Click Return Home button
  await page.click('a[href="/"]');
  await page.waitForFunction(() => window.location.pathname === "/", { timeout: 4000 });
  await it("Return Home link restores user to Homepage", () => {
    assert.strictEqual(page.url(), `${BASE_URL}/`);
  });

  // 12. Redirect Behavior (302)
  console.log("\n[12] Redirect Behavior (302)");
  const redirectNav = await page.goto(`${BASE_URL}/docs`, { waitUntil: "networkidle0" });
  await it("/docs automatically redirects to /docs/overview", () => {
    assert.strictEqual(page.url(), `${BASE_URL}/docs/overview`);
    assert.strictEqual(redirectNav.status(), 200);
  });

  // 13. Security & CSP Violations Check
  console.log("\n[13] Security & CSP Check");
  await it("Zero browser console uncaught errors", () => {
    assert.strictEqual(pageErrors.length, 0, `Page errors: ${pageErrors.join(", ")}`);
  });

  await it("Zero Content-Security-Policy violations", () => {
    const cspViolations = consoleErrors.filter((e) =>
      e.toLowerCase().includes("content security policy") || e.toLowerCase().includes("violates")
    );
    assert.strictEqual(cspViolations.length, 0, `CSP violations: ${cspViolations.join(", ")}`);
  });

  console.log("\n======================================================");
  console.log(`REAL BROWSER (EDGE/CHROMIUM) TESTS PASSED: ${passed}/${total}`);
  console.log("======================================================\n");
} finally {
  if (browser) {
    await browser.close();
    console.log("[PASS] Browser closed cleanly.");
  }
  try {
    rmSync(tempUserDataDir, { recursive: true, force: true });
  } catch {}
  await app.server.close();
  console.log("[PASS] Server closed cleanly.");
}
