import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, extname, join } from "node:path";

function readBody(req) {
  return new Promise((resolvePromise, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > 40 * 1024 * 1024) {
        reject(new Error("body too large"));
        req.destroy();
      } else {
        chunks.push(chunk);
      }
    });
    req.on("end", () => resolvePromise(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

function json(res, code, obj) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(obj));
}

function adminApi() {
  return {
    name: "ke-admin-api",
    configureServer(server) {
      const root = server.config.root;
      const productsFile = resolve(root, "src/products.json");
      const optDir = resolve(root, "public/assets/opt");
      server.middlewares.use("/api", async (req, res) => {
        const url = (req.url || "").split("?")[0];
        try {
          if (url === "/products" && req.method === "GET") {
            res.setHeader("Content-Type", "application/json");
            res.end(readFileSync(productsFile, "utf8"));
            return;
          }
          if (url === "/products" && req.method === "PUT") {
            const body = JSON.parse(await readBody(req));
            if (!Array.isArray(body)) throw new Error("expected an array of products");
            const ids = new Set();
            for (const piece of body) {
              if (!piece || typeof piece.id !== "string" || !piece.id) throw new Error("every product needs an id");
              if (ids.has(piece.id)) throw new Error("duplicate id: " + piece.id);
              ids.add(piece.id);
              if (typeof piece.name !== "string" || !piece.name) throw new Error("product " + piece.id + " needs a name");
            }
            writeFileSync(productsFile, JSON.stringify(body, null, 2));
            json(res, 200, { ok: true, count: body.length });
            return;
          }
          if (url === "/upload" && req.method === "POST") {
            const body = JSON.parse(await readBody(req));
            const raw = String(body.name || "").split(/[\\/]/).pop() || "image.jpeg";
            const clean = raw.toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+/, "");
            const ext = extname(clean);
            if (![".jpeg", ".jpg", ".png", ".webp", ".gif", ".avif"].includes(ext)) {
              throw new Error("unsupported file type: " + (ext || "(none)"));
            }
            const data = String(body.data || "");
            const match = data.match(/^data:image\/[a-z+.-]+;base64,([A-Za-z0-9+/=]+)$/);
            if (!match) throw new Error("invalid image data");
            const buf = Buffer.from(match[1], "base64");
            if (!buf.length) throw new Error("empty image");
            if (buf.length > 30 * 1024 * 1024) throw new Error("image too large (30MB max)");
            mkdirSync(optDir, { recursive: true });
            let file = clean;
            if (existsSync(join(optDir, file))) {
              const base = clean.slice(0, clean.length - ext.length);
              file = base + "-" + Date.now() + ext;
            }
            writeFileSync(join(optDir, file), buf);
            json(res, 200, { ok: true, src: "/assets/opt/" + file });
            return;
          }
          json(res, 404, { error: "not found" });
        } catch (error) {
          json(res, 400, { error: String((error && error.message) || error) });
        }
      });
    }
  };
}

function prefixAssetPaths() {
  const base = "/theexstudio001-yra.github.io";
  return {
    name: "prefix-asset-paths",
    generateBundle(_opts, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === "chunk" && item.fileName.endsWith(".js")) {
          item.code = item.code.replace(/"\/assets\//g, `"${base}/assets/`);
        }
      }
    }
  };
}

export default defineConfig({
  base: "/theexstudio001-yra.github.io/",
  plugins: [react(), adminApi(), prefixAssetPaths()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      output: { entryFileNames: "assets/index.js" }
    }
  },
  server: { host: true, port: 5173 }
});
