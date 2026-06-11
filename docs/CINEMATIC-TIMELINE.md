# Hero Browser Cinematic — Timeline Reference

`app/components/browser-demo.tsx` plays a scripted, looping film. This documents the beats so
future edits don't require reverse-engineering the `step()` chain.

## Beats (approximate, from loop start)

| t (s) | Phase | What happens |
|------:|-------------|--------------|
| 0.0 | `boot` | Browser open on a calm tasks page, one tab. Cursor idle right. |
| 1.5 | `zoomTabs` | Camera scales to 1.7 toward the tab strip (origin `0% 0%`). Cursor heads to `+`. |
| 3.0 | `newTab` | Click ripple on `+`; "New Tab" slides open (`animate-tab-open`); omnibox focused. |
| 3.95–5.6 | `newTab` | Cursor to omnibox, click, `youtube.com` typed at 125 ms/char with blinking caret. |
| 6.2 | — | Enter: loading bar, tab favicon becomes a spinner, reload becomes a stop (X), camera zooms back out wide. |
| 7.4 | `intercept` | **Before YouTube renders**, declarativeNetRequest redirects: omnibox shows the `chrome-extension://…/challenge/index.html?target=youtube.com` URL with a puzzle icon, tab relabels to "LeetMeow — Challenge" (the page's real `<title>`) with the mascot favicon, and the editor gate pops in (`animate-screen-pop`). The 10:00 challenge countdown starts ticking. |
| 8.5–22 | `code` | The extension's canonical **Python** Two Sum solution typed char-by-char (30–120 ms jitter). Includes the scripted typo `enumrate` → pause → 4 backspaces → `enumerate` (see `CODE_PROGRAM` in `cinematic/editor-gate.tsx`). |
| +0.7 | — | Cursor to the Run/Submit cluster. |
| +1.45 | `running` | Submit click; spinner; badge shows `···`; terminal prints the extension's real format — `[h:mm:ss] Submitting 8 test cases...` then 8 PASS lines (input + per-test ms) at 225 ms each. |
| +0.6 | `accepted` | Blank line, then `ACCEPTED  8/8 passed  24ms`; badge turns green `8/8`; the countdown freezes. |
| +1.6 | `confirm` | The real "Are you sure you want to continue?" gate (verbatim from the extension's `ConfirmEntryScreen`). |
| +2.45 | `through` | Cursor clicks the deliberately tiny "open youtube.com anyway" link. |
| +0.65 | `youtube` | Faithful minimal YouTube home renders; omnibox returns to `youtube.com`, tab relabels "YouTube". |
| +4.8 | — | Hold, then `runId++` restarts the loop. |

Full loop ≈ **36 s** (code typing dominates — intentionally slow per the design brief).

## Mechanics

- **Director**: one `useEffect` keyed on `runId`; `step(ms, fn)` accumulates absolute timeouts.
  All timers cleared on unmount/loop.
- **Camera**: wrapper `transform: scale()` + `transformOrigin`, 0.95 s cubic-bezier transition.
- **Cursor**: absolutely-positioned SVG tweened via `transition: left/top 0.7s`; clicks render a
  one-shot `animate-ripple` keyed by `clickKey`.
- **Typing**: `buildFrames()` flattens `CODE_PROGRAM` (type / back / pause ops) into
  `{text, delay}` frames; the editor is a `<pre>` with the partial-token-safe highlighter in
  `cinematic/syntax.tsx` — not CodeMirror, so it's fully deterministic.
- **Reduced motion**: `prefers-reduced-motion` short-circuits the director and renders a static
  mid-film frame (gate open, code complete); the cursor is hidden and all keyframes are disabled
  in `globals.css`.

## Cursor coordinate map (percent of component, lg layout)

| Target | x% | y% |
|--------|----|----|
| `+` new-tab button (zoomed) | 20 | 4.5 |
| Omnibox | 45 | 10 |
| Submit button (gate top bar) | 51 | 17 |
| Editor body | 64 | 56 |
| "open youtube.com anyway" | 50 | 76 |

If the browser chrome layout changes (tab widths, toolbar height), re-shoot with a Playwright
script against `next dev` and re-tune these — see `docs/REDESIGN-PLAN.md`.
