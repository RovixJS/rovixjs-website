import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [react()],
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
