/**
 * POST-deploy: HTTP status check for every <loc> in public/sitemap.xml
 * Usage: node src/scripts/smoke-sitemap-urls.mjs [baseUrl]
 * Default baseUrl: https://nsldigitallab.com
 */
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const sitemapPath = join(__dirname, "../../public/sitemap.xml");
const overrideBase = process.argv[2]?.replace(/\/$/, "");

const xml = readFileSync(sitemapPath, "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());

if (urls.length === 0) {
  console.error("No URLs found in sitemap.");
  process.exit(1);
}

const baseFromSitemap = new URL(urls[0]).origin;
const base = overrideBase || baseFromSitemap;

console.log(`Checking ${urls.length} URLs (origin: ${base})\n`);

const concurrency = 8;
let index = 0;
const failures = [];
const non200 = [];

async function checkOne(url) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 25000);
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: { "User-Agent": "nsldigitallab-smoke/1.0" },
    });
    const status = res.status;
    if (status !== 200) non200.push({ url, status });
    return status;
  } catch (err) {
    failures.push({ url, error: err.message || String(err) });
    return null;
  } finally {
    clearTimeout(t);
  }
}

async function worker() {
  while (index < urls.length) {
    const i = index++;
    const url = urls[i];
    const status = await checkOne(url);
    const mark = status === 200 ? "✓" : "✗";
    console.log(`${mark} ${status ?? "ERR"} ${url}`);
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()));

console.log("\n--- Summary ---");
console.log(`Total: ${urls.length}`);
console.log(`HTTP 200: ${urls.length - non200.length - failures.length}`);
console.log(`Non-200: ${non200.length}`);
console.log(`Errors: ${failures.length}`);

if (non200.length) {
  console.log("\nNon-200:");
  for (const { url, status } of non200) console.log(`  ${status} ${url}`);
}
if (failures.length) {
  console.log("\nErrors:");
  for (const { url, error } of failures) console.log(`  ${url} — ${error}`);
}

process.exit(non200.length || failures.length ? 1 : 0);