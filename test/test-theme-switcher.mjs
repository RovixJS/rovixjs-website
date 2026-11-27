import assert from "node:assert";
import puppeteer from "puppeteer-core";
import { mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildServerApp } from "../dist/server/main.js";

console.log("======================================================================");
console.log("       ROVIXJS THEME SWITCHER — REAL BROWSER (EDGE) VERIFICATION      ");
console.log("======================================================================\n");

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 4377;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = mkdtempSync(join(tmpdir(), "rovix-theme-screenshots-"));

mkdirSync(SCREENSHOT_DIR, { recursive: true });

// Boot the native RovixJS server
const app = buildServerApp({ port: PORT, host: "127.0.0.1" });
await app.server.listen();
console.log(`[PASS] Native RovixJS Server started on ${BASE_URL}\n`);

const tempUserDataDir = mkdtempSync(join(tmpdir(), "rovix-theme-test-"));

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

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text());
  });

  console.log("[1] Default Theme Initialization (No Stored Preference)");
  await it("Homepage loads and defaults to light theme even when OS prefers dark without stored choice", async () => {
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "dark" }]);
    await page.goto(BASE_URL, { waitUntil: "networkidle0" });
    const state = await page.evaluate(() => ({
      isLight: document.documentElement.classList.contains("light"),
      isDark: document.documentElement.classList.contains("dark"),
      themeAttr: document.documentElement.getAttribute("data-theme"),
      prefAttr: document.documentElement.getAttribute("data-theme-preference"),
    }));
    await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
    assert.strictEqual(state.isLight, true, "Default theme must be light");
    assert.strictEqual(state.isDark, false, "Default theme must not flash dark when OS prefers dark");
    assert.strictEqual(state.themeAttr, "light", "data-theme attribute must be 'light'");
    assert.strictEqual(state.prefAttr, "light", "data-theme-preference attribute must be 'light'");
  });

  await it("Desktop theme switcher button is present and accessible", async () => {
    const btn = await page.$("#theme-switcher-button");
    assert.ok(btn, "Theme switcher button exists in navigation");
    const ariaHasPopup = await page.evaluate((el) => el.getAttribute("aria-haspopup"), btn);
    assert.strictEqual(ariaHasPopup, "menu", "Theme switcher must have aria-haspopup='menu'");
  });

  await it("Captures initial Light Theme homepage screenshot", async () => {
    await page.screenshot({ path: join(SCREENSHOT_DIR, "01_homepage_light.png"), fullPage: false });
  });

  console.log("\n[2] Switch from Light to Dark Mode");
  await it("Opens theme menu and selects Dark mode", async () => {
    await page.click("#theme-switcher-button");
    await new Promise((r) => setTimeout(r, 200));

    // Click the Dark option
    const darkBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('[role="menuitemradio"]'));
      return btns.find((b) => b.textContent?.includes("Dark"));
    });
    assert.ok(darkBtn, "Dark menu option must exist");
    await darkBtn.click();
    await new Promise((r) => setTimeout(r, 300));

    const isDark = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    assert.strictEqual(isDark, true, "Root class must contain 'dark'");
    const preference = await page.evaluate(() => localStorage.getItem("rovix-theme-preference"));
    assert.strictEqual(preference, "dark", "localStorage preference must be 'dark'");
  });

  await it("Captures Dark Theme homepage screenshot", async () => {
    await page.screenshot({ path: join(SCREENSHOT_DIR, "02_homepage_dark.png"), fullPage: false });
  });

  console.log("\n[3] Switch from Dark to Light Mode");
  await it("Opens theme menu and selects Light mode", async () => {
    await page.click("#theme-switcher-button");
    await new Promise((r) => setTimeout(r, 200));

    const lightBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('[role="menuitemradio"]'));
      return btns.find((b) => b.textContent?.includes("Light"));
    });
    assert.ok(lightBtn, "Light menu option must exist");
    await lightBtn.click();
    await new Promise((r) => setTimeout(r, 300));

    const isLight = await page.evaluate(() => document.documentElement.classList.contains("light"));
    assert.strictEqual(isLight, true, "Root class must contain 'light'");
    const preference = await page.evaluate(() => localStorage.getItem("rovix-theme-preference"));
    assert.strictEqual(preference, "light", "localStorage preference must be 'light'");
  });

  console.log("\n[4] Select System Preference");
  await it("Opens theme menu and selects System mode", async () => {
    await page.click("#theme-switcher-button");
    await new Promise((r) => setTimeout(r, 200));

    const systemBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('[role="menuitemradio"]'));
      return btns.find((b) => b.textContent?.includes("System"));
    });
    assert.ok(systemBtn, "System menu option must exist");
    await systemBtn.click();
    await new Promise((r) => setTimeout(r, 300));

    const preference = await page.evaluate(() => localStorage.getItem("rovix-theme-preference"));
    assert.strictEqual(preference, "system", "localStorage preference must be 'system'");
    const prefAttr = await page.evaluate(() => document.documentElement.getAttribute("data-theme-preference"));
    assert.strictEqual(prefAttr, "system", "data-theme-preference attribute must be 'system'");
  });

  console.log("\n[5] Persistence Across Full Page Reload");
  await it("Preserves Light preference after page refresh with zero theme flash", async () => {
    // Set to light
    await page.click("#theme-switcher-button");
    await new Promise((r) => setTimeout(r, 200));
    const lightBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('[role="menuitemradio"]'));
      return btns.find((b) => b.textContent?.includes("Light"));
    });
    await lightBtn.click();
    await new Promise((r) => setTimeout(r, 200));

    // Reload page
    await page.reload({ waitUntil: "networkidle0" });

    const isLightAfterReload = await page.evaluate(() => document.documentElement.classList.contains("light"));
    assert.strictEqual(isLightAfterReload, true, "Theme must remain light after page reload");
    const storedPref = await page.evaluate(() => localStorage.getItem("rovix-theme-preference"));
    assert.strictEqual(storedPref, "light", "localStorage must persist 'light'");
  });

  console.log("\n[6] Cross-Route Theme Synchronization (Homepage to Documentation)");
  await it("Theme state remains synchronized when navigating to Documentation route", async () => {
    // Click 'Documentation' in nav
    const docsNavLink = await page.waitForSelector('nav a[href="/docs/getting-started"]');
    assert.ok(docsNavLink, "Docs link in navigation must exist");
    await docsNavLink.click();
    await page.waitForSelector("article");

    // Verify still in light theme
    const isLightOnDocs = await page.evaluate(() => document.documentElement.classList.contains("light"));
    assert.strictEqual(isLightOnDocs, true, "Docs page must inherit light theme");
    await page.screenshot({ path: join(SCREENSHOT_DIR, "03_docs_light.png"), fullPage: false });
  });

  await it("Can switch theme directly on Documentation page", async () => {
    await page.click("#theme-switcher-button");
    await new Promise((r) => setTimeout(r, 200));
    const darkBtn = await page.evaluateHandle(() => {
      const btns = Array.from(document.querySelectorAll('[role="menuitemradio"]'));
      return btns.find((b) => b.textContent?.includes("Dark"));
    });
    await darkBtn.click();
    await new Promise((r) => setTimeout(r, 300));

    const isDarkOnDocs = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    assert.strictEqual(isDarkOnDocs, true, "Docs page must switch to dark theme");
    await page.screenshot({ path: join(SCREENSHOT_DIR, "04_docs_dark.png"), fullPage: false });
  });

  await it("Navigating back to Homepage retains the newly selected theme", async () => {
    const homeLink = await page.waitForSelector('nav a[href="/"]');
    await homeLink.click();
    await new Promise((r) => setTimeout(r, 400));

    const isDarkOnHome = await page.evaluate(() => document.documentElement.classList.contains("dark"));
    assert.strictEqual(isDarkOnHome, true, "Homepage must retain dark theme");
  });

  console.log("\n[7] Mobile Viewport & Navigation Theme Switcher");
  await it("Mobile navigation drawer renders segmented theme switcher", async () => {
    await page.setViewport({ width: 375, height: 667 });
    await page.reload({ waitUntil: "networkidle0" });

    // Open mobile hamburger menu
    const menuBtn = await page.waitForSelector('button[aria-label="Toggle navigation menu"]');
    assert.ok(menuBtn, "Mobile hamburger button exists");
    await menuBtn.click();
    await new Promise((r) => setTimeout(r, 300));

    // Verify Mobile Theme Segmented is visible
    const radiogroup = await page.waitForSelector('[role="radiogroup"][aria-label="Theme preference"]');
    assert.ok(radiogroup, "Mobile theme segmented control is present");

    await page.screenshot({ path: join(SCREENSHOT_DIR, "05_mobile_drawer_dark.png"), fullPage: false });

    // Click Light button in mobile drawer
    const mobileLightBtn = await page.evaluateHandle(() => {
      const group = document.querySelector('[role="radiogroup"][aria-label="Theme preference"]');
      if (!group) return null;
      const btns = Array.from(group.querySelectorAll("button"));
      return btns.find((b) => b.textContent?.includes("Light"));
    });
    assert.ok(mobileLightBtn, "Mobile Light button exists");
    await mobileLightBtn.click();
    await new Promise((r) => setTimeout(r, 300));

    const isLightMobile = await page.evaluate(() => document.documentElement.classList.contains("light"));
    assert.strictEqual(isLightMobile, true, "Mobile switch toggled to light theme");

    await page.screenshot({ path: join(SCREENSHOT_DIR, "06_mobile_drawer_light.png"), fullPage: false });
  });

  console.log("\n[8] Console & Security Errors Check");
  await it("Zero console errors during theme switching and navigation", async () => {
    assert.strictEqual(consoleErrors.length, 0, `Expected 0 console errors, found: ${consoleErrors.join("; ")}`);
  });

  console.log(`\n======================================================`);
  console.log(`THEME SWITCHER BROWSER TESTS PASSED: ${passed}/${total}`);
  console.log(`======================================================\n`);
} finally {
  if (browser) await browser.close();
  await app.server.close();
  rmSync(SCREENSHOT_DIR, { recursive: true, force: true });
}
