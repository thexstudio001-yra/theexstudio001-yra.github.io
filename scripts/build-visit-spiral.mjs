import { build } from "vite";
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
const buildDir = path.join(rootDir, "node_modules", ".cache", "visit-spiral");
const assetsDir = path.join(rootDir, "assets");

rmSync(buildDir, { recursive: true, force: true });

await build({
  configFile: false,
  root: rootDir,
  publicDir: false,
  build: {
    outDir: buildDir,
    emptyOutDir: true,
    cssCodeSplit: false,
    target: "es2020",
    lib: {
      entry: path.join(rootDir, "src", "visit-spiral.js"),
      formats: ["es"],
      fileName: () => "visit-spiral.js",
    },
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names?.[0] ?? assetInfo.name ?? "style.css";
          return name.endsWith(".css")
            ? "visit-spiral.css"
            : "assets/[name][extname]";
        },
      },
    },
  },
});

const outputFiles = readdirSync(buildDir).filter(
  (file) => existsSync(path.join(buildDir, file)) && !file.endsWith(".map")
);
const jsFile = outputFiles.find((file) => file.endsWith(".js"));
const cssFile = outputFiles.find((file) => file.endsWith(".css"));

if (!jsFile || !cssFile) {
  throw new Error(
    `Visit spiral build did not produce both JS and CSS files: ${outputFiles.join(", ")}`
  );
}

mkdirSync(assetsDir, { recursive: true });
copyFileSync(path.join(buildDir, jsFile), path.join(assetsDir, "visit-spiral.js"));
copyFileSync(path.join(buildDir, cssFile), path.join(assetsDir, "visit-spiral.css"));

const jsKb = Math.round(statSync(path.join(assetsDir, "visit-spiral.js")).size / 1024);
const cssKb = Math.round(statSync(path.join(assetsDir, "visit-spiral.css")).size / 1024);
console.log(`Built visit-spiral.js (${jsKb} KB) and visit-spiral.css (${cssKb} KB)`);
