import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(process.cwd());
const dist = resolve(root, "dist");

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });

cpSync(resolve(root, "index.html"), resolve(dist, "index.html"));

if (existsSync(resolve(root, "assets"))) {
  cpSync(resolve(root, "assets"), resolve(dist, "assets"), { recursive: true });
}

if (existsSync(resolve(root, "_headers"))) {
  cpSync(resolve(root, "_headers"), resolve(dist, "_headers"));
}

console.log("Prepared dist/ for Cloudflare deployment.");
