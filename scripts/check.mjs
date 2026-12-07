// Post-build sanity check: node scripts/check.mjs  (run after `npm run build`)
// Verifies internal links and images resolve under the configured base path,
// basic SEO tags exist, drafts are absent, and image sizes are sane.
import fs from "node:fs";
import path from "node:path";

const OUT = "_site";
const raw = process.env.PATH_PREFIX ?? "/robotics-portfolio/";
const clean = raw.replace(/^\/+|\/+$/g, "");
const prefix = clean ? "/" + clean : "";
let errors = 0;
const fail = (m) => { errors++; console.error("FAIL", m); };

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(OUT);
const htmls = files.filter((f) => f.endsWith(".html"));

function resolveLocal(urlPath) {
  let p = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  if (!p.startsWith(prefix + "/") && p !== prefix) return { bad: true };
  p = p.slice(prefix.length) || "/";
  let f = path.join(OUT, p);
  if (p.endsWith("/")) f = path.join(f, "index.html");
  return { file: f };
}

let linkCount = 0;
for (const f of htmls) {
  const html = fs.readFileSync(f, "utf8");
  for (const m of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|mailto:|#|data:)/.test(u)) {
      if (u.startsWith("http") && /USERNAME\.github\.io/.test(u) === false && u.startsWith("http://")) fail(`${f}: insecure link ${u}`);
      continue;
    }
    linkCount++;
    if (!u.startsWith("/")) { fail(`${f}: relative URL ${u} (use the url filter)`); continue; }
    const r = resolveLocal(u);
    if (r.bad) { fail(`${f}: ${u} does not start with base path ${prefix}/`); continue; }
    if (!fs.existsSync(r.file)) fail(`${f}: broken ${u} -> ${r.file}`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="[^"]+"/.test(m[0])) fail(`${f}: img without alt: ${m[0].slice(0, 80)}`);
  for (const tag of [/<title>[^<]+<\/title>/, /<meta name="description" content="[^"]{20,}"/, /<link rel="canonical"/, /property="og:title"/, /property="og:image"/, /<h1[ >]/, /<html lang=/])
    if (!tag.test(html)) fail(`${f}: missing ${tag}`);
}

// Images: size cap and no EXIF marker
for (const f of files.filter((x) => /\.(jpe?g|png)$/i.test(x))) {
  const size = fs.statSync(f).size;
  if (size > 300 * 1024) fail(`${f}: ${Math.round(size / 1024)} KB (> 300 KB)`);
  if (/\.jpe?g$/i.test(f)) {
    const b = fs.readFileSync(f);
    if (b.includes(Buffer.from("Exif\0\0"))) fail(`${f}: contains EXIF`);
  }
}

// Feed / sitemap / robots
const feed = fs.readFileSync(path.join(OUT, "feed.xml"), "utf8");
const sm = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const robots = fs.readFileSync(path.join(OUT, "robots.txt"), "utf8");
if (!feed.includes('<rss version="2.0"')) fail("feed.xml not RSS 2.0");
if (!/Sitemap: https?:\/\/\S+\/sitemap\.xml/.test(robots)) fail("robots.txt has no absolute Sitemap line");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const pages = htmls.filter((f) => !f.endsWith("404.html")).length;
if (locs.length !== pages) fail(`sitemap has ${locs.length} URLs, site has ${pages} pages`);
for (const l of locs) if (!l.includes(prefix + "/") && prefix) fail(`sitemap URL lacks base path: ${l}`);
const items = [...feed.matchAll(/<item>/g)].length;
const posts = htmls.filter((f) => f.includes(path.join(OUT, "build-log") + path.sep) && !f.endsWith(path.join("build-log", "index.html"))).length;
if (items !== posts) fail(`feed has ${items} items, site has ${posts} posts`);

// Drafts must not leak
for (const f of fs.readdirSync("src/posts").filter((x) => x.endsWith(".md"))) {
  const src = fs.readFileSync(path.join("src/posts", f), "utf8");
  if (/^draft:\s*true\s*$/m.test(src)) {
    const slug = f.replace(/^\d{4}-\d{2}-\d{2}-/, "").replace(/\.md$/, "");
    if (fs.existsSync(path.join(OUT, "build-log", slug))) fail(`draft leaked: ${f}`);
    if (feed.includes(`/build-log/${slug}/`) || sm.includes(`/build-log/${slug}/`)) fail(`draft in feed/sitemap: ${f}`);
  }
}

console.log(`checked ${htmls.length} pages, ${linkCount} internal links, ${locs.length} sitemap URLs, ${items} feed items, prefix "${prefix}/"`);
if (errors) { console.error(`${errors} problem(s)`); process.exit(1); }
console.log("OK");
