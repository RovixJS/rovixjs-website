import puppeteer from "puppeteer-core";
import { mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildServerApp } from "../dist/server/main.js";

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 4399;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = mkdtempSync(join(tmpdir(), "rovix-modern-qa-"));

mkdirSync(SCREENSHOT_DIR, { recursive: true });

console.log("[QA Screenshots] Booting server on", BASE_URL);
const app = buildServerApp({ port: PORT, host: "127.0.0.1" });
await app.server.listen();

let browser;
try {
  browser = await puppeteer.launch({
    executablePath: BROWSER_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-gpu", "--disable-dev-shm-usage"],
  });

  const page = await browser.newPage();

  // 1. Desktop 1440x900 - Dark Theme Hero
  console.log("1. Desktop Dark Theme Hero");
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "01_desktop_hero_dark.png") });

  // 2. Open Guides Navbar Dropdown
  console.log("2. Desktop Navbar Dropdown");
  const guidesBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll("button"));
    return btns.find((b) => b.textContent?.includes("Guides"));
  });
  if (guidesBtn) {
    await guidesBtn.click();
    await new Promise((r) => setTimeout(r, 300));
    await page.screenshot({ path: join(SCREENSHOT_DIR, "02_navbar_dropdown.png") });
  }

  // 3. Switch to Light Theme
  console.log("3. Desktop Light Theme Hero");
  await page.click("#theme-switcher-button");
  await new Promise((r) => setTimeout(r, 200));
  const lightBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('[role="menuitemradio"]'));
    return btns.find((b) => b.textContent?.includes("Light"));
  });
  if (lightBtn) {
    await lightBtn.click();
    await new Promise((r) => setTimeout(r, 400));
  }
  await page.screenshot({ path: join(SCREENSHOT_DIR, "03_desktop_hero_light.png") });

  // 4. Documentation Page (Getting Started - Light Mode) with Code Block
  console.log("4. Docs Page Getting Started (Light Mode)");
  await page.goto(`${BASE_URL}/docs/getting-started`, { waitUntil: "networkidle0" });
  await page.evaluate(() => {
    const codeEl = document.querySelector(".code-block-container");
    if (codeEl) codeEl.scrollIntoView({ block: "center" });
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "04_docs_getting_started_light.png") });

  // 5. Documentation Page (Getting Started - Dark Mode) with Syntax Highlighted Code Block
  console.log("5. Docs Page Getting Started (Dark Mode)");
  await page.click("#theme-switcher-button");
  await new Promise((r) => setTimeout(r, 200));
  const darkBtn = await page.evaluateHandle(() => {
    const btns = Array.from(document.querySelectorAll('[role="menuitemradio"]'));
    return btns.find((b) => b.textContent?.includes("Dark"));
  });
  if (darkBtn) {
    await darkBtn.click();
    await new Promise((r) => setTimeout(r, 400));
  }
  await page.evaluate(() => {
    const codeEl = document.querySelector(".code-block-container");
    if (codeEl) codeEl.scrollIntoView({ block: "center" });
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "05_docs_getting_started_dark.png") });

  // 6. Documentation Page: Configuration (.env and app.config.ts)
  console.log("6. Docs Page Configuration (.env)");
  await page.goto(`${BASE_URL}/docs/configuration`, { waitUntil: "networkidle0" });
  await page.evaluate(() => {
    const codeEl = document.querySelectorAll(".code-block-container")[1];
    if (codeEl) codeEl.scrollIntoView({ block: "center" });
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "06_docs_configuration_dark.png") });

  // 7. Tablet 768x1024 - Hero & Telemetry
  console.log("7. Tablet Viewport");
  await page.setViewport({ width: 768, height: 1024 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "07_tablet_hero.png") });

  // 8. Mobile 375x812 - Hero & Drawer
  console.log("8. Mobile Viewport");
  await page.setViewport({ width: 375, height: 812 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "08_mobile_hero.png") });

  // Open mobile menu
  const menuBtn = await page.$('button[aria-label="Toggle navigation menu"]');
  if (menuBtn) {
    await menuBtn.click();
    await new Promise((r) => setTimeout(r, 300));
    await page.screenshot({ path: join(SCREENSHOT_DIR, "09_mobile_menu_open.png") });
  }

  console.log("[QA Screenshots] All screenshots captured successfully!");
} finally {
  if (browser) await browser.close();
  await app.server.close();
  rmSync(SCREENSHOT_DIR, { recursive: true, force: true });
}
