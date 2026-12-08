/*
  Build step, run after `vite build`:

  1. Renders every public page to HTML (src/entry-server.jsx) and writes it to
     dist/<path>.html (served at /<path>) with that page's own <title>, description,
     canonical, robots, Open Graph and Twitter tags and structured data. The
     browser app then starts on top, exactly as before; crawlers and link
     previews that do not run JavaScript get the full page.
  2. Writes dist/404.html, served with a real 404 status for unknown URLs.
  3. Generates dist/sitemap.xml from the same page list: indexable pages only,
     with lastmod taken from the last commit that changed each page's files,
     so dates move only when content does.

  To add a page: add its route in src/routes.jsx and an entry in PAGES below.
  The build stops if a route is missing from PAGES, if a page renders without
  its own <h1>, or if two pages render the same content, so the sitemap and
  the HTML crawlers receive always match the live routes.
*/
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createServer } from "vite";

const ORIGIN = "https://www.kycreatives.com";
const DIST = path.resolve("dist");

// Public pages, the files their content comes from (for lastmod), and their
// sitemap hints. Pages that render noindex are left out of the sitemap.
const PAGES = [
  { path: "/", files: ["src/pages/Home.jsx", "src/pages/home", "src/data/projects.js", "src/data/services.js"], priority: "1.0", changefreq: "weekly" },
  { path: "/services/website-development", files: ["src/pages/services/WebAppsWebsites.jsx", "src/data/services.js", "src/components/service"], priority: "0.9", changefreq: "monthly" },
  { path: "/services/ecommerce-development", files: ["src/pages/services/D2C.jsx", "src/data/services.js", "src/components/service"], priority: "0.9", changefreq: "monthly" },
  { path: "/services/mobile-app-development", files: ["src/pages/services/MobileApps.jsx", "src/data/services.js", "src/components/service"], priority: "0.9", changefreq: "monthly" },
  { path: "/services/custom-software-development", files: ["src/pages/services/Portals.jsx", "src/data/services.js", "src/components/service"], priority: "0.9", changefreq: "monthly" },
  { path: "/portfolio", files: ["src/pages/Portfolio.jsx", "src/data/projects.js"], priority: "0.8", changefreq: "monthly" },
  { path: "/portfolio/apps", files: ["src/pages/Apps.jsx", "src/data/apps.js"], priority: "0.7", changefreq: "monthly" },
  { path: "/about", files: ["src/pages/About.jsx"], priority: "0.7", changefreq: "monthly" },
  { path: "/contact", files: ["src/pages/Contact.jsx"], priority: "0.8", changefreq: "yearly" },
  { path: "/partners", files: ["src/pages/Partners.jsx", "src/data/partners-program.js"], priority: "0.6", changefreq: "monthly" },
  { path: "/services/marketing", files: ["src/pages/services/Marketing.jsx"] },
  { path: "/services/design-graphics", files: ["src/pages/services/DesignGraphics.jsx"] },
  { path: "/privacy-policy", files: ["src/pages/PrivacyPolicy.jsx"], priority: "0.2", changefreq: "yearly" },
  { path: "/terms-and-conditions", files: ["src/pages/TermsAndConditions.jsx"], priority: "0.2", changefreq: "yearly" },
  { path: "/refunds-and-cancellation", files: ["src/pages/RefundsAndCancellation.jsx"], priority: "0.2", changefreq: "yearly" },
];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Sets the content of one <meta> (by name or property) in the template. */
function setMetaTag(html, key, name, value) {
  const re = new RegExp(`(<meta\\s+${key}="${name}"\\s+content=")[^"]*(")`, "s");
  const multi = new RegExp(`(<meta\\s+${key}="${name}"\\s+content=")[\\s\\S]*?("\\s*/>)`);
  if (re.test(html)) return html.replace(re, `$1${esc(value)}$2`);
  if (multi.test(html)) return html.replace(multi, `$1${esc(value)}$2`);
  return html.replace("</head>", `    <meta ${key}="${name}" content="${esc(value)}" />\n  </head>`);
}

function pageHtml(template, { html, head }) {
  const m = head.meta;
  let out = template;
  if (m) {
    out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(m.title)}</title>`);
    out = out.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${esc(m.canonical)}" />`);
    if (m.description) out = setMetaTag(out, "name", "description", m.description);
    out = setMetaTag(out, "name", "robots", m.robots);
    out = setMetaTag(out, "property", "og:url", m.canonical);
    out = setMetaTag(out, "property", "og:title", m.ogTitle);
    if (m.ogDescription) out = setMetaTag(out, "property", "og:description", m.ogDescription);
    out = setMetaTag(out, "property", "og:image", m.ogImage);
    out = setMetaTag(out, "property", "og:image:alt", m.ogImageAlt);
    out = setMetaTag(out, "name", "twitter:title", m.ogTitle);
    if (m.ogDescription) out = setMetaTag(out, "name", "twitter:description", m.ogDescription);
    out = setMetaTag(out, "name", "twitter:image", m.ogImage);
  }
  // page structured data; the app replaces these when it starts
  const ld = head.jsonld.map((j) => `    <script type="application/ld+json" data-page data-prerendered>${j.replace(/</g, "\\u003c")}</script>`).join("\n");
  if (ld) out = out.replace("</head>", `${ld}\n  </head>`);
  return out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

function lastmod(files) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}

function write(rel, content) {
  const file = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

const template = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
if (!template.includes('<div id="root"></div>')) {
  throw new Error("dist/index.html is not the fresh Vite shell (it was already pre-rendered). Run the full `npm run build`.");
}

// Every real page route must be listed above, so a new page can never be
// missing from the pre-rendered HTML or the sitemap. Redirect routes
// (<Navigate>) and the catch-all are skipped.
const routeSrc = fs.readFileSync(path.resolve("src/routes.jsx"), "utf8");
const routePaths = [...routeSrc.matchAll(/\{\s*path:\s*"([^"]+)",\s*element:\s*<P\./g)].map((m) => m[1]).filter((p) => p !== "*");
const missing = routePaths.filter((p) => !PAGES.some((page) => page.path === p));
if (missing.length) throw new Error(`Add these routes to PAGES in scripts/prerender.mjs: ${missing.join(", ")}`);
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const sitemap = [];
try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

  const seen = new Map();
  // the home page is written last, because its file is also the template
  const order = [...PAGES.filter((p) => p.path !== "/"), ...PAGES.filter((p) => p.path === "/")];
  for (const page of order) {
    const result = await render(page.path);
    if (!/<h1[\s>]/.test(result.html)) throw new Error(`${page.path} rendered without an <h1>`);
    const main = result.html.match(/<main[\s\S]*<\/main>/)?.[0] ?? result.html;
    if (seen.has(main)) throw new Error(`${page.path} rendered the same content as ${seen.get(main)}`);
    seen.set(main, page.path);
    // about.html etc.; the host serves them at /about (cleanUrls in vercel.json)
    const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
    write(file, pageHtml(template, result));
    const indexable = result.head.meta && !result.head.meta.noindex;
    if (indexable) sitemap.push({ ...page, lastmod: lastmod(page.files) });
    console.log(`prerendered ${page.path}${indexable ? "" : " (noindex)"}`);
  }

  // the not-found page, served by the host with a 404 status
  // no canonical on the not-found page: it is not a URL of its own
  write("404.html", pageHtml(template, await render("/404")).replace(/\s*<link rel="canonical" href="[^"]*" \/>/, ""));
  console.log("prerendered 404.html");
} finally {
  await vite.close();
}

const rank = (p) => PAGES.findIndex((x) => x.path === p.path);
sitemap.sort((a, b) => rank(a) - rank(b));
const urls = sitemap
  .map((p) =>
    [
      "  <url>",
      `    <loc>${ORIGIN}${p.path}</loc>`,
      p.lastmod ? `    <lastmod>${p.lastmod}</lastmod>` : null,
      p.changefreq ? `    <changefreq>${p.changefreq}</changefreq>` : null,
      p.priority ? `    <priority>${p.priority}</priority>` : null,
      "  </url>",
    ]
      .filter(Boolean)
      .join("\n")
  )
  .join("\n");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
console.log(`sitemap.xml: ${sitemap.length} URLs`);
