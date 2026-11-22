import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { buildServerApp } from "../dist/server/main.js";

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 4388;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = "C:/Users/TONMOY/.gemini/antigravity/brain/7be565e8-9ccb-491a-878c-187b6aa6a496/screenshots";

mkdirSync(SCREENSHOT_DIR, { recursive: true });

console.log("[Visual QA] Starting RovixJS server on port", PORT);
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

  // 1. Desktop 1440x900 - Homepage Hero
  console.log("[Visual QA] 1. Desktop 1440x900 - Homepage Hero");
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "01_desktop_hero_1440.png") });

  // 2. Desktop 1440x900 - Full Homepage
  console.log("[Visual QA] 2. Desktop 1440 - Full Homepage");
  await page.screenshot({ path: join(SCREENSHOT_DIR, "homepage_full_1440.png"), fullPage: true });

  // 3. Desktop 1440x900 - CLI Animation
  console.log("[Visual QA] 3. Desktop 1440x900 - CLI Animation & Pillars");
  await page.evaluate(() => {
    const el = document.getElementById("cli-animation");
    if (el) el.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "02_desktop_cli_1440.png") });

  // 4. Desktop 1440x900 - CTA & Footer
  console.log("[Visual QA] 4. Desktop 1440x900 - CTA & Footer");
  await page.evaluate(() => {
    const footer = document.querySelector("footer");
    if (footer) footer.scrollIntoView();
  });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "05_desktop_cta_footer_1440.png") });

  // 5. Desktop 1440x900 - Documentation Overview
  console.log("[Visual QA] 5. Desktop 1440x900 - Documentation Overview");
  await page.goto(`${BASE_URL}/docs/overview`, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "06_desktop_docs_overview_1440.png") });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "docs_overview_full_1440.png"), fullPage: true });

  // 6. Laptop 1024x768 - Homepage
  console.log("[Visual QA] 6. Laptop 1024x768 - Homepage Hero");
  await page.setViewport({ width: 1024, height: 768 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "08_laptop_hero_1024.png") });

  // 7. Tablet 768x1024 - Homepage Hero & Showcase
  console.log("[Visual QA] 7. Tablet 768x1024 - Homepage Hero");
  await page.setViewport({ width: 768, height: 1024 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "09_tablet_hero_768.png") });

  // 8. Mobile 375x812 - Homepage Hero
  console.log("[Visual QA] 8. Mobile 375x812 - Homepage Hero");
  await page.setViewport({ width: 375, height: 812 });
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.screenshot({ path: join(SCREENSHOT_DIR, "11_mobile_hero_375.png") });

  console.log("[Visual QA] Screenshots captured successfully!");
} finally {
  if (browser) await browser.close();
  await app.server.close();
}
