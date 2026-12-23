import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const root = "dist/client";
const base = (process.env.PAGES_BASE_PATH || "").replace(/\/$/, "") + "/";
const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith(".html"));
assert(pages.includes("index.html"), "Missing homepage");

for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8");
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    assert(url.startsWith(base), `${page} links outside ${base}: ${url}`);
    const path = join(root, url.slice(base.length).split(/[?#]/)[0]);
    const file = /\.[a-z0-9]+$/i.test(path) ? path : join(path, "index.html");
    assert(existsSync(file), `${page} is missing ${file}`);
  }
}
console.log(`Checked local links and assets on ${pages.length} pages at ${base}`);
