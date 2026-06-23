# 01 — SEO fundamentals for this site

Scope: what "doing SEO right" means for a **static, no-tracking, single-product
Next.js App Router site** exported with `output: 'export'`. No server, no
analytics, no cookies — that constrains the toolbox and we lean into it.

## Why our constraints are actually an SEO advantage

- **Static export = fast.** Core Web Vitals (LCP, CLS, INP) are a ranking input.
  A pre-rendered HTML page on a CDN starts ahead. Don't regress this by shipping
  heavy client JS into the critical path — keep the interactive editor below the
  fold and `dynamic()`-loaded (already true for CodeMirror).
- **No cookie banner, no consent wall.** Crawlers and AI fetchers see the full
  page immediately. "Everything runs locally, no tracking" is also a trust /
  E-E-A-T story we should say out loud on the page.

## On-page checklist (apply to every route)

1. **One `<h1>`**, phrased like a search query or a clear claim. The homepage H1
   is visual ("Earn your distractions") — that's fine for brand, but the
   *content* around it must carry the literal keywords (Chrome extension, website
   blocker, coding problems, focus).
2. **`title` ≤ ~60 chars, `description` ~150 chars**, both set via the route's
   `metadata` export. Put the primary keyword and, where natural, the *question*
   the page answers in the title.
3. **Heading hierarchy is real** — `h2`/`h3` describe sections; don't skip levels.
   Screen readers and extractors both walk it.
4. **Descriptive link text.** "View source", "Get LeetMeow" — never "click here".
5. **Every meaningful image has alt text**; decorative ones get `alt=""` (already
   the convention in this repo).
6. **Internal links.** Blog posts link to the homepage and to each other; the
   homepage links to the blog. This spreads crawl equity and keeps people on-site.
7. **Canonical URLs.** `metadataBase` is set in `app/layout.tsx`. For each route,
   Next emits a canonical from the route path; keep slugs stable once published.

## Technical SEO that must stay green

- **`app/sitemap.ts`** — every indexable route must be listed. When you add a blog
  post, add it here (and update `lastModified`). This is easy to forget; the
  implementation log calls it out.
- **`app/robots.ts`** — currently `allow: '/'` with the sitemap URL. Keep AI
  crawlers allowed (GPTBot, PerplexityBot, Google-Extended, ClaudeBot). We *want*
  to be ingested — being quoted by an answer engine is the goal, not a threat.
- **OpenGraph + Twitter cards** — set globally in `layout.tsx`, overridable per
  route. Blog posts should set their own `openGraph.type = 'article'`, title,
  description, and ideally a per-post OG image (fallback to `/og.png` is fine v1).
- **`metadataBase`** is `https://leetmeow.vercel.app`. If a custom domain ever
  lands, change it in one place (`layout.tsx`, `sitemap.ts`, `robots.ts`).

## Things NOT to do (they'd break the site's promise or static export)

- No analytics scripts, no GTM, no heat-mapping. The privacy page promises none.
- No keyword stuffing. Modern ranking and AEO both punish it; write for a human.
- No `next/image` optimization server (we're `unoptimized: true`). Ship right-sized
  static assets instead.

## How to verify a change

- `npm run build` must succeed and emit the route into `out/`.
- Eyeball the generated HTML in `out/<route>/index.html` — the meta tags and the
  JSON-LD `<script type="application/ld+json">` should be present in the *static*
  HTML (not injected only at runtime), or crawlers that don't run JS miss them.
- Paste the JSON-LD into <https://validator.schema.org> and Google's Rich Results
  Test before considering a schema change done.

See [`03-structured-data-schema.md`](03-structured-data-schema.md) for the schema
details and [`02-aeo-answer-engine-optimization.md`](02-aeo-answer-engine-optimization.md)
for the answer-engine layer that sits on top of all this.
