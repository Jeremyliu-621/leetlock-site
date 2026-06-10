# LeetMeow Site — Visual-First Redesign

**Branch:** `feat/visual-cinematic-redesign`
**Goal:** Make the landing page *visual-first* — more "stuff", as little text as possible — while keeping
the warm hand-drawn Paper theme (charcoal `#3d3d3d` ink on cream `#fbfaf6`). Recreate real portions of the
`/leet` Chrome extension as faithfully as possible, then animate them.

## Source of truth
The extension lives at `C:\Users\jerem\code2026\personal-projects\leet`. Screens recreated:
- **Blocked / "Locked" interstitial** — `src/pages/blocked/Blocked.tsx`
- **Challenge editor** (problem panel + CodeMirror + terminal) — `src/pages/challenge/components/*`
- **"Are you sure?" confirmation gate** — `Challenge.tsx` → `ConfirmEntryScreen` (lines 511-603)
- Theme tokens `--ll-*` — mirrored into `app/globals.css` (`.ll-editor`)

Real copy is preserved verbatim where it appears (e.g. "Are you sure you want to continue?",
"open youtube.com anyway", "Locked", "youtube.com is blocked. Earn timed access by solving the next challenge.").

## The build

### 1. Hero Browser Cinematic  — `app/components/browser-demo.tsx`  (the centerpiece)
A scripted, looping, autoplaying film inside a realistic **browser window** (warm-themed Chrome).
Timeline phases (state machine driven by a timed sequence; respects `prefers-reduced-motion`):

1. `boot`      — browser open on a calm start page, one tab.
2. `zoom-tabs` — camera scales toward the tab strip.
3. `new-tab`   — fake cursor clicks the `+`, a fresh tab animates open.
4. `type-url`  — omnibox types `youtube.com` slowly (per-char), blinking caret.
5. `go`        — Enter pressed, omnibox shows loading, camera zooms back out.
6. `intercept` — **before YouTube renders** the LeetMeow challenge editor pops in (the real gate replica).
7. `code`      — solution to Two Sum is typed slowly, *with a typo that gets corrected*, then completed.
8. `submit`    — Submit pressed → running spinner → tests stream → **ACCEPTED** (all pass).
9. `confirm`   — the real "Are you sure you want to continue?" gate (oversized No / Keep practicing,
                  tiny "open youtube.com anyway").
10. `through`  — cursor clicks the tiny link.
11. `youtube`  — a faithful, minimal YouTube home renders inside the browser.
12. hold, then loop back to `boot`.

Implementation notes:
- A **fake cursor** (SVG pointer) is tweened between targets; clicks show a ripple.
- The editor's typing is *scripted* (not real CodeMirror) so it's fully controllable — uses the same
  syntax palette + caret as the real editor.
- Camera = a wrapper `transform: scale()/translate()` with transitions.
- Reduced motion → no autoplay; render a clean static frame of the `intercept` editor.

### 2. Minimal "Locked" recreation — `app/components/locked-screen.tsx`  (the calm counterpart)
A pixel-faithful recreation of the extension's **Locked** interstitial, animated *minimally*: the mascot
breathes (subtle scale), copy fades up once on scroll, the unlock pill ticks. Spare on purpose — mirrors
the extension's "calm, no nagging" design.

### 3. Page assembly — `app/page.tsx`
Order: Nav → Hero(min text + **Browser Cinematic**) → How it works (existing graphics) →
**Locked recreation** → playable editor ("your turn", existing `Challenge`) → CTA → Footer.
Trim hero/CTA copy to the minimum.

### 4. Privacy page — `app/privacy/page.tsx`
Already strong; make it *visual-first*: hero "stays on your device" badge, an at-a-glance card grid
(stored on device / never collected / AI is opt-in), a permissions table with icons. Keep all the
substantive legal text — privacy pages must be thorough.

## Constraints / theme rules
- Keep warm Paper palette + `.sketch` hand-drawn borders + `tilt-*` imperfections.
- Minimal body text; let the recreated product surfaces carry the message.
- All animation `motion-safe:` gated; static fallback for reduced motion.
- No new heavy deps — pure React + Tailwind + CSS keyframes.

## Done = 
`next build` passes, page autoplays the cinematic cleanly, Locked + privacy land, theme intact.
