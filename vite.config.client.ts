import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [tailwindcss(), react()],
  build: {
    outDir: "dist/client",
    manifest: true,
    rollupOptions: {
      input: resolve(__dirname, "src/client/entry.tsx"),
      output: {
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash].[ext]",
        manualChunks(id) {
          if (id.includes("node_modules/react/") || id.includes("node_modules/react-dom/") || id.includes("node_modules/react-router/")) {
            return "vendor-react";
          }
          if (id.includes("node_modules/gsap/")) {
            return "vendor-gsap";
          }
          if (id.includes("node_modules/prismjs/")) {
            return "vendor-prism";
          }
        },
      },
    },
  },
});
