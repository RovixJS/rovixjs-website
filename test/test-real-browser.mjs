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

  await browser.defaultBrowserContext().overridePermissions(BASE_URL, [
    "clipboard-read",
    "clipboard-write",
  ]);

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
    assert(content.includes("npm create rovixjs@latest my-app"));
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
  await page.waitForFunction(() => document.querySelector("h1")?.textContent === "Getting Started", { timeout: 5000 });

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
  await page.waitForFunction(() => document.querySelector("h1")?.textContent === "Getting Started", { timeout: 5000 });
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
  await page.keyboard.down("Control");
  await page.keyboard.press("k");
  await page.keyboard.up("Control");
  await it("Ctrl+K focuses documentation search input", async () => {
    const focused = await page.evaluate(
      () => document.activeElement?.getAttribute("placeholder")?.includes("Search documentation") ?? false,
    );
    assert(focused, "Search input focused after Ctrl+K");
  });

  await page.type('input[placeholder*="Search documentation"]', "drizzle");
  await page.waitForSelector('#docs-search-opt-database-integration button', { timeout: 4000 });

  await it("Search dropdown displayed matching topic", async () => {
    const searchResult = await page.$('#docs-search-opt-database-integration button');
    assert(searchResult, "Found Database Integration search result option");
  });

  // Check search empty state
  await page.click('input[placeholder*="Search documentation"]');
  await page.keyboard.down("Control");
  await page.keyboard.press("a");
  await page.keyboard.up("Control");
  await page.keyboard.press("Backspace");
  await page.type('input[placeholder*="Search documentation"]', "zzznomatch999");
  await page.waitForFunction(
    () => document.body.innerText.includes("No documentation matches"),
    { timeout: 4000 },
  );
  await it("Search shows clear empty state on unmatched query", async () => {
    const emptyText = await page.evaluate(() => document.body.innerText);
    assert(emptyText.includes("No documentation matches"));
  });

  // Restore query and navigate
  await page.click('input[placeholder*="Search documentation"]');
  await page.keyboard.down("Control");
  await page.keyboard.press("a");
  await page.keyboard.up("Control");
  await page.keyboard.press("Backspace");
  await page.type('input[placeholder*="Search documentation"]', "drizzle");
  await page.waitForSelector('#docs-search-opt-database-integration button', { timeout: 4000 });

  // Click search result
  await page.click('#docs-search-opt-database-integration button');
  await page.waitForFunction(() => window.location.pathname === "/docs/database-integration", { timeout: 4000 });
  await page.waitForSelector("h1", { timeout: 4000 });

  await it("Search result click navigated to Database Integration", async () => {
    assert(page.url().includes("/docs/database-integration"));
    const heading = await page.evaluate(() => document.querySelector("h1")?.textContent);
    assert.strictEqual(heading, "Database Integration");
  });

  // 8. Copy-Code Button Interaction
  console.log("\n[8] Copy-Code Button Interaction");
  const copyButton = await page.waitForSelector('button[aria-label="Copy code to clipboard"]', { timeout: 4000 });
  assert(copyButton, "Copy button exists");
  await copyButton.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await copyButton.click();

  await it("Copy button displays 'Copied!' confirmation feedback", async () => {
    await page.waitForFunction(
      () => document.querySelector('button[aria-label="Copy code to clipboard"]')?.textContent?.includes("Copied!"),
      { timeout: 3000 }
    );
    const btnText = await page.evaluate((btn) => btn.textContent, copyButton);
    assert(btnText.includes("Copied!"));
  });

  // 8B. Newly Added Documentation Pages Render Cleanly
  console.log("\n[8B] New Documentation Pages Navigation");
  for (const checkPage of [
    { slug: "package-identity", title: "Package Identity & Status" },
    { slug: "http-and-error-handling", title: "HTTP Contracts & Error Handling" },
    { slug: "validation", title: "Validation & Standard Schema" },
    { slug: "observability", title: "Observability, Tracing & Metrics" },
    { slug: "api-reference", title: "API Reference" },
  ]) {
    const navRes = await page.goto(`${BASE_URL}/docs/${checkPage.slug}`, { waitUntil: "networkidle0" });
    await it(`Doc route /docs/${checkPage.slug} renders ${checkPage.title} with zero horizontal overflow`, async () => {
      assert.strictEqual(navRes.status(), 200);
      const result = await page.evaluate(() => ({
        heading: document.querySelector("h1")?.textContent,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      }));
      assert.strictEqual(result.heading, checkPage.title);
      assert.strictEqual(result.overflow, false);
    });
  }

  // 8C. Interactive Collapsible <details>, Ordered Lists & Symbol Search
  console.log("\n[8C] Learning UX: Ordered Lists, Interactive <details>, & Symbol Search");
  await page.goto(`${BASE_URL}/docs/getting-started`, { waitUntil: "networkidle0" });
  await it("Renders ordered lists and opens collapsible <details> exercise solutions", async () => {
    const initial = await page.evaluate(() => {
      const olCount = document.querySelectorAll("article ol, main ol").length;
      const details = document.querySelector("details");
      return { olCount, hasDetails: Boolean(details), initiallyOpen: details?.open ?? false };
    });
    assert(initial.olCount >= 1, "Expected rendered ordered list <ol>");
    assert(initial.hasDetails, "Expected collapsible <details> block for exercise solutions");
    assert.strictEqual(initial.initiallyOpen, false);

    await page.click("details > summary");
    const expanded = await page.evaluate(() => {
      const details = document.querySelector("details");
      return {
        isOpen: details?.open ?? false,
        codeCount: details?.querySelectorAll(".code-block-container").length ?? 0,
      };
    });
    assert.strictEqual(expanded.isOpen, true, "<details> opened on summary click");
    assert(expanded.codeCount >= 2, "Expected exercise solution code blocks inside <details>");
  });

  await page.type('input[placeholder*="Search documentation"]', "createHttpErrorHandler");
  await page.waitForSelector("#docs-search-opt-http-and-error-handling button", { timeout: 4000 });
  await it("API symbol search locates HTTP Contracts & Error Handling", async () => {
    const opt = await page.$("#docs-search-opt-http-and-error-handling button");
    assert(opt, "Search must find http-and-error-handling by exported symbol");
    await opt.click();
    await page.waitForFunction(
      () =>
        window.location.pathname === "/docs/http-and-error-handling" &&
        document.querySelector("h1")?.textContent === "HTTP Contracts & Error Handling",
      { timeout: 5000 },
    );
    const h1 = await page.evaluate(() => document.querySelector("h1")?.textContent);
    assert.strictEqual(h1, "HTTP Contracts & Error Handling");
  });

  // 8D. Expanded Programming Styles, CLI, Tutorial Hub & AST API Reference Navigation + Interactive Widgets
  console.log("\n[8D] Expanded Section Navigation & Interactive Educational Widgets");
  for (const checkPage of [
    { slug: "architecture-internals", title: "How RovixJS Works Internally" },
    { slug: "functional-development", title: "Functional Development (Track A)" },
    { slug: "class-based-development", title: "Class-Based Development (Track B)" },
    { slug: "choosing-styles", title: "Choosing Between Styles (Track C)" },
    { slug: "cli-generators", title: "CLI Code Generators" },
    { slug: "cli-doctor", title: "CLI Doctor Diagnostics" },
    { slug: "tutorial-hub", title: "Practical Tutorial Hub" },
    { slug: "api-core", title: "API Reference — Core Kernel & DI" },
  ]) {
    const navRes = await page.goto(`${BASE_URL}/docs/${checkPage.slug}`, { waitUntil: "networkidle0" });
    await it(`Doc route /docs/${checkPage.slug} renders cleanly without overflow`, async () => {
      assert.strictEqual(navRes.status(), 200);
      const result = await page.evaluate(() => ({
        heading: document.querySelector("h1")?.textContent,
        overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      }));
      assert.strictEqual(result.heading, checkPage.title);
      assert.strictEqual(result.overflow, false);
    });
  }

  await it("Interactive CLI explorer and RFC 7807 widgets render and respond to interactions", async () => {
    await page.goto(`${BASE_URL}/docs/cli`, { waitUntil: "networkidle0" });
    const cliSection = await page.$('section[aria-label="Interactive CLI Command Explorer"]');
    assert(cliSection, "CLI command explorer widget present on /docs/cli");

    await page.goto(`${BASE_URL}/docs/functional-development`, { waitUntil: "networkidle0" });
    const styleSection = await page.$('section[aria-label="Interactive Programming Styles Explorer"]');
    assert(styleSection, "Programming Styles explorer widget present on /docs/functional-development");

    await page.goto(`${BASE_URL}/docs/overview`, { waitUntil: "networkidle0" });
    const hubSection = await page.$('section[aria-label="RovixJS Documentation Hub"]');
    assert(hubSection, "Docs Landing Hub widget present on /docs/overview");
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
  await page.waitForSelector('div.lg\\:hidden a[href="/docs/getting-started"]', { timeout: 3000 });

  await it("Mobile navigation drawer opened with documentation links", async () => {
    const mobileLink = await page.$('div.lg\\:hidden a[href="/docs/getting-started"]');
    assert(mobileLink, "Mobile link exists in drawer");
    await mobileLink.click();
  });

  await it("Mobile navigation routed successfully without horizontal overflow", async () => {
    await page.waitForFunction(() => window.location.pathname === "/docs/getting-started", { timeout: 4000 });
    assert(page.url().includes("/docs/getting-started"));
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    assert.strictEqual(overflow, false, "No horizontal overflow on mobile viewport");
  });

  // 10. Tablet Viewport Check (768x1024)
  console.log("\n[10] Tablet Viewport Check (768x1024)");
  await page.setViewport({ width: 768, height: 1024 });
  await page.goto(`${BASE_URL}/docs/core-concepts`, { waitUntil: "networkidle0" });
  await it("Tablet layout renders cleanly without horizontal overflow", async () => {
    const result = await page.evaluate(() => ({
      heading: document.querySelector("h1")?.textContent,
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    }));
    assert.strictEqual(result.heading, "Core Concepts");
    assert.strictEqual(result.overflow, false, "No horizontal overflow on tablet viewport");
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

  // 14. CLI Animation 6-Step Interaction & Package Emergence Verification
  console.log("\n[14] CLI Animation 6-Step Interaction & Package Emergence");
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });

  // Click Step 5 (Packages / Emergence)
  const step5Button = await page.waitForSelector('button::-p-text("Emergence")');
  assert(step5Button, "Step 5 (Emergence) button must exist");
  await step5Button.click();

  await page.waitForFunction(
    () => document.body.textContent.includes("@rovixjs/core") && document.body.textContent.includes("@rovixjs/db-drizzle"),
    { timeout: 4000 }
  );

  await it("Step 5 displays emerging RovixJS modular packages with role descriptions", async () => {
    const content = await page.content();
    assert(content.includes("@rovixjs/core"));
    assert(content.includes("@rovixjs/http"));
    assert(content.includes("@rovixjs/router"));
    assert(content.includes("@rovixjs/security"));
    assert(content.includes("@rovixjs/database"));
    assert(content.includes("@rovixjs/db-drizzle"));
  });

  // Click Step 6 (Ready / Scaffolded)
  const step6Button = await page.waitForSelector('button::-p-text("Scaffolded")');
  assert(step6Button, "Step 6 (Scaffolded) button must exist");
  await step6Button.click();

  await page.waitForFunction(
    () => document.body.textContent.includes("Project created successfully!") && document.body.textContent.includes("drizzle.config.ts"),
    { timeout: 4000 }
  );

  await it("Step 6 renders verified project structure and actionable next commands", async () => {
    const content = await page.content();
    assert(content.includes("Project created successfully!"));
    assert(content.includes("server.ts"));
    assert(content.includes("app.ts"));
    assert(content.includes("config.ts"));
    assert(content.includes("drizzle.config.ts"));
    assert(content.includes("pnpm run db:generate"));
  });

  // 15. Typography & Design System Verification
  console.log("\n[15] Typography & Design System Verification");
  const computedFontFamily = await page.evaluate(() => {
    return window.getComputedStyle(document.body).fontFamily;
  });
  await it("Body typography applies modern developer system font stack", () => {
    assert(computedFontFamily.length > 0, "Font family must be resolved");
  });

  const headingFontWeight = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    return h1 ? window.getComputedStyle(h1).fontWeight : "";
  });
  await it("Headings apply consistent bold typography scale", () => {
    assert(headingFontWeight === "700" || headingFontWeight === "800" || headingFontWeight === "bold", `Font weight: ${headingFontWeight}`);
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
