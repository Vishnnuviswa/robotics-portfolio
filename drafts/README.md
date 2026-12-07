# drafts/

Unpublished posts. Eleventy only reads `src/`, so **nothing in this folder is built or published**.

A drafting routine (or you) saves a post here as `YYYY-MM-DD-short-title.md`, using the same front matter as a normal post
(see the top-level README). To publish after review: move the file into `src/posts/`, check `draft: false`, commit and push.

If you would rather keep a draft *inside* `src/posts/`, set `draft: true` in its front matter. It is then skipped from the
pages, the build-log list, the RSS feed and the sitemap.
