'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorGate, CODE_PROGRAM, type GatePhase } from './cinematic/editor-gate';
import { YouTubeHome } from './cinematic/youtube-home';

// ────────────────────────────────────────────────────────────────────────────
// The hero "film": a warm-themed browser window that, on a loop, opens a new
// tab, navigates to youtube.com — and gets intercepted by the real LeetMeow
// challenge gate. The solution is typed (with a corrected typo), submitted, all
// tests pass, the "Are you sure?" gate appears, and only then does YouTube load.
// Everything is scripted; nothing here is interactive.
// ────────────────────────────────────────────────────────────────────────────

type Phase =
  | 'boot'
  | 'zoomTabs'
  | 'newTab'
  | 'intercept'
  | 'code'
  | 'running'
  | 'accepted'
  | 'confirm'
  | 'through'
  | 'youtube';

type TabKind = 'page' | 'newtab' | 'locked' | 'youtube';
interface Tab {
  id: string;
  label: string;
  kind: TabKind;
  active: boolean;
  opening?: boolean;
}

const INITIAL_TABS: Tab[] = [{ id: 'a', label: 'Today — Tasks', kind: 'page', active: true }];

interface Frame {
  text: string;
  d: number;
}

function buildFrames(): Frame[] {
  const frames: Frame[] = [];
  let cur = '';
  for (const op of CODE_PROGRAM) {
    if (op.t === 'type') {
      for (const ch of op.s) {
        cur += ch;
        const d = ch === '\n' ? 120 : ch === ' ' ? 64 : 30 + Math.random() * 70;
        frames.push({ text: cur, d });
      }
    } else if (op.t === 'back') {
      for (let i = 0; i < op.n; i++) {
        cur = cur.slice(0, -1);
        frames.push({ text: cur, d: 88 });
      }
    } else {
      frames.push({ text: cur, d: op.d ?? 200 });
    }
  }
  return frames;
}

function usePrefersReducedMotion(): boolean {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(mq.matches);
    const on = () => setReduce(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduce;
}

// ── Favicon per tab kind ────────────────────────────────────────────────────
function Favicon({ kind, loading }: { kind: TabKind; loading?: boolean }) {
  if (loading) {
    // Chrome swaps the favicon for a spinner while the navigation is in flight.
    return (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0 motion-safe:animate-spin text-[var(--ll-muted)]"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === 'youtube') {
    return (
      <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[3px] bg-[#ff0033]">
        <svg width="7" height="7" viewBox="0 0 16 16" fill="#fff" aria-hidden="true">
          <path d="M5 3.5 12 8l-7 4.5z" />
        </svg>
      </span>
    );
  }
  if (kind === 'locked') {
    return (
      <span
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0"
        style={{
          backgroundColor: 'var(--ink)',
          WebkitMaskImage: 'url(/brand/leetmeow.png)',
          maskImage: 'url(/brand/leetmeow.png)',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'center',
          maskPosition: 'center',
        }}
      />
    );
  }
  if (kind === 'newtab') {
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#a39d94" strokeWidth="2" className="shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
      </svg>
    );
  }
  return <span className="h-3 w-3 shrink-0 rounded-[3px] bg-[#7aa2c4]" aria-hidden="true" />;
}

// ── Calm "before" page and a blank new tab ──────────────────────────────────
function StartPage() {
  return (
    <div className="flex h-full flex-col bg-white px-8 py-7">
      <div className="mb-5 h-5 w-32 rounded-full bg-[#e8e2d6]" />
      <div className="space-y-2.5">
        {[true, true, false, false, false].map((done, i) => (
          <div key={i} className="flex items-center gap-3 rounded-lg border border-[#efe9dd] px-3.5 py-2.5">
            <span className={`grid h-4 w-4 place-items-center rounded-full border ${done ? 'border-[#4a7c59] bg-[#4a7c59]' : 'border-[#cfc7ba]'}`}>
              {done && (
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" aria-hidden="true">
                  <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className={`h-2.5 rounded-full ${done ? 'bg-[#e4ded2]' : 'bg-[#d8d0c2]'}`} style={{ width: `${55 - i * 6}%` }} />
          </div>
        ))}
      </div>
    </div>
  );
}

function NewTabPage({ loading }: { loading: boolean }) {
  return (
    <div className="flex h-full flex-col items-center justify-center bg-white px-8">
      <div className={`flex flex-col items-center transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <div className="mb-6 flex items-end gap-1 text-[34px] font-extrabold tracking-tight text-[#cfc7ba]">
          <span className="h-9 w-9 rounded-full bg-[#e8a87c]" />
          <span className="h-9 w-9 rounded-full bg-[#9bbf9b]" />
          <span className="h-9 w-9 rounded-full bg-[#b3a0d6]" />
          <span className="h-9 w-9 rounded-full bg-[#e89b94]" />
        </div>
        <div className="flex h-11 w-full max-w-md items-center gap-3 rounded-full border border-[#e4ded2] bg-[#faf8f3] px-5 shadow-sm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#a39d94" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3-3" strokeLinecap="round" />
          </svg>
          <span className="h-2.5 w-40 rounded-full bg-[#ece6da]" />
        </div>
        <div className="mt-7 flex gap-4">
          {['#e8a87c', '#9bbf9b', '#b3a0d6', '#7aa2c4', '#d6bf73'].map((c) => (
            <span key={c} className="h-9 w-9 rounded-full" style={{ background: c, opacity: 0.55 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Fake cursor ─────────────────────────────────────────────────────────────
function Cursor({ x, y, clickKey }: { x: number; y: number; clickKey: number }) {
  return (
    <div
      className="pointer-events-none absolute z-40 transition-[left,top] duration-700 ease-[cubic-bezier(.4,0,.2,1)]"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      {clickKey > 0 && (
        <span
          key={clickKey}
          className="animate-ripple absolute -left-2 -top-2 h-6 w-6 rounded-full bg-[#3d3d3d]"
          aria-hidden="true"
        />
      )}
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]" aria-hidden="true">
        <path d="M5 3l14 7-6 1.6L9.6 18z" fill="#fbfaf6" stroke="#2c2a28" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

const URL_TEXT = 'youtube.com';
// What the omnibox really shows after declarativeNetRequest redirects the
// navigation to the extension's challenge page.
const GATE_URL = 'chrome-extension://kbpnfcdeplhjbmagfkomdnlpjcheafbi/src/pages/challenge/index.html?target=youtube.com';
// The challenge page's real <title> in /leet.
const GATE_TAB_LABEL = 'LeetMeow — Challenge';
const CHALLENGE_SECONDS = 600; // the extension's 10:00 default time limit

export function BrowserDemo() {
  const reduce = usePrefersReducedMotion();
  const frames = useMemo(buildFrames, []);
  const fullCode = frames[frames.length - 1]?.text ?? '';

  const [runId, setRunId] = useState(0);
  const [phase, setPhase] = useState<Phase>('boot');
  const [camera, setCamera] = useState<'wide' | 'tabs'>('wide');
  const [tabs, setTabs] = useState<Tab[]>(INITIAL_TABS);
  const [url, setUrl] = useState('todoist · today');
  const [urlLoading, setUrlLoading] = useState(false);
  const [code, setCode] = useState('');
  const [revealed, setRevealed] = useState(0);
  const [cursor, setCursor] = useState({ x: 86, y: 52 });
  const [clickKey, setClickKey] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(CHALLENGE_SECONDS);

  // Patch the film's second tab (id 'b') — relabels as it navigates.
  const patchTab = (changes: Partial<Tab>) =>
    setTabs((prev) => prev.map((tb) => (tb.id === 'b' ? { ...tb, ...changes } : tb)));

  // The gate's countdown — ticks while the challenge is open, freezes the
  // moment the submission is accepted, exactly like the extension's timer.
  useEffect(() => {
    if (reduce) return;
    if (phase !== 'intercept' && phase !== 'code' && phase !== 'running') return;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(s - 1, 0)), 1000);
    return () => clearInterval(id);
  }, [phase, reduce]);

  useEffect(() => {
    if (reduce) {
      // Static, representative frame — no autoplay.
      setPhase('code');
      setCamera('wide');
      setTabs([{ id: 'a', label: 'Today — Tasks', kind: 'page', active: false }, { id: 'b', label: GATE_TAB_LABEL, kind: 'locked', active: true }]);
      setUrl(GATE_URL);
      setCode(fullCode);
      setSecondsLeft(578);
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 0;
    const step = (ms: number, fn: () => void) => {
      t += ms;
      const id = setTimeout(() => {
        if (!cancelled) fn();
      }, t);
      timers.push(id);
    };
    const click = () => setClickKey((k) => k + 1);

    // reset
    step(0, () => {
      setPhase('boot');
      setCamera('wide');
      setTabs(INITIAL_TABS);
      setUrl('todoist · today');
      setUrlLoading(false);
      setCode('');
      setRevealed(0);
      setCursor({ x: 86, y: 52 });
      setSecondsLeft(CHALLENGE_SECONDS);
    });

    // zoom toward the tab strip
    step(1500, () => {
      setPhase('zoomTabs');
      setCamera('tabs');
      setCursor({ x: 20, y: 4.5 });
    });

    // click "+" → a new tab slides open
    step(1500, () => {
      click();
      setPhase('newTab');
      setTabs((prev) => [
        ...prev.map((tb) => ({ ...tb, active: false })),
        { id: 'b', label: 'New Tab', kind: 'newtab', active: true, opening: true },
      ]);
      setUrl('');
    });

    // move to the omnibox, then type the URL
    step(950, () => setCursor({ x: 45, y: 10 }));
    step(750, () => click());
    for (let k = 1; k <= URL_TEXT.length; k++) {
      step(125, () => setUrl(URL_TEXT.slice(0, k)));
    }

    // Enter → loading → zoom back out. The tab shows the destination host
    // while the navigation is in flight, like real Chrome.
    step(620, () => {
      setUrlLoading(true);
      setCamera('wide');
      setCursor({ x: 72, y: 40 });
      patchTab({ label: 'youtube.com' });
    });

    // …but before YouTube can render, declarativeNetRequest redirects the
    // navigation to the extension's challenge page — omnibox and tab title
    // change to the gate's, like a real redirect.
    step(1150, () => {
      setUrlLoading(false);
      setPhase('intercept');
      setUrl(GATE_URL);
      patchTab({ label: GATE_TAB_LABEL, kind: 'locked' });
    });

    // type the solution (with a corrected typo, baked into the frames)
    step(1150, () => {
      setPhase('code');
      setCursor({ x: 64, y: 56 });
    });
    for (const f of frames) {
      step(f.d, () => setCode(f.text));
    }

    // move to Submit and press it
    step(700, () => setCursor({ x: 51, y: 17 }));
    step(750, () => {
      click();
      setPhase('running');
    });

    // stream the eight passing tests
    for (let i = 1; i <= 8; i++) {
      step(225, () => setRevealed(i));
    }

    step(600, () => setPhase('accepted'));

    // the "Are you sure?" gate
    step(1600, () => setPhase('confirm'));
    step(1500, () => setCursor({ x: 50, y: 76 }));
    step(950, () => {
      click();
      setPhase('through');
    });

    // YouTube finally renders — the gate navigates back to the earned site
    step(650, () => {
      setPhase('youtube');
      setUrl(URL_TEXT);
      patchTab({ label: 'YouTube', kind: 'youtube' });
      setCursor({ x: 80, y: 60 });
    });

    // hold, then loop
    step(4800, () => setRunId((r) => r + 1));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runId, reduce]);

  const gatePhase: GatePhase | null =
    phase === 'intercept' || phase === 'code' || phase === 'running' || phase === 'accepted' || phase === 'confirm' || phase === 'through'
      ? phase
      : null;

  const cameraStyle =
    camera === 'tabs'
      ? { transform: 'scale(1.7)', transformOrigin: '0% 0%' }
      : { transform: 'scale(1)', transformOrigin: '50% 0%' };

  return (
    <div
      role="img"
      aria-label="Animated demo: a browser tries to open youtube.com, but LeetMeow intercepts it with a coding challenge. After the solution passes all tests, a confirmation screen asks 'Are you sure you want to continue?' before YouTube loads."
      className="ll-editor overflow-hidden rounded-2xl border-2 border-[#3d3d3d] bg-[var(--ll-bg)] shadow-[0_30px_80px_-32px_rgba(61,61,61,0.45)]"
    >
      <div
        aria-hidden="true"
        className="relative will-change-transform"
        style={{ ...cameraStyle, transition: 'transform 0.95s cubic-bezier(0.65,0,0.35,1)' }}
      >
        {/* ── Tab strip ── */}
        <div className="flex items-end gap-1 bg-[var(--ll-surface-2)] px-2.5 pt-2">
          <div className="mr-2 flex items-center gap-1.5 pb-2 pl-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#e0796b]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#e6b65c]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7fae74]" />
          </div>
          {tabs.map((tb) => (
            <div
              key={tb.id}
              className={`flex h-8 min-w-0 items-center gap-2 overflow-hidden rounded-t-lg px-3 ${
                tb.opening ? 'animate-tab-open' : ''
              } ${
                tb.active
                  ? 'bg-[var(--ll-surface)] text-[var(--ll-text)]'
                  : 'bg-[color:rgba(255,255,255,0.4)] text-[var(--ll-muted)]'
              }`}
              style={{ maxWidth: 190 }}
            >
              <Favicon kind={tb.kind} loading={urlLoading && tb.active} />
              <span className="truncate text-[12px] font-medium">{tb.label}</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="ml-0.5 shrink-0 opacity-50" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </div>
          ))}
          {/* Scenery, not a control — the fake cursor does the "clicking". */}
          <span
            aria-hidden="true"
            className="mb-1 ml-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full text-[var(--ll-muted)]"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </span>
        </div>

        {/* ── Toolbar ── */}
        <div className="relative flex items-center gap-2.5 border-b border-[var(--ll-border)] bg-[var(--ll-surface)] px-3 py-2">
          <div className="flex items-center gap-0.5 text-[var(--ll-faint)]">
            {[
              'M15 18l-6-6 6-6', // back
              'M9 18l6-6-6-6', // forward
            ].map((d, i) => (
              <span key={i} className={`grid h-7 w-7 place-items-center rounded-full ${i === 1 ? 'opacity-40' : ''}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d={d} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            ))}
            <span className="grid h-7 w-7 place-items-center rounded-full">
              {urlLoading ? (
                // Chrome swaps reload for a stop (X) while a page is loading.
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 12a9 9 0 1 1-2.6-6.4M21 4v5h-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </div>
          {/* omnibox */}
          <div className="flex h-8 flex-1 items-center gap-2 rounded-full border border-[var(--ll-border)] bg-[var(--ll-bg)] px-4">
            {url.startsWith('chrome-extension://') ? (
              // Extension pages get a puzzle piece, not a padlock.
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="shrink-0 text-[var(--ll-faint)]" aria-hidden="true">
                <path d="M10 4a2 2 0 1 1 4 0v1h3a1 1 0 0 1 1 1v3h-1a2 2 0 1 0 0 4h1v3a1 1 0 0 1-1 1h-3v-1a2 2 0 1 0-4 0v1H7a1 1 0 0 1-1-1v-3H5a2 2 0 1 1 0-4h1V6a1 1 0 0 1 1-1h3V4Z" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className="shrink-0 text-[var(--ll-faint)]" aria-hidden="true">
                <rect x="3.5" y="7.3" width="9" height="6" rx="1.2" />
                <path d="M5.6 7.3V5.1a2.4 2.4 0 0 1 4.7-.6" strokeLinecap="round" />
              </svg>
            )}
            <span className="min-w-0 flex-1 truncate ll-mono text-[12px] text-[var(--ll-text)]">
              {url || <span className="text-[var(--ll-faint)]">Search or type a URL</span>}
              {phase === 'newTab' && !urlLoading && (
                <span className="caret-blink ml-px inline-block h-[1em] w-[1.5px] translate-y-[2px] bg-[var(--ll-text)]" />
              )}
            </span>
          </div>
          <span className="h-6 w-6 rounded-full bg-gradient-to-br from-[#f3d9b1] to-[#e8a87c]" aria-hidden="true" />
          {/* loading bar */}
          {urlLoading && (
            <span className="absolute inset-x-0 bottom-0 h-[2px] overflow-hidden">
              <span className="animate-omni-load block h-full w-1/3 bg-[var(--ll-accent)]" />
            </span>
          )}
        </div>

        {/* ── Viewport ── */}
        <div className="relative h-[520px] overflow-hidden bg-white lg:h-[560px]">
          {(phase === 'boot' || phase === 'zoomTabs') && <StartPage />}
          {phase === 'newTab' && <NewTabPage loading={urlLoading} />}
          {gatePhase && <EditorGate phase={gatePhase} code={code} revealed={revealed} secondsLeft={secondsLeft} />}
          {phase === 'youtube' && (
            <div className="h-full animate-screen-pop">
              <YouTubeHome />
            </div>
          )}
        </div>

        {!reduce && <Cursor x={cursor.x} y={cursor.y} clickKey={clickKey} />}
      </div>
    </div>
  );
}
