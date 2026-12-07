// Applies to every Markdown file in src/posts/.
// `draft: true` in a post's front matter => no page, not in the listing, not in the feed or sitemap.
export default {
  layout: "post.njk",
  tags: ["post"],
  eleventyComputed: {
    permalink: (data) => (data.draft ? false : `/build-log/${data.page.fileSlug}/`),
    eleventyExcludeFromCollections: (data) => Boolean(data.draft),
  },
};
