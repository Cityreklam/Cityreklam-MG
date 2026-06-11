import { defineConfig } from "vite";
import { resolve } from "path";
import { readdirSync } from "fs";

// Automatically collect every .html file at the project root as an entry point.
// This lets Vite serve (and build) all pages, not just index.html.
function rootHtmlEntries() {
  const entries = {};
  readdirSync(".").forEach((file) => {
    if (file.endsWith(".html") && !file.startsWith("_")) {
      // Use the filename without extension as the entry name.
      const name = file.replace(/\.html$/, "");
      entries[name] = resolve(__dirname, file);
    }
  });
  return entries;
}

export default defineConfig({
  // Treat the project root as the web root so relative asset paths work.
  root: ".",
  base: "./",

  build: {
    outDir: "dist",
    rollupOptions: {
      input: rootHtmlEntries(),
    },
  },

  server: {
    port: 3000,
    open: "/index.html",
  },
});
