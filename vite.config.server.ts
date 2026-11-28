import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

function copyClientManifestPlugin() {
  return {
    name: "copy-client-manifest",
    closeBundle() {
      const srcManifest = resolve(__dirname, "dist/client/.vite/manifest.json");
      const destManifest = resolve(__dirname, "dist/server/manifest.json");
      if (existsSync(srcManifest)) {
        copyFileSync(srcManifest, destManifest);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), copyClientManifestPlugin()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    ssr: resolve(__dirname, "src/server/main.ts"),
    outDir: "dist/server",
    target: "node22",
    rollupOptions: {
      external: [
        /^node:/,
        "@rovixjs-internal/core",
        "@rovixjs-internal/http",
        "@rovixjs-internal/router",
        "@rovixjs-internal/node",
        "@rovixjs-internal/security",
        "@rovixjs-internal/database",
        "@rovixjs-internal/db-drizzle",
        "@rovixjs-internal/validation",
      ],
    },
  },
});
