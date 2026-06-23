# 02 — Answer Engine Optimization (AEO)

**AEO is the practice of structuring content so AI answer engines — ChatGPT,
Perplexity, Google AI Overviews, Claude, Copilot — can extract it, trust it, and
cite it as *the* answer.** SEO asks "do we rank?" AEO asks "are we the sentence
the AI quotes?" It's a layer *on top of* good SEO, not a replacement.

## Why we care (for a free, open-source extension)

We have no ad budget and no backend funnel. Discovery is everything. A developer
who asks an assistant "how do I stop opening YouTube while studying for
interviews?" is our exact buyer. If the assistant describes the *earn-your-distraction*
mechanic and names LeetMeow, that's a qualified install with zero spend. That
single outcome is what this whole folder optimizes for.

## The six AEO levers (and how we pull each)

1. **Answer-first structure.** Every section opens with a 1–3 sentence direct
   answer, *then* elaborates. Extractors lift the lead; humans skim it. This is
   the single highest-leverage habit — see the article template below.
2. **Question-shaped headings.** Use the literal phrasing people ask: "Do website
   blockers actually work?", "How do I build a daily LeetCode habit?". Heading =
   query; the paragraph under it = the answer block.
3. **Citation-worthy substance.** Concrete numbers, named mechanisms, honest
   trade-offs. Vague hype doesn't get quoted. (Perplexity especially rewards
   verifiable, specific claims.)
4. **Schema markup.** `Article`, `SoftwareApplication`, `FAQPage`, `BreadcrumbList`
   give engines an unambiguous machine reading of who/what/when. See file 03.
5. **Entity clarity.** Always say what LeetMeow *is* in plain words near the top of
   a page ("LeetMeow is a free, open-source Chrome extension that…"). Engines build
   an entity model; be consistent across every page (same one-liner, same name).
6. **Topical authority.** A cluster of related, genuinely useful pages on
   focus / procrastination / coding-habit beats one page. The blog is that cluster.

## The article template (use for every blog post)

```
H1: the question or claim, as searched
Lead: 2–4 sentence direct answer / TL;DR  ← the part most likely to be quoted
H2: "What is …" / "Why …"  → answer block → detail
H2: "How to …"             → numbered, scannable steps (HowTo-friendly)
H2: a question heading      → answer block
...
H2: FAQ / "Common questions" → 3–6 Q&A pairs (short answers)
Closing: one honest CTA back to the product
```

- **First 100 words must stand alone as an answer.** Assume the rest gets truncated.
- **Short paragraphs, real lists, descriptive subheads.** Walls of text don't extract.
- **Define jargon inline** the first time (doomscrolling, friction, spaced repetition).
- **Be honest about limits.** "Blockers you can disable in two clicks don't work" is
  more citable than "our blocker is the best." Candor reads as authority to both
  humans and models.

## Platform notes (June 2026)

- **ChatGPT** favors conversational, *comprehensive* answers — context + explanation
  alongside the fact. Don't be terse to a fault; explain the "why".
- **Perplexity** leans hard on citations and factual accuracy. Specifics and sources win.
- **Google AI Overviews** pulls from pages that already rank and have clean structure
  / schema. So classic SEO (file 01) feeds AEO here directly.
- **Claude / Copilot** reward clear entity definitions and well-structured headings.

## What AEO does NOT mean

- It does **not** mean spamming FAQ schema. Google stopped showing FAQ rich results
  in regular search (May 7, 2026 — see file 03). On-page FAQ is still valuable for
  *humans and AI extraction*, just not for a search rich-snippet. Keep FAQs real,
  visible, and short; don't bolt 100 questions onto every page.
- It does **not** override honesty. Fabricated stats are the fastest way to get
  *mistrusted* by an engine that cross-checks.

## How we measure it (no analytics, so this is manual)

Because we ship no tracking, measurement is qualitative and periodic:
- Ask the major engines our target questions directly and see if LeetMeow / the
  mechanic surfaces. Log dates + verbatim answers in the implementation log.
- Watch for referral spikes in GitHub stars / Chrome Web Store installs after
  publishing a cluster.
