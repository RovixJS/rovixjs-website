import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

// Ensure --experimental-strip-types is active so TypeScript files are imported directly without build steps
if (!process.execArgv.includes("--experimental-strip-types")) {
  const result = spawnSync(
    process.execPath,
    ["--experimental-strip-types", fileURLToPath(import.meta.url)],
    {
      stdio: "inherit",
      env: process.env,
    },
  );
  process.exit(result.status ?? 1);
}

const { runDocumentationVerification } = await import("./docs-verification/runner.ts");

try {
  const { success } = await runDocumentationVerification();
  process.exit(success ? 0 : 1);
} catch (err) {
  console.error("Documentation verification suite failed with uncaught exception:", err);
  process.exit(1);
}
