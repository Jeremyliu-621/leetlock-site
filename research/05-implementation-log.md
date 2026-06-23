# 05 — Implementation log

**Read this first.** It's the running record of what SEO/AEO work has actually
shipped on the site and what's still open. Update it whenever you change anything
in this area. Dates are absolute.

## Shipped

### 2026-06-14 — Initial SEO/AEO foundation + blog launch

**Structured data (JSON-LD)**
- Added `app/components/json-ld.tsx` — server component that inlines a
  `<script type="application/ld+json">` into the static HTML.
- Added `app/lib/site.ts` — single source of truth for `SITE_URL`, `GITHUB_URL`,
  the canonical `ENTITY_SENTENCE`, the `FEATURE_LIST`, and reusable schema objects
  (`Organization`, `WebSite`, `SoftwareApplication`, `faqSchema()`, `graph()`).
- Homepage now emits a `@graph` with `Organization` + `WebSite` +
  `SoftwareApplication` + `FAQPage`. Verified present in `out/index.html`.
- Each blog post emits `Organization` + `BlogPosting` + `BreadcrumbList`.
  Blog index emits `Blog`. Verified in the exported HTML.

**Homepage (`app/page.tsx`)**
- New **Features** section (`app/components/features.tsx`) — 6 sketch cards
  surfacing the real extension features as keyword-rich copy.
- New **FAQ** section (`app/components/faq.tsx`) — native `<details>`/`<summary>`,
  6 answer-first Q&As. Source data in `app/lib/faqs.ts`, shared with the schema so
  marked-up content always matches what's visible.
- Section order: Hero → How it works → Features → Calm → Your turn → FAQ → CTA.

**Blog (new `/blog` cluster)**
- `app/blog/posts.ts` — JSX-free metadata registry (slug, title, description,
  lead, date, readingTime, tag, keywords, related). Imported by the index,
  the `[slug]` route, the sitemap, and schema.
- `app/blog/_content.tsx` — the 5 article bodies, keyed by slug.
- `app/blog/[slug]/page.tsx` — static route (`generateStaticParams`,
  `force-static`, async `params` per Next 15), per-post metadata + canonical +
  `og:type=article`.
- `app/blog/page.tsx` — index, newest-first, featured + grid.
- `app/components/blog-article.tsx` — shared shell: breadcrumb, header, answer-first
  lead, prose body, product CTA, related links, post schema.
- Prose styling: extended `.legal` rules in `globals.css` to also cover `.prose`
  (+ `ol` and `blockquote`).

**5 posts live** (see `04-keyword-and-content-strategy.md` for the rationale):
`earn-your-screen-time`, `do-website-blockers-work`, `how-to-stop-doomscrolling`,
`daily-leetcode-habit`, `best-website-blocker-for-programmers`.

**Plumbing**
- `app/sitemap.ts` — now imports `POSTS` and lists `/blog` + every post with
  `lastModified`. **When you add a post, this updates automatically** (it maps over
  `POSTS`) — you do NOT need to edit the sitemap by hand. Just add to `posts.ts`.
- Nav + footer now link to `/blog`.

**Verification done**
- `npm run build` passes (lint + types + static export, 14 routes).
- Confirmed JSON-LD, canonicals, and `og:type` are in the *static* exported HTML.
- Confirmed the homepage Features/FAQ copy and sitemap entries are present.

## Open / not yet done

- [ ] **Validate schema in the live tools** — paste `out/index.html` and a post's
      JSON-LD into <https://validator.schema.org> and Google's Rich Results Test.
      (Structurally correct in build; external validation not yet run.)
- [ ] **Per-post OG images** — currently all posts fall back to `/og.png`. Custom
      images would lift CTR from social + AI surfaces.
- [ ] **Real `aggregateRating`** on `SoftwareApplication` once there's a genuine
      Chrome Web Store rating to cite. Do NOT fabricate one (file 03).
- [ ] **Custom domain** — if/when one lands, change `SITE_URL` in `app/lib/site.ts`
      and `BASE` in `sitemap.ts`/`robots.ts`.
- [ ] **Write the backlog posts** in `04-keyword-and-content-strategy.md` (2–3/mo).
      To add one: append to `POSTS` in `posts.ts` + add a body to `_content.tsx`.
      Everything else (index card, route, sitemap, schema) is automatic.
- [ ] **AEO spot-checks** — periodically ask ChatGPT/Perplexity/Google the target
      questions from file 04 and log whether LeetMeow surfaces (we have no analytics).

## How to add a new blog post (the 2-file recipe)

1. Append a `PostMeta` object to `POSTS` in `app/blog/posts.ts` (pick a stable
   slug, write an answer-first `lead`, set `date`, choose 2 `related` slugs).
2. Add a body component to `app/blog/_content.tsx` and register it in `POST_BODIES`
   under the same slug. Follow the answer-first template in `02-…md`.
3. `npm run build` — the route, index card, sitemap entry, and schema all generate
   from the registry. Done.
