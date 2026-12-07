# Vishnnu's robotics notes

A small static site: a home page, the **Rocky (Desk Buddy)** project page, the **Sesame** build page and a daily **build log**.
Built with [Eleventy](https://www.11ty.dev/) (v3) and plain Markdown. No analytics, no tracking, no forms, no fonts or scripts from other sites.

```
src/
  index.njk, desk-buddy.njk, sesame.njk, build-log.njk, 404.njk   pages
  posts/                                                           one Markdown file per day  <-- add posts here
  _includes/ (base, page, post layouts)   css/style.css   img/   favicon.svg
  feed.njk, sitemap.njk, robots.njk                               RSS 2.0, sitemap.xml, robots.txt
  _data/site.js                                                   site title, description, author
drafts/                    unpublished posts (never built)
scripts/check.mjs          post-build checks (links, images, feed, sitemap, drafts)
.github/workflows/deploy.yml   builds and deploys to GitHub Pages on every push to main
eleventy.config.js         base path and origin come from env vars (below)
```

## Run it locally

```bash
npm install
npm start                 # live preview at http://localhost:8080/robotics-portfolio/
npm run build             # writes _site/
npm run check             # verifies links, images, feed, sitemap, drafts (run after build)
```

## Add a new daily post

1. Create `src/posts/YYYY-MM-DD-short-title.md`. The date prefix keeps files in order. The rest of the name becomes the URL,
   so `2026-12-08-first-servo-test.md` is published at `/build-log/first-servo-test/`.
2. Start it with this front matter, then write the post in Markdown:

   ```markdown
   ---
   title: "First servo moves"
   date: 2026-12-08
   description: "One sentence, about 120 to 160 characters. Used in the list, the RSS feed and search results."
   draft: false
   ---
   Write the post here. Short paragraphs, first person.

   {% figure "sesame-first-servo.jpg", "Describe the photo for screen readers", "Caption shown under the photo." %}
   ```
3. Photos: save a resized copy in `src/img/` (about 1000 px on the long edge, under 300 KB, **EXIF/GPS stripped**; Pillow does this in
   one line: `Image.open(p).convert("RGB").save(out, quality=82)`). Portrait photos use `{% figure %}` (750x1000);
   landscape ones use `{% figureWide %}`. Never include a photo that shows a Wi-Fi password, an API key or a serial-monitor screenshot with secrets.
4. Preview with `npm start`, then `git add . && git commit -m "Post: first servo moves" && git push`. The site redeploys in about a minute.

Only write a post on a day something actually happened. No progress, no post.

### Drafts

* `draft: true` in a post's front matter means it is **excluded from the build**: no page, no listing entry, no RSS item, no sitemap entry.
* The routine that drafts posts can also save them in `drafts/` (outside `src/`, never built).
  Publish only after Vishnnu says OK: move the file to `src/posts/` (or flip `draft` to `false`), commit and push.

## Base path and site address

The site must know where it lives so links work at `https://<user>.github.io/<repo>/`.

| Variable | Default | Meaning |
| --- | --- | --- |
| `PATH_PREFIX` | `/robotics-portfolio/` | `/<repo>/` for a project site, `/` for a `<user>.github.io` repo or custom domain |
| `SITE_ORIGIN` | `https://USERNAME.github.io` | Used for canonical links, Open Graph tags, sitemap and RSS |

The GitHub Actions workflow sets both automatically from GitHub Pages, so renaming the repo needs no code change.
Locally: `PATH_PREFIX=/my-repo/ SITE_ORIGIN=https://myname.github.io npm run build`.
(Local builds use the placeholder `USERNAME.github.io` in absolute URLs. That is fine for previewing.)

## Deploy to GitHub Pages (first time)

You need the [GitHub CLI](https://cli.github.com/) signed in (`gh auth login`). From this folder:

```bash
gh repo create robotics-portfolio --public --source=. --remote=origin --push
```

(The local branch is called `main`. Use `--private` only if your plan supports Pages on private repos.)
Then switch Pages to build from Actions, once:

```bash
gh api -X POST repos/{owner}/robotics-portfolio/pages -f build_type=workflow
```

or in the browser: repo **Settings, Pages, Build and deployment, Source: GitHub Actions**.
Re-run the workflow if the first push finished before Pages was enabled: `gh workflow run deploy.yml`.
The site appears at `https://<your-user>.github.io/robotics-portfolio/`. Every later `git push` redeploys it.

## Credits

Sesame is an open-source robot by [Dorian Todd](https://www.doriantodd.com/):
[dorianborian/sesame-robot](https://github.com/dorianborian/sesame-robot), Apache-2.0. This site is not affiliated with the author.
Photos and text are Vishnnu's own.
