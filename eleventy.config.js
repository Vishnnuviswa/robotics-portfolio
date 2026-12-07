// Eleventy config for the robotics portfolio.
// Base path and origin come from the environment so the same source works at
//   https://<user>.github.io/<repo>/   (PATH_PREFIX=/<repo>/)
// or at the root of a custom domain  (PATH_PREFIX=/).
const rawPrefix = process.env.PATH_PREFIX ?? "/robotics-portfolio/";
const pathPrefix = "/" + rawPrefix.replace(/^\/+|\/+$/g, "") + (rawPrefix.replace(/^\/+|\/+$/g, "") ? "/" : "");
const origin = (process.env.SITE_ORIGIN ?? "https://USERNAME.github.io").replace(/\/+$/, "");

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/img": "img", "src/media": "media", "src/favicon.svg": "favicon.svg" });

  // Published posts only: anything with `draft: true` is dropped here and gets no page (see src/posts/posts.11tydata.js).
  eleventyConfig.addCollection("posts", (api) =>
    api
      .getFilteredByGlob("src/posts/*.md")
      .filter((p) => !p.data.draft)
      .sort((a, b) => b.date - a.date)
  );

  eleventyConfig.addFilter("dateHuman", (d) => {
    const x = new Date(d);
    return `${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("dateLong", (d) => {
    const x = new Date(d);
    return `${DAYS[x.getUTCDay()]} ${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("dateIso", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("dateRfc822", (d) => new Date(d).toUTCString());
  eleventyConfig.addFilter("xmlEscape", esc);
  // Absolute URL for a site-relative path like "/build-log/x/" or "/img/a.jpg"
  eleventyConfig.addFilter("absUrl", (p) => typeof p !== "string" ? "" : origin + pathPrefix.replace(/\/$/, "") + (p.startsWith("/") ? p : "/" + p));
  eleventyConfig.addFilter("newest", (items) => (items.length ? items[0].date : new Date()));

  // {% figure "file.jpg", "alt text", "caption" %}  (file lives in src/img/)
  eleventyConfig.addShortcode("figure", (file, alt, caption) => {
    const src = pathPrefix.replace(/\/$/, "") + "/img/" + file;
    return `<figure><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async" width="750" height="1000"><figcaption>${esc(caption)}</figcaption></figure>`;
  });
  eleventyConfig.addShortcode("figureWide", (file, alt, caption) => {
    const src = pathPrefix.replace(/\/$/, "") + "/img/" + file;
    return `<figure class="wide"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async" width="1000" height="733"><figcaption>${esc(caption)}</figcaption></figure>`;
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix,
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
