import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tagger from "@dhiwise/component-tagger";

// https://vitejs.dev/config/
export default defineConfig({
  // Served from the root of abrahamcodes.com. Override with VITE_BASE_PATH if
  // the site ever moves back under a sub-path.
  base: process.env.VITE_BASE_PATH || "/",
  build: {
    outDir: "build",
    chunkSizeWarningLimit: 2000,
    // Source maps would publish the full annotated source alongside the bundle.
    sourcemap: false,
  },
  plugins: [tsconfigPaths(), react(), tagger()],

  server: {
    port: 3000,
    host: "127.0.0.1",
    strictPort: true,
    // In production Caddy proxies /api to FastAPI; mirror that locally so the
    // frontend can use same-origin paths in both environments.
    proxy: {
      "/api": {
        target: process.env.VITE_DEV_API_TARGET || "http://127.0.0.1:8000",
        changeOrigin: true,
      },
    },
  },
});


