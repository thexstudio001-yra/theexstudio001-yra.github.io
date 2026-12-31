import { build } from "vite";
import react from "@vitejs/plugin-react";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  rmSync,
  statSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const buildDir = path.join(rootDir, "node_modules", ".cache", "hero-card-spread");
const assetsDir = path.join(rootDir, "assets");

rmSync(buildDir, { recursive: true, force: true });

await build({
  configFile: false,
  root: rootDir,
  publicDir: false,
  plugins: [react()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: buildDir,
    emptyOutDir: true,
    cssCodeSplit: false,
    target: "es2020",
    lib: {
      entry: path.join(rootDir, "src", "hero-card-spread-entry.tsx"),
      formats: ["es"],
      fileName: () => "hero-card-spread.js",
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? "style.css";
          return name.endsWith(".css")
            ? "hero-card-spread.css"
            : "assets/[name][extname]";
        },
      },
    },
  },
});

const outputFiles = readdirSync(buildDir).filter((file) =>
  existsSync(path.join(buildDir, file)) && !file.endsWith(".map"),
);
const jsFile = outputFiles.find((file) => file.endsWith(".js"));
const cssFile = outputFiles.find((file) => file.endsWith(".css"));

if (!jsFile || !cssFile) {
  throw new Error(
    `Hero card spread build did not produce both JS and CSS files: ${outputFiles.join(", ")}`,
  );
}

mkdirSync(assetsDir, { recursive: true });
copyFileSync(path.join(buildDir, jsFile), path.join(assetsDir, "hero-card-spread.js"));
copyFileSync(path.join(buildDir, cssFile), path.join(assetsDir, "hero-card-spread.css"));

const jsKb = Math.round(statSync(path.join(assetsDir, "hero-card-spread.js")).size / 1024);
const cssKb = Math.round(statSync(path.join(assetsDir, "hero-card-spread.css")).size / 1024);
console.log(`Built hero-card-spread.js (${jsKb} KB) and hero-card-spread.css (${cssKb} KB)`);
