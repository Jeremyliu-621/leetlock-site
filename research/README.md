# Research — SEO & AEO for the LeetMeow site

This folder is the shared brain for growing the LeetMeow marketing site through
search and AI answer engines. It exists so that **any future Claude session (or
human) can pick up the strategy without re-deriving it.**

If you are an agent starting a content/SEO task here: **read `05-implementation-log.md`
first** — it tells you what already shipped and what's still open.

## Files

| File | What it holds |
|------|---------------|
| [`01-seo-fundamentals.md`](01-seo-fundamentals.md) | Technical + on-page SEO for this static Next.js site. The checklist. |
| [`02-aeo-answer-engine-optimization.md`](02-aeo-answer-engine-optimization.md) | How to get cited by ChatGPT / Perplexity / Google AI Overviews. |
| [`03-structured-data-schema.md`](03-structured-data-schema.md) | The exact JSON-LD schemas we use and why. Includes the May 2026 FAQ change. |
| [`04-keyword-and-content-strategy.md`](04-keyword-and-content-strategy.md) | Keyword map, competitor landscape, and the blog topic backlog. |
| [`05-implementation-log.md`](05-implementation-log.md) | What we've actually shipped on the site, dated. Update this as you go. |

## The one-paragraph strategy

LeetMeow sits at the intersection of two search markets: **focus / anti-procrastination
tools** (big, crowded — Freedom, Cold Turkey, StayFocusd) and **coding-interview
practice** (LeetCode, NeetCode). Our wedge is the mechanic itself — *you earn
distraction time by solving a problem* — which nobody else owns. We don't try to
out-rank "best website blocker" head-on; we win the long-tail where the two
markets overlap ("website blocker for programmers", "make myself study before
youtube", "stop procrastinating on leetcode") and we structure every page so an
answer engine can lift our explanation verbatim.

## Ground rules (so we don't drift)

- **One H1 per page, written as the thing a person would search.**
- **Lead every section with the answer**, then explain. (Helps humans skim and AEO extract.)
- **Everything stays honest.** The site's whole pitch is "no tracking, runs locally."
  Don't publish growth-hacky claims we can't stand behind — it poisons E-E-A-T.
- **Static export only.** No server. Schema is inlined JSON-LD; no runtime SEO tricks.
- **The brand is `LeetMeow`** (one word, capital L, capital M).

## Sources this folder is built from (June 2026)

- Frase — [Answer Engine Optimization: Complete AEO Guide 2026](https://www.frase.io/blog/what-is-answer-engine-optimization-the-complete-guide-to-getting-cited-by-ai)
- HubSpot — [AEO best practices](https://blog.hubspot.com/marketing/answer-engine-optimization-best-practices)
- CXL — [AEO: The comprehensive guide for 2026](https://cxl.com/blog/answer-engine-optimization-aeo-the-comprehensive-guide/)
- Alev Digital — [FAQ Structured Data in 2026: What Still Works Now](https://alevdigital.com/blog/faq-structured-data-2026/)
- SEO Score Tools — [Schema Markup Guide: Structured Data for SEO & AI (2026)](https://seoscore.tools/blog/schema-markup-guide/)
- HubSpot — [Blog SEO](https://blog.hubspot.com/marketing/blog-search-engine-optimization)
- DigitalZen — [Best website blockers for productivity](https://www.digitalzen.app/blog/best-website-blocker-for-productivity/)
