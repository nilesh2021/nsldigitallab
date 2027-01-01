/**
 * Single source of truth for sitemap URLs and prerender targets.
 * Every URL here must resolve in AppRoutes and return meaningful SEO when prerendered.
 */
const fs = require("fs");
const path = require("path");

const config = require("./sitemap.config.cjs");
const { STATIC_ROUTES } = require("../seo/routes.cjs");

const APP_DIR = path.join(__dirname, "../app");

function getRoutes(dir, parentRoute = "") {
  const items = fs.readdirSync(dir, { withFileTypes: true });
  let routes = [];

  const hasPage = items.some((item) => item.isFile() && item.name === "page.tsx");
  if (hasPage) {
    routes.push(parentRoute || "/");
  }

  for (const item of items) {
    if (!item.isDirectory()) continue;
    if (item.name.startsWith("_") || item.name.startsWith("[")) continue;
    if (config.ignoredFolders.includes(item.name)) continue;

    routes.push(
      ...getRoutes(path.join(dir, item.name), `${parentRoute}/${item.name}`.replace(/\/+/g, "/")),
    );
  }

  return routes;
}

/** Paid / noindex pages that should prerender but stay out of the sitemap. */
const PRERENDER_ONLY_ROUTES = ["/yt", "/learn-yt"];

function getPublicRoutes() {
  let routes = [...STATIC_ROUTES, ...getRoutes(APP_DIR)];
  routes = [...new Set(routes)];
  routes = routes.filter((route) => !config.ignoredRoutes.includes(route));
  routes.sort();
  return routes;
}

function getPrerenderRoutes() {
  return [...new Set([...getPublicRoutes(), ...PRERENDER_ONLY_ROUTES])].sort();
}

module.exports = { getPublicRoutes, getPrerenderRoutes, getRoutes };