# leetmeow-site

Marketing website for [LeetMeow](https://github.com/Jeremyliu-621/leet) — a Chrome extension that gates distracting sites behind coding-interview problems.

Built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS. Configured for static export (`output: 'export'`).

## What's on the page

The site is visual-first: recreated portions of the actual extension carry the story.

- **Hero browser cinematic** (`app/components/browser-demo.tsx`) — a looping scripted film: a browser opens a new tab, types `youtube.com`, and is intercepted by a faithful replica of the LeetMeow challenge gate; the solution is typed (typo included), submitted, and the real "Are you sure?" screen appears before YouTube loads. Beats documented in [`docs/CINEMATIC-TIMELINE.md`](docs/CINEMATIC-TIMELINE.md).
- **Locked screen** (`app/components/cinematic/locked-screen.tsx`) — pixel-faithful, minimally animated recreation of the extension's blocked interstitial.
- **Playable editor** (`app/components/challenge.tsx`) — a real CodeMirror editor with the extension's UI; visitors can solve problems from the extension's bank in the page (⌘/Ctrl+Enter to run). Visitor code executes in a throwaway Web Worker with a timeout, so an accidental infinite loop can't freeze the page.
- **Privacy page** (`app/privacy/page.tsx`) — visual at-a-glance cards + data-flow diagram, full policy retained.
- **Feature + FAQ sections** (`app/components/features.tsx`, `faq.tsx`) — keyword-rich, answer-first copy on the homepage, backed by JSON-LD (`SoftwareApplication` + `FAQPage`).
- **Blog** (`app/blog/`) — a focus / anti-procrastination / coding-practice content cluster for SEO & AEO. Posts are a 2-file recipe: metadata in `posts.ts`, body in `_content.tsx` (the route, index card, sitemap entry, and `BlogPosting` schema all generate from the registry).

Design intent and constraints: [`docs/REDESIGN-PLAN.md`](docs/REDESIGN-PLAN.md). The extension UI source of truth lives in the [leet repo](https://github.com/Jeremyliu-621/leet) (`src/pages/`).

## SEO / AEO

The growth strategy, keyword map, schema reference, and a running implementation
log live in [`research/`](research/) — **start with [`research/05-implementation-log.md`](research/05-implementation-log.md)** before doing any SEO/content work.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
# Static output written to out/
```

## Extension repo

https://github.com/Jeremyliu-621/leet
