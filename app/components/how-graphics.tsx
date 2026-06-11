'use client';

import { useEffect, useState } from 'react';

// Mini, faithful slices of the real LeetMeow extension UI — built, not drawn —
// each scoped to the shipped Paper theme via `.ll-editor`. Used to illustrate
// the three "How it works" steps with the actual product surfaces.

// Warm, earthy syntax palette (Gruvbox-light inspired) matching the Paper cards.
const KW = '#9d0006';
const FN = '#8a5a0f';
const NUM = '#8f3f71';
const TX = '#3a352e';

/** A small enabled toggle, matching the extension's Toggle control. */
function MiniToggle({ on = true }: { on?: boolean }) {
  return (
    <span
      className={`relative inline-flex h-3.5 w-6 items-center rounded-full px-0.5 ${
        on ? 'bg-[var(--ll-accent)]' : 'border border-[var(--ll-border-strong)] bg-[var(--ll-surface-2)]'
      }`}
      aria-hidden="true"
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${on ? 'ml-auto bg-[var(--ll-on-accent)]' : 'bg-[var(--ll-border-strong)]'}`}
      />
    </span>
  );
}

/** Step 1 — the Blocked-sites rules table from Settings. */
export function BlockGraphic() {
  const rows = ['youtube.com', 'reddit.com', 'x.com'];
  return (
    <div
      role="img"
      aria-label="The blocked-sites rules table from LeetMeow's settings: youtube.com, reddit.com, and x.com, each toggled on"
      className="ll-editor ll-paper flex h-full flex-col rounded-lg border border-[var(--ll-border)] bg-[var(--ll-surface)] p-3 text-[var(--ll-text)]"
    >
      <div className="mb-2 ll-mono text-[8px] uppercase tracking-widest text-[var(--ll-muted)]">
        Blocked sites
      </div>
      <div className="divide-y divide-[var(--ll-border)] overflow-hidden rounded border border-[var(--ll-border)]">
        <div className="grid grid-cols-[1fr_auto] gap-2 bg-[var(--ll-surface-2)] px-2.5 py-1.5">
          <span className="ll-mono text-[8px] uppercase tracking-widest text-[var(--ll-muted)]">Pattern</span>
          <span className="ll-mono text-[8px] uppercase tracking-widest text-[var(--ll-muted)]">On</span>
        </div>
        {rows.map((r) => (
          <div key={r} className="grid grid-cols-[1fr_auto] items-center gap-2 px-2.5 py-[7px]">
            <span className="ll-mono text-[11px] text-[var(--ll-text)]">{r}</span>
            <MiniToggle on />
          </div>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-1.5 pt-2">
        <span className="flex-1 rounded border border-[var(--ll-border)] bg-[var(--ll-surface-2)] px-2 py-1 ll-mono text-[10px] text-[var(--ll-muted)]">
          e.g. twitter.com
        </span>
        <span className="rounded border border-[var(--ll-border)] px-2.5 py-1 ll-mono text-[10px] text-[var(--ll-muted)]">
          add
        </span>
      </div>
    </div>
  );
}

/** Step 2 — a compact editor window with in-progress code + Run/Submit. */
export function SolveGraphic() {
  const lines: React.ReactNode[] = [
    <>
      <span style={{ color: KW }}>function</span> <span style={{ color: FN }}>twoSum</span>
      <span style={{ color: TX }}>(nums, target) {'{'}</span>
    </>,
    <>
      {'  '}
      <span style={{ color: KW }}>const</span> seen = <span style={{ color: KW }}>new</span>{' '}
      <span style={{ color: FN }}>Map</span>();
    </>,
    <>
      {'  '}
      <span style={{ color: KW }}>for</span> (<span style={{ color: KW }}>let</span> i = <span style={{ color: NUM }}>0</span>; i {'<'} nums.length; i++) {'{'}
    </>,
    <>
      {'    '}
      <span style={{ color: KW }}>const</span> need = target - nums[i];
    </>,
  ];
  return (
    <div
      role="img"
      aria-label="The LeetMeow editor mid-solve: a few lines of the Two Sum solution with Run and Submit buttons"
      className="ll-editor ll-paper flex h-full flex-col overflow-hidden rounded-lg border border-[var(--ll-border)] bg-[var(--ll-surface)] text-[var(--ll-text)]"
    >
      {/* header */}
      <div className="flex items-center justify-between border-b border-[var(--ll-border)] px-2.5 py-1.5">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[var(--ll-text)]">
          <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-[var(--ll-brand)]">
            <path d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Code
        </span>
        <span className="ll-mono text-[8px] uppercase tracking-widest text-[var(--ll-muted)]">javascript</span>
      </div>
      {/* code */}
      <div className="flex flex-1 py-2 ll-mono text-[11px] leading-[1.65]">
        <div className="select-none px-2 text-right text-[var(--ll-faint)]">
          {lines.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre className="flex-1 overflow-hidden whitespace-pre pr-3">
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </pre>
      </div>
      {/* run / submit */}
      <div className="flex items-center justify-end border-t border-[var(--ll-border)] px-2.5 py-1.5">
        <div
          className="inline-flex items-center overflow-hidden rounded-md border border-[var(--ll-border-strong)] bg-[var(--ll-surface-2)]"
          style={{ borderRadius: '10px 5px 11px 6px / 6px 11px 5px 10px' }}
        >
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-medium text-[var(--ll-text)]">
            <svg width="9" height="9" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M5 3.4a.7.7 0 0 1 1.06-.6l6.5 4a.7.7 0 0 1 0 1.2l-6.5 4A.7.7 0 0 1 5 11.6V3.4Z" />
            </svg>
            Run
          </span>
          <span className="h-3.5 w-px bg-[var(--ll-border-strong)]" />
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-semibold text-[var(--ll-success)]">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 13a3.2 3.2 0 0 1-.4-6.37A3.8 3.8 0 0 1 11.3 5.4 2.8 2.8 0 0 1 11.5 13H5Z" />
              <path d="M8 13.2V7.4" />
              <path d="M6.1 9.1 8 7.1l1.9 2" />
            </svg>
            Submit
          </span>
        </div>
      </div>
    </div>
  );
}

/** Step 3 — the "access granted" state with a live countdown. */
export function UnlockGraphic() {
  const [secs, setSecs] = useState(598);
  useEffect(() => {
    const id = setInterval(() => setSecs((s) => (s <= 0 ? 600 : s - 1)), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  return (
    <div
      role="img"
      aria-label="Access granted: youtube.com unlocked, with a live countdown ticking down from ten minutes"
      className="ll-editor ll-paper flex h-full flex-col items-center justify-center rounded-lg border border-[var(--ll-border)] bg-[var(--ll-surface)] p-4 text-center text-[var(--ll-text)]"
    >
      <div className="mx-auto mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--ll-success)] bg-[var(--ll-success-bg)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 13l4 4L19 7" stroke="var(--ll-success)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="ll-mono text-[8px] uppercase tracking-[0.2em] text-[var(--ll-success)]">Access granted</div>
      <div className="mt-1 text-[13px] font-semibold text-[var(--ll-text)]">
        <span className="ll-mono">youtube.com</span> unlocked
      </div>
      <div className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--ll-border)] px-3 py-1">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="text-[var(--ll-faint)]">
          <line x1="10" x2="14" y1="2" y2="2" />
          <line x1="12" x2="15" y1="14" y2="11" />
          <circle cx="12" cy="14" r="8" />
        </svg>
        <span className="ll-mono text-sm font-bold tabular-nums text-[var(--ll-muted)]">
          {mm}:{ss}
        </span>
      </div>
    </div>
  );
}
