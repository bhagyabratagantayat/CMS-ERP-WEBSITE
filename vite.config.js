import { defineConfig } from "vite";
import { readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

function collectHtmlEntries(rootDir) {
  const entries = {};
  const skipDirs = new Set(["node_modules", "dist", "public", "src", "scripts", ".git"]);

  function walk(dir, rel = "") {
    for (const item of readdirSync(dir)) {
      if (skipDirs.has(item)) continue;
      const full = join(dir, item);
      const nextRel = rel ? `${rel}/${item}` : item;
      const st = statSync(full);
      if (st.isDirectory()) {
        walk(full, nextRel);
      } else if (item.endsWith(".html")) {
        const key = nextRel.replace(/\.html$/, "").replace(/\//g, "_") || "index";
        entries[key] = resolve(full);
      }
    }
  }

  walk(rootDir);
  return entries;
}

export default defineConfig({
  base: "./",
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: collectHtmlEntries(process.cwd())
    }
  }
});
