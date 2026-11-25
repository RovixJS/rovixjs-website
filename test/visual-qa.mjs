import puppeteer from "puppeteer-core";
import { mkdtempSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildServerApp } from "../dist/server/main.js";

const BROWSER_PATH = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const PORT = 4399;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = mkdtempSync(join(tmpdir(), "rovix-visual-qa-"));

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
  await page.setViewport({ width: 1280, height: 950 });

  console.log("[Visual QA] Navigating to", BASE_URL);
  await page.goto(BASE_URL, { waitUntil: "networkidle0" });

  await page.waitForSelector("#cli-animation");
  await page.evaluate(() => {
    const el = document.getElementById("cli-animation");
    if (el) window.scrollTo(0, el.offsetTop - 50);
  });

  // 1. Natural Scene 1 Typing
  console.log("[Visual QA] 1. Capturing Scene 1: Prompt & Typing...");
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "01_scene1_typing.png") });

  // 2. Scene 1B: Init
  console.log("[Visual QA] 2. Capturing Scene 1B: CLI Startup Output...");
  const initBtn = await page.waitForSelector('button::-p-text("Initialize")');
  if (initBtn) await initBtn.click();
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "02_scene1b_startup.png") });

  // 3. Scene 2: Interactive Wizard
  console.log("[Visual QA] 3. Capturing Scene 2: Interactive CLI Setup Questions...");
  const configBtn = await page.waitForSelector('button::-p-text("Interactive Setup")');
  if (configBtn) await configBtn.click();
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "03_scene2_wizard.png") });

  // 4. Scene 3: Package Box / Installation
  console.log("[Visual QA] 4. Capturing Scene 3: Installation & Selected Packages...");
  const boxBtn = await page.waitForSelector('button::-p-text("Package Box")');
  if (boxBtn) await boxBtn.click();
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "04_scene3_installation.png") });

  // 5. Scene 4: Emergence
  console.log("[Visual QA] 5. Capturing Scene 4: 3D Box Opening & Physical Logo Emergence (Centered)...");
  const emergenceBtn = await page.waitForSelector('button::-p-text("Emergence")');
  if (emergenceBtn) await emergenceBtn.click();
  await new Promise((r) => setTimeout(r, 1800));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "05_scene4_3d_emergence.png") });

  // 6. Scene 5: Scaffolded Ready State
  console.log("[Visual QA] 6. Capturing Scene 5: Project Scaffolded & Actionable Next Commands...");
  const scaffoldedBtn = await page.waitForSelector('button::-p-text("Scaffolded")');
  if (scaffoldedBtn) await scaffoldedBtn.click();
  await new Promise((r) => setTimeout(r, 800));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "06_scene5_project_ready.png") });

  // 7. Mobile Viewport (375x750)
  console.log("[Visual QA] 7. Testing Mobile Viewport (375x750)...");
  await page.setViewport({ width: 375, height: 750 });
  await page.evaluate(() => {
    const el = document.getElementById("cli-animation");
    if (el) window.scrollTo(0, el.offsetTop - 40);
  });
  if (emergenceBtn) await emergenceBtn.click();
  await new Promise((r) => setTimeout(r, 1200));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "07_mobile_emergence_375.png") });

  // 8. Tablet Viewport (768x950)
  console.log("[Visual QA] 8. Testing Tablet Viewport (768x950)...");
  await page.setViewport({ width: 768, height: 950 });
  await page.evaluate(() => {
    const el = document.getElementById("cli-animation");
    if (el) window.scrollTo(0, el.offsetTop - 50);
  });
  if (emergenceBtn) await emergenceBtn.click();
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "08_tablet_emergence_768.png") });

  // 9. Replay Check
  console.log("[Visual QA] 9. Testing Replay Reset...");
  await page.setViewport({ width: 1280, height: 950 });
  await page.evaluate(() => {
    const el = document.getElementById("cli-animation");
    if (el) window.scrollTo(0, el.offsetTop - 50);
  });
  const replayBtn = await page.$('button[title="Replay from start"]');
  if (replayBtn) await replayBtn.click();
  await new Promise((r) => setTimeout(r, 1000));
  await page.screenshot({ path: join(SCREENSHOT_DIR, "09_replay_reset.png") });

  console.log("[Visual QA] All visual verification screenshots captured in:", SCREENSHOT_DIR);
} finally {
  if (browser) await browser.close();
  await app.server.close();
  rmSync(SCREENSHOT_DIR, { recursive: true, force: true });
  console.log("[Visual QA] Server and browser closed cleanly.");
}
