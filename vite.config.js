import { copyFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Copies index.html -> 404.html and creates .nojekyll for clean GitHub Pages SPA routing
const ghPagesSpaPlugin = () => ({
  name: "gh-pages-spa-fallback",
  closeBundle() {
    const distDir = resolve(process.cwd(), "dist");
    copyFileSync(resolve(distDir, "index.html"), resolve(distDir, "404.html"));
    writeFileSync(resolve(distDir, ".nojekyll"), "");
  },
});

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/portofolio/" : "/",
  plugins: [react(), tailwindcss(), ghPagesSpaPlugin()],
}));
