import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { legalPlugin, PREVIEW_MODE } from "./scripts/legal.mjs";
import { DEMO_MAILTO, SALES_EMAIL } from "./src/content.js";

export function contactPlugin() {
  return {
    name: "conjuno-contact",
    transformIndexHtml: {
      order: "pre",
      handler: (html) =>
        html
          .replaceAll("%DEMO_MAILTO%", DEMO_MAILTO)
          .replaceAll("%SALES_EMAIL%", SALES_EMAIL),
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [contactPlugin(), legalPlugin(), react()],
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
