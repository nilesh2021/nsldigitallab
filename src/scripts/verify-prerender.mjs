import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { getPrerenderRoutes } = require("./public-routes.cjs");

const PRERENDER_ROUTES = getPrerenderRoutes();

/** All open `/careers/*` job detail slugs must emit exactly one JobPosting in prerender HTML. */
const JOB_POSTING_SLUGS = new Set([
  "ai-content-assistant-job",
  "canva-social-media-designer-job",
  "content-writer-job",
  "data-entry-jobs-remote",
  "data-entry-remote-job",
  "digital-marketing-executive-job",
  "junior-react-developer-job",
  "reels-shorts-video-editor-job",
  "seo-executive-job",
  "ui-ux-designer-job",
  "video-creator-freelancer-job",
  "youtube-thumbnail-designer-job",
]);

function expectedJobPostingCount(route) {
  const match = route.match(/^\/careers\/([a-z0-9-]+)$/);
  if (!match || match[1] === "thank-you") return 0;
  return JOB_POSTING_SLUGS.has(match[1]) ? 1 : 0;
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const distDir = path.join(root, "dist");

let failures = 0;

for (const route of PRERENDER_ROUTES) {
  const file =
    route === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, `${route.replace(/^\//, "")}.html`);
  if (!fs.existsSync(file)) {
    console.error(`missing prerender file: ${route} (${file})`);
    failures++;
    continue;
  }

  const html = fs.readFileSync(file, "utf8");
  const rootMarker = '<div id="root">';
  const rootOpen = html.indexOf(rootMarker);
  const bodyClose = html.indexOf("</body>");
  const rootClose = html.lastIndexOf("</div>", bodyClose);
  const rootHtml =
    rootOpen >= 0 && rootClose > rootOpen
      ? html.slice(rootOpen + rootMarker.length, rootClose).trim()
      : "";
  const canonicals = [
    ...html.matchAll(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/gi),
  ].map((m) => m[1]);
  const hasTitle = /<title[^>]*>[^<]+<\/title>/i.test(html);
  const hasMetaDesc = /<meta[^>]*name="description"/i.test(html);
  const h1Count = (html.match(/<h1\b/gi) || []).length;
  const jobPostingCount = (html.match(/"@type":"JobPosting"/g) || []).length;
  const expected = expectedJobPostingCount(route);

  const seoRequired = !route.startsWith("/resources/thank-you");
  const checks = [
    [rootHtml.length > 80, "non-empty #root"],
    [!seoRequired || hasTitle, "has <title>"],
    [!seoRequired || hasMetaDesc, "has meta description"],
    [
      !seoRequired || canonicals.length === 1,
      `one canonical (found ${canonicals.length})`,
    ],
    [
      !seoRequired ||
        !canonicals[0] ||
        canonicals[0].startsWith("https://nsldigitallab.com/") ||
        canonicals[0] === "https://nsldigitallab.com" ||
        (canonicals[0].startsWith("/") && !canonicals[0].startsWith("//")),
      "canonical uses https://nsldigitallab.com",
    ],
    [h1Count >= 1, `at least one h1 (found ${h1Count})`],
    [jobPostingCount === expected, `JobPosting count ${jobPostingCount} (expected ${expected})`],
  ];

  for (const [ok, label] of checks) {
    if (!ok) {
      console.error(`${route}: failed — ${label}`);
      failures++;
    }
  }
}

if (failures) {
  console.error(`verify-prerender: ${failures} check(s) failed`);
  process.exit(1);
}

console.log(`verify-prerender: OK (${PRERENDER_ROUTES.length} routes)`);