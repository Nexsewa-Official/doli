import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

function createNotFoundPage(): Plugin {
  return {
    name: "create-not-found-page",
    apply: "build",
    closeBundle() {
      const dist = resolve(process.cwd(), "dist");
      const index = resolve(dist, "index.html");
      const notFound = resolve(dist, "404.html");
      writeFileSync(notFound, readFileSync(index));
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [tailwindcss(), react(), createNotFoundPage()],
});
