import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

console.log("======================================================================");
console.log("        ROVIXJS PHASE 01 — FULL TEST VERIFICATION SUITE              ");
console.log("======================================================================\n");

const suites = [
  { name: "Unit Security & Path Traversal Suite", file: "test/test-unit-security.mjs" },
  { name: "Fetch/RovixJS Request-Response Bridge Suite", file: "test/test-bridge.mjs" },
  { name: "React 19 & React Router 7 Hydration Suite", file: "test/test-hydration.mjs" },
  { name: "Live HTTP Integration & Performance Suite", file: "test/test-live-integration.mjs" },
  { name: "Vercel Serverless SSR & Config Verification Suite", file: "test/test-vercel-ssr.mjs" },
  { name: "Real Chromium (Edge) End-to-End Suite", file: "test/test-real-browser.mjs" },
  { name: "Real Chromium (Edge) Theme Switcher Suite", file: "test/test-theme-switcher.mjs" },
  { name: "Documentation Code Example Verification Suite", file: "test/test-docs-examples.mjs" },
];

let totalSuites = suites.length;
let passedSuites = 0;

for (const suite of suites) {
  console.log(`>>> Starting: ${suite.name} (${suite.file})`);
  const t0 = performance.now();
  const res = spawnSync(process.execPath, [resolve(process.cwd(), suite.file)], {
    stdio: "inherit",
    env: { ...process.env, NODE_ENV: process.env.NODE_ENV || "production" },
  });
  const duration = ((performance.now() - t0) / 1000).toFixed(2);

  if (res.status === 0) {
    passedSuites++;
    console.log(`>>> [PASSED] ${suite.name} (${duration}s)\n`);
  } else {
    console.error(`>>> [FAILED] ${suite.name} exited with status ${res.status} (${duration}s)\n`);
    process.exit(res.status || 1);
  }
}

console.log("======================================================================");
console.log(`ALL TEST SUITES PASSED: ${passedSuites}/${totalSuites} (100% Pass Rate)`);
console.log("======================================================================\n");
