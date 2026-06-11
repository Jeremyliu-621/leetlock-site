'use client';

import { memo, useEffect, useRef } from 'react';
import { highlight } from './syntax';

export type GatePhase = 'intercept' | 'code' | 'running' | 'accepted' | 'confirm' | 'through';

// The eight Two Sum cases (3 visible + 5 hidden), streamed one-by-one on
// submit. Inputs and per-test durations mirror what the extension's judge
// prints (see /leet TerminalPanel.tsx buildEntries).
const TESTS = [
  { input: '[2,7,11,15], 9', ms: 4 },
  { input: '[3,2,4], 6', ms: 2 },
  { input: '[3,3], 6', ms: 1 },
  { input: '[1,5,3,2], 4', ms: 2 },
  { input: '[0,4,3,0], 0', ms: 1 },
  { input: '[-1,-2,-3,-4,-5], -8', ms: 3 },
  { input: '[1,2,3,4,5], 9', ms: 2 },
  { input: '[2,5,5,11], 10', ms: 1 },
] as const;
const TOTAL_MS = TESTS.reduce((s, t) => s + t.ms, 0) + 5; // + judge overhead

function Ear({ className = '' }: { className?: string }) {
  return (
    <svg width="20" height="16" viewBox="0 0 20 16" className={`fill-[var(--ll-surface-2)] stroke-[var(--ll-border-strong)] ${className}`} aria-hidden="true">
      <path d="M3 14.5 C4.5 8 6.5 3.5 9 2 C11.5 4 14 9 16 14.5 Z" strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="h-3.5 w-3.5 motion-safe:animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" strokeOpacity="0.25" />
      <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

const SKETCH: React.CSSProperties = { borderRadius: '12px 6px 14px 8px / 8px 14px 6px 12px' };

function RunActions({ running }: { running: boolean }) {
  return (
    <div className="relative inline-flex">
      <Ear className="absolute -top-1.5 left-0 z-0 origin-bottom -rotate-45" />
      <Ear className="absolute -top-1.5 right-0 z-0 origin-bottom rotate-45" />
      <div style={SKETCH} className="relative z-10 inline-flex items-center overflow-hidden border border-[var(--ll-border-strong)] bg-[var(--ll-surface-2)] shadow-sm">
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 text-[12px] font-medium text-[var(--ll-text)]">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M5 3.4a.7.7 0 0 1 1.06-.6l6.5 4.0a.7.7 0 0 1 0 1.2l-6.5 4.0A.7.7 0 0 1 5 11.6V3.4Z" />
          </svg>
          Run
        </span>
        <span className="h-5 w-px bg-[var(--ll-border-strong)]" aria-hidden="true" />
        <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-[12px] font-semibold ${running ? 'bg-[var(--ll-surface)]' : ''} text-[var(--ll-success)]`}>
          {running ? (
            <Spinner />
          ) : (
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 13a3.2 3.2 0 0 1-.4-6.37A3.8 3.8 0 0 1 11.3 5.4 2.8 2.8 0 0 1 11.5 13H5Z" />
              <path d="M8 13.2V7.4" />
              <path d="M6.1 9.1 8 7.1l1.9 2" />
            </svg>
          )}
          {running ? 'Submitting' : 'Submit'}
        </span>
      </div>
    </div>
  );
}

function formatCountdown(secs: number): string {
  const m = Math.floor(Math.max(secs, 0) / 60);
  const s = Math.max(secs, 0) % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

// Static apart from the once-a-second countdown and the running flag — memoized
// so the ~230 per-keystroke renders during the typing beat don't reconcile it.
const TopBar = memo(function TopBar({ running, secondsLeft }: { running: boolean; secondsLeft: number }) {
  return (
    <header className="relative flex h-11 shrink-0 items-center justify-between px-5">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
        <RunActions running={running} />
      </div>
      <span
        role="img"
        aria-label="LeetMeow"
        className="hidden h-6 w-[84px] select-none sm:inline-block"
        style={{
          backgroundColor: 'var(--ll-text)',
          WebkitMaskImage: 'url(/brand/leetmeowtextright.png)',
          maskImage: 'url(/brand/leetmeowtextright.png)',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskPosition: 'left center',
          maskPosition: 'left center',
          WebkitMaskSize: 'contain',
          maskSize: 'contain',
        }}
      />
      <div className="flex items-center gap-2">
        <div className="hidden items-center gap-1.5 rounded-md border border-[var(--ll-border)] px-2.5 py-1 lg:flex">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" className="text-[var(--ll-muted)]" aria-hidden="true">
            <rect x="3.5" y="7.3" width="9" height="6" rx="1.2" />
            <path d="M5.6 7.3V5.1a2.4 2.4 0 0 1 4.7-.6" strokeLinecap="round" />
          </svg>
          <span className="ll-mono text-sm font-medium text-[var(--ll-muted)] tabular-nums">10m</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-[var(--ll-border)] px-3 py-1">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[var(--ll-faint)]">
            <line x1="10" x2="14" y1="2" y2="2" />
            <line x1="12" x2="15" y1="14" y2="11" />
            <circle cx="12" cy="14" r="8" />
          </svg>
          <span className="ll-mono text-sm font-bold text-[var(--ll-muted)] tabular-nums">{formatCountdown(secondsLeft)}</span>
        </div>
      </div>
    </header>
  );
});

const ProblemPanel = memo(function ProblemPanel() {
  return (
    <div className="scrollbar-thin flex h-full flex-col overflow-y-auto">
      <div className="px-5 pb-8 pt-5">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-base font-semibold leading-snug text-[var(--ll-text)]">Two Sum</h1>
          <span
            style={{ borderRadius: '16px 10px 18px 12px / 12px 18px 10px 16px' }}
            className="inline-block border-[1.5px] border-[var(--ll-text)] px-2.5 py-0.5 ll-mono text-[10px] uppercase tracking-widest text-[var(--ll-text)]"
          >
            easy
          </span>
        </div>
        <div className="-mx-5 mt-4 mb-5 h-px bg-[var(--ll-border)]" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-[var(--ll-text)]">
          Given an array of integers{' '}
          <code className="rounded-sm bg-[var(--ll-surface-2)] px-1 py-0.5 ll-mono text-[0.85em]">nums</code> and an
          integer{' '}
          <code className="rounded-sm bg-[var(--ll-surface-2)] px-1 py-0.5 ll-mono text-[0.85em]">target</code>, return
          the <strong className="font-semibold">indices</strong> of the two numbers that add up to{' '}
          <code className="rounded-sm bg-[var(--ll-surface-2)] px-1 py-0.5 ll-mono text-[0.85em]">target</code>.
        </p>
        <div className="mt-5">
          <h2 className="mb-3 text-sm font-bold text-[var(--ll-text)]">Example</h2>
          <div className="space-y-1.5 border-l-2 border-[var(--ll-border)] pl-3.5 text-sm">
            <p>
              <span className="font-semibold text-[var(--ll-text)]">Input: </span>
              <code className="ll-mono text-[var(--ll-muted)]">nums = [2,7,11,15], target = 9</code>
            </p>
            <p>
              <span className="font-semibold text-[var(--ll-text)]">Output: </span>
              <code className="ll-mono text-[var(--ll-muted)]">[0,1]</code>
            </p>
          </div>
        </div>
        <div className="mt-5">
          <h2 className="mb-2.5 ll-mono text-[10px] uppercase tracking-widest text-[var(--ll-faint)]">Constraints</h2>
          <ul className="space-y-1.5">
            {['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', 'Exactly one valid answer.'].map((c) => (
              <li key={c} className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ll-border-strong)]" aria-hidden="true" />
                <span className="ll-mono text-xs leading-relaxed text-[var(--ll-muted)]">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
});

function Editor({ code, caret }: { code: string; caret: boolean }) {
  const lineCount = Math.max(code.split('\n').length, 11);
  return (
    <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-[var(--ll-border)] bg-[var(--ll-surface)]">
      <div className="flex shrink-0 items-center justify-between border-b border-[var(--ll-border)] px-3 py-1.5">
        <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[var(--ll-text)]">
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-[var(--ll-brand)]">
            <path d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Code
        </span>
        {/* The extension's JS/Py language <select>, frozen on Python for the film. */}
        <span className="inline-flex items-center gap-1.5 rounded-md border border-[var(--ll-border)] bg-[var(--ll-surface-2)] px-2.5 py-1 text-[11px] font-medium text-[var(--ll-text)]">
          Python
          <svg width="8" height="8" viewBox="0 0 12 12" fill="none" className="text-[var(--ll-muted)]" aria-hidden="true">
            <path d="M2 4.5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
      <div className="flex min-h-0 flex-1 overflow-hidden">
        <div className="select-none px-2 py-3 text-right ll-mono text-[13px] leading-[1.65] text-[#c4bdb1]">
          {Array.from({ length: lineCount }, (_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="flex-1 overflow-hidden whitespace-pre px-2 py-3 ll-mono text-[13px] leading-[1.65] text-[#3a352e]">
          {highlight(code)}
          {caret && <span className="caret-blink ml-px inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-[#3d3d3d] align-baseline" />}
        </pre>
      </div>
    </section>
  );
}

function Terminal({ phase, revealed }: { phase: GatePhase; revealed: number }) {
  const accepted = phase === 'accepted' || phase === 'confirm' || phase === 'through';
  const running = phase === 'running';
  const total = TESTS.length;
  const showOutput = running || accepted;

  // Stamp the wall-clock time once, when the submit starts — the extension's
  // terminal prefixes the system line with it. Cleared for the next loop.
  const timeRef = useRef<string | null>(null);
  if (showOutput && timeRef.current === null) {
    timeRef.current = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }
  useEffect(() => {
    if (phase === 'intercept') timeRef.current = null;
  }, [phase]);

  // Follow the output as it streams, like a real terminal.
  const bodyRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [revealed, accepted]);

  return (
    <section className="flex shrink-0 flex-col overflow-hidden rounded-xl border border-[var(--ll-border)] bg-[var(--ll-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--ll-border)] bg-[var(--ll-surface)]">
        <div className="flex">
          <span className="border-b-2 border-[var(--ll-accent)] px-3 py-1.5 ll-mono text-[10px] uppercase tracking-widest text-[var(--ll-text)]">
            Terminal
          </span>
          <span className="flex items-center gap-1.5 px-3 py-1.5 ll-mono text-[10px] uppercase tracking-widest text-[var(--ll-faint)]">
            Test Results
            {running && (
              <span className="tabular-nums motion-safe:animate-pulse">···</span>
            )}
            {accepted && (
              <span className="tabular-nums text-[var(--ll-success)]">{total}/{total}</span>
            )}
          </span>
        </div>
        {/* The extension's copy/clear micro-controls. */}
        <div className="mr-1 flex items-center gap-0.5">
          {showOutput && (
            <span className="px-2 py-1 ll-mono text-[9px] uppercase tracking-wider text-[var(--ll-faint)]">copy</span>
          )}
          <span className="px-2 py-1 ll-mono text-[9px] uppercase tracking-wider text-[var(--ll-faint)]">clear</span>
        </div>
      </div>
      <div ref={bodyRef} className="scrollbar-thin h-[120px] overflow-y-auto bg-[var(--ll-surface)] px-3 py-2.5 ll-mono text-xs leading-relaxed sm:h-[168px]">
        {!showOutput ? (
          <div className="text-[var(--ll-faint)]">
            <span className="mr-1">$</span> Run your code to see output here
          </div>
        ) : (
          <div className="space-y-1">
            <div className="text-[var(--ll-faint)]">
              [{timeRef.current}] Submitting {total} test cases...
            </div>
            {TESTS.slice(0, accepted ? total : revealed).map((t, i) => (
              <div key={i} className="animate-line-in">
                <span className="font-semibold text-[var(--ll-success)]">PASS</span>
                <span className="ml-2 text-[var(--ll-faint)]">Test {i + 1}</span>
                <span className="ml-2 text-[var(--ll-muted)]">({t.input})</span>
                <span className="ml-2 text-[var(--ll-faint)] tabular-nums">{t.ms}ms</span>
              </div>
            ))}
            {accepted && (
              <>
                <div aria-hidden="true">&nbsp;</div>
                <div className="py-1 font-bold text-[var(--ll-success)]">
                  ACCEPTED
                  <span className="ml-3 font-normal text-[var(--ll-muted)]">{total}/{total} passed</span>
                  <span className="ml-2 font-normal text-[var(--ll-faint)] tabular-nums">{TOTAL_MS}ms</span>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// The real post-solve gate, copy verbatim from the extension's ConfirmEntryScreen.
function ConfirmGate({ pressed }: { pressed: boolean }) {
  return (
    <div className="absolute inset-0 z-20 flex animate-screen-pop flex-col items-center justify-center gap-8 bg-[var(--ll-bg)] px-6 py-8 text-center">
      <div className="max-w-xl space-y-2.5">
        <p className="ll-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ll-success)]">Solved</p>
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--ll-text)] sm:text-[1.7rem]">
          Are you sure you want to continue?
        </h1>
        <p className="text-sm leading-relaxed text-[var(--ll-muted)]">
          You&apos;ve earned 10 minutes on <span className="ll-mono text-[var(--ll-text)]">youtube.com</span>.
        </p>
      </div>
      <div className="flex w-full max-w-2xl flex-col items-stretch gap-4 sm:flex-row sm:justify-center">
        <span className="flex-1 rounded-2xl border-2 border-[var(--ll-border)] bg-[var(--ll-surface)] px-10 py-8 text-2xl font-bold text-[var(--ll-text)] sm:text-[1.7rem]">
          No
        </span>
        <span className="flex-1 rounded-2xl border-2 border-[var(--ll-accent)] bg-[var(--ll-accent)] px-10 py-8 text-2xl font-bold text-[var(--ll-on-accent)] sm:text-[1.7rem]">
          Keep practicing
        </span>
      </div>
      <span
        className={`ll-mono text-[10px] underline underline-offset-2 transition-colors ${
          pressed ? 'text-[var(--ll-text)]' : 'text-[var(--ll-faint)]'
        }`}
      >
        open youtube.com anyway
      </span>
    </div>
  );
}

export function EditorGate({
  phase,
  code,
  revealed,
  secondsLeft,
}: {
  phase: GatePhase;
  code: string;
  revealed: number;
  secondsLeft: number;
}) {
  return (
    <div className="ll-editor relative h-full overflow-hidden bg-[var(--ll-bg)] text-[var(--ll-text)]">
      <div className="flex h-full flex-col">
        <TopBar running={phase === 'running'} secondsLeft={secondsLeft} />
        <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-1.5 pb-1.5 lg:flex-row lg:gap-0">
          <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--ll-border)] bg-[var(--ll-surface)] max-lg:max-h-[24%] lg:w-[40%]">
            <ProblemPanel />
          </div>
          <div className="hidden w-2 shrink-0 items-center justify-center lg:flex" aria-hidden="true">
            <div className="h-16 w-px rounded-full bg-[var(--ll-border)]" />
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden">
            <Editor code={code} caret={phase === 'code'} />
            <Terminal phase={phase} revealed={revealed} />
          </div>
        </div>
      </div>
      {(phase === 'confirm' || phase === 'through') && <ConfirmGate pressed={phase === 'through'} />}
    </div>
  );
}

// The scripted keystrokes for the extension's canonical Python Two Sum
// solution (starterCode.python in /leet's problem bank) — includes a real typo
// that gets caught and fixed, so the typing reads as human. Consumed by the
// director in browser-demo.tsx.
export const CODE_PROGRAM = [
  { t: 'type', s: 'def twoSum(nums, target):\n    seen = {}\n    for i, v in enumrate' },
  { t: 'pause', d: 420 }, // …squint…
  { t: 'back', n: 4 }, // enumrate → enum
  { t: 'type', s: 'erate(nums):\n        if target - v in seen:\n            ' },
  { t: 'pause', d: 260 },
  { t: 'type', s: 'return [seen[target - v], i]\n        seen[v] = i\n    return []' },
] as const;
