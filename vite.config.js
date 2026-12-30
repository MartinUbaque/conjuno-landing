import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { legalPlugin, PREVIEW_MODE } from "./scripts/legal.mjs";

export default defineConfig(({ mode }) => ({
  plugins: [legalPlugin(), react()],
  base: "/",
  build: {
    outDir: mode === PREVIEW_MODE ? "dist-preview" : "dist",
    emptyOutDir: true,
  },
  server: {
    port: 5173,
    strictPort: true,
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
}));
