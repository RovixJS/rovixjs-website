import puppeteer from "puppeteer-core";
import { join } from "node:path";
import { buildServerApp } from "../dist/server/main.js";

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 4366;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = "C:/Users/TONMOY/.gemini/antigravity/brain/6d503f27-1703-4c2f-aa53-622ddcc65679/screenshots";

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
  await page.setViewport({ width: 1440, height: 900 });

  // 1. Dark theme full page
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });
  await page.evaluate(() => localStorage.setItem("rovix-theme-preference", "dark"));
  await page.reload({ waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "07_full_homepage_dark.png"), fullPage: true });

  // 2. Light theme full page
  await page.evaluate(() => localStorage.setItem("rovix-theme-preference", "light"));
  await page.reload({ waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "08_full_homepage_light.png"), fullPage: true });

  console.log("[PASS] Full page screenshots captured successfully.");
} finally {
  if (browser) await browser.close();
  await app.server.close();
}
