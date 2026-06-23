# 03 — Structured data (JSON-LD schema)

We implement schema as **JSON-LD** in a `<script type="application/ld+json">`
inlined into the static HTML (Google's recommended format; easiest to maintain).
The helper lives at `app/components/json-ld.tsx`; each page composes the schema
objects it needs.

> **Validate before shipping any schema change:** paste the rendered JSON into
> <https://validator.schema.org> and Google's Rich Results Test. Confirm it's in
> the *static* `out/**/index.html`, not only injected at runtime.

## What we use on which page

| Page | Schema | Purpose |
|------|--------|---------|
| Homepage `/` | `SoftwareApplication`, `WebSite`, `Organization`, `FAQPage` | Define the product as an entity; enable a sitelinks/search understanding; answer-extract the FAQ. |
| Blog index `/blog` | `Blog`, `BreadcrumbList` | Mark the hub; breadcrumb trail. |
| Blog post `/blog/<slug>` | `BlogPosting` (`Article` subtype), `BreadcrumbList` | Author, dates, headline, publisher → article eligibility + AEO trust. |
| Privacy / Terms | (none needed) | Legal pages; schema adds no value. |

## SoftwareApplication (homepage)

The product entity. Key properties we set:

- `name`: "LeetMeow"
- `applicationCategory`: "BrowserApplication" (also reasonable: "ProductivityApplication")
- `operatingSystem`: "Chrome" (browser extension)
- `description`: the canonical one-liner (keep identical to meta description / entity sentence)
- `offers`: `price: "0"`, `priceCurrency: "USD"` — it's free
- `featureList`: the bullet list (website blocking, in-browser editor, 10+ themes,
  DSA + debugging questions, curated lists, AI hints, streaks, local-only) — this is
  literally the extension copy, and it doubles as keyword-rich, machine-readable features.
- `isAccessibleForFree: true`
- Optionally `url`, `softwareVersion`, `aggregateRating` — **only add a rating when
  we have a real one** (e.g. from the Chrome Web Store). Never fabricate review counts.

## WebSite + Organization

- `WebSite`: `name`, `url`. (We could add `potentialAction` SearchAction later if we
  build on-site search — not now.)
- `Organization` / brand: `name: "LeetMeow"`, `url`, `logo` (`/brand/leetmeow.png`).
  Gives engines a consistent publisher entity to attach articles to.

## BlogPosting (each article)

Properties that matter, per 2026 guidance:

- `headline` (≤ 110 chars), `description`
- `datePublished`, `dateModified` (ISO 8601) — freshness is a trust signal; bump
  `dateModified` when you edit.
- `author`: a `Person` (or `Organization`) — gives the byline.
- `publisher`: `Organization` with `logo`.
- `image`: per-post OG image if available, else `/og.png`.
- `mainEntityOfPage`: the canonical URL.
- `keywords`: a few, honest.

## FAQPage — read this before adding it

**Important (May 7, 2026):** Google **no longer shows FAQ rich results** in regular
search. So `FAQPage` schema will **not** earn you the expandable-question snippet
anymore.

We still use it, deliberately, because:
- AI answer engines parse it to extract clean Q→A pairs (pure AEO value).
- It costs nothing and the FAQ content is genuinely on the page for humans.

Rules: only mark up FAQs that are **visibly on the page**; keep answers short; do
**not** dump 100 generic questions to game it (that's the anti-pattern Google
called out). A focused 4–6 question FAQ on the homepage is right.

## Anti-patterns (don't)

- Marking up content that isn't visible on the page → manual-action risk.
- Fake `aggregateRating` / `review` → trust killer, possible penalty.
- Mismatched names/descriptions across pages → muddies the entity model. Keep the
  one-liner identical everywhere.

## Implementation pointer

`app/components/json-ld.tsx` exports a tiny `<JsonLd data={…} />` server component
(`dangerouslySetInnerHTML` with `JSON.stringify`). Schema objects are plain JS
objects defined near where they're used. See file 05 for what's wired up.
