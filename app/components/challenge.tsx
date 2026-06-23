'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { javascript } from '@codemirror/lang-javascript';
import { EditorView, keymap } from '@codemirror/view';
import { Prec } from '@codemirror/state';
import { defaultHighlightStyle, syntaxHighlighting } from '@codemirror/language';
import { PROBLEMS, runProblemSafe, fmt, type Problem, type RunOutcome } from '../lib/problems';

const CodeMirror = dynamic(() => import('@uiw/react-codemirror'), {
  ssr: false,
  loading: () => (
    <div className="h-full bg-[var(--ll-surface)] px-4 py-3 ll-mono text-[13px] text-[var(--ll-faint)]">
      loading editor…
    </div>
  ),
});

// ── CodeMirror theme — the LeetMeow editor: white surface, charcoal ink ──────
// White panel + #2c2a28 ink + a #c4bdb1 gutter, with CodeMirror's default light
// syntax colors (purple keywords, blue defs, brown comments) — the exact look
// from the first build, matching the `leetmeow` extension theme.

const cmThemeLeetmeow = EditorView.theme(
  {
    '&': {
      backgroundColor: '#ffffff',
      color: '#2c2a28',
      height: '100%',
      fontFamily: 'var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
    },
    '.cm-scroller': { overflow: 'auto', fontFamily: 'inherit', lineHeight: '1.65' },
    '.cm-content': { padding: '12px 16px', caretColor: '#3d3d3d', fontSize: '13px' },
    '.cm-line': { paddingLeft: '2px', paddingRight: '0' },
    '.cm-cursor, .cm-dropCursor': {
      borderLeftColor: '#3d3d3d',
      borderLeftWidth: '2px',
      marginLeft: '-1px',
    },
    '.cm-cursorLayer': { zIndex: '5' },
    '.cm-gutters': {
      backgroundColor: '#ffffff',
      border: 'none',
      color: '#c4bdb1',
      userSelect: 'none',
    },
    '.cm-gutter.cm-lineNumbers .cm-gutterElement': { padding: '0 12px 0 8px', minWidth: '36px' },
    '.cm-activeLineGutter': { backgroundColor: 'transparent', color: '#9c958a' },
    '.cm-activeLine': { backgroundColor: 'rgba(61, 61, 61, 0.035)' },
    '.cm-matchingBracket': {
      backgroundColor: 'rgba(61, 61, 61, 0.08) !important',
      outline: '1px solid #d0c8b8',
      borderRadius: '2px',
      color: '#2c2a28',
    },
    '&.cm-focused': { outline: 'none' },
    '.cm-scroller::-webkit-scrollbar': { width: '6px', height: '6px' },
    '.cm-scroller::-webkit-scrollbar-track': { background: '#ffffff' },
    '.cm-scroller::-webkit-scrollbar-thumb': { background: '#d0c8b8', borderRadius: '3px' },
    '.cm-scroller::-webkit-scrollbar-thumb:hover': { background: '#a39d94' },
  },
  { dark: false },
);

const cmExtensions = [
  javascript(),
  cmThemeLeetmeow,
  syntaxHighlighting(defaultHighlightStyle),
  // Names the textbox CodeMirror renders, for screen readers.
  EditorView.contentAttributes.of({ 'aria-label': 'Code editor — JavaScript' }),
];

// Mac shows ⌘; everyone else gets Ctrl. Resolved after hydration so the
// static export stays platform-neutral.
function useShortcutKeys() {
  const [isMac, setIsMac] = useState(false);
  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);
  return isMac ? { run: '⌘↵', submit: '⌘⇧↵' } : { run: 'Ctrl+↵', submit: 'Ctrl+⇧↵' };
}

// ── tiny markdown (problem description) ─────────────────────────────────────

function inline(text: string, k: string) {
  const out: React.ReactNode[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] !== undefined) {
      out.push(
        <code
          key={`${k}-${i}`}
          className="rounded-sm bg-[var(--ll-surface-2)] px-1 py-0.5 ll-mono text-[0.85em] text-[var(--ll-text)]"
        >
          {m[1]}
        </code>,
      );
    } else {
      out.push(
        <strong key={`${k}-${i}`} className="font-semibold text-[var(--ll-text)]">
          {m[2]}
        </strong>,
      );
    }
    last = re.lastIndex;
    i++;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Markdown({ text }: { text: string }) {
  const blocks = text.split(/\n\n+/);
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split('\n');
        if (lines.every((l) => l.trim().startsWith('- '))) {
          return (
            <ul key={i} className="my-2 list-disc space-y-1 pl-5">
              {lines.map((l, j) => (
                <li key={j}>{inline(l.replace(/^\s*-\s/, ''), `${i}-${j}`)}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={i} className="my-2 leading-relaxed">
            {inline(b.replace(/\n/g, ' '), `${i}`)}
          </p>
        );
      })}
    </>
  );
}

// ── Run / Submit cluster — ported from the extension's RunActions ───────────

const SKETCH: React.CSSProperties = { borderRadius: '12px 6px 14px 8px / 8px 14px 6px 12px' };

function Ear({ className = '' }: { className?: string }) {
  return (
    <svg
      width="20"
      height="16"
      viewBox="0 0 20 16"
      className={`fill-[var(--ll-surface-2)] stroke-[var(--ll-border-strong)] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 14.5 C4.5 8 6.5 3.5 9 2 C11.5 4 14 9 16 14.5 Z"
        strokeWidth="1.3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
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

function RunActions({
  onRun,
  onSubmit,
  isRunning,
  verdictMode,
  size = 'md',
}: {
  onRun: () => void;
  onSubmit: () => void;
  isRunning: boolean;
  verdictMode: 'run' | 'submit';
  size?: 'sm' | 'md';
}) {
  const keys = useShortcutKeys();
  const pad = size === 'sm' ? 'px-3 py-1' : 'px-4 py-1.5';
  const textSize = size === 'sm' ? 'text-[11px]' : 'text-[12px]';
  return (
    <div className="relative inline-flex">
      <Ear className="absolute -top-1.5 left-0 z-0 origin-bottom -rotate-45" />
      <Ear className="absolute -top-1.5 right-0 z-0 origin-bottom rotate-45" />
      <div
        style={SKETCH}
        className="relative z-10 inline-flex items-center overflow-hidden border border-[var(--ll-border-strong)] bg-[var(--ll-surface-2)] shadow-sm transition-shadow hover:shadow-md"
      >
        <button
          type="button"
          onClick={onRun}
          disabled={isRunning}
          aria-keyshortcuts="Control+Enter Meta+Enter"
          aria-label="Run visible test cases"
          title={`Run (${keys.run})`}
          className={`inline-flex items-center gap-1.5 ${pad} ${textSize} font-medium text-[var(--ll-text)] transition-colors hover:bg-[var(--ll-surface)] active:bg-[var(--ll-bg)] disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {isRunning && verdictMode === 'run' ? (
            <Spinner />
          ) : (
            <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M5 3.4a.7.7 0 0 1 1.06-.6l6.5 4.0a.7.7 0 0 1 0 1.2l-6.5 4.0A.7.7 0 0 1 5 11.6V3.4Z" />
            </svg>
          )}
          {isRunning && verdictMode === 'run' ? 'Running' : 'Run'}
        </button>
        <span className="h-5 w-px bg-[var(--ll-border-strong)]" aria-hidden="true" />
        <button
          type="button"
          onClick={onSubmit}
          disabled={isRunning}
          aria-keyshortcuts="Control+Shift+Enter Meta+Shift+Enter"
          aria-label="Submit solution against all test cases"
          title={`Submit (${keys.submit})`}
          className={`inline-flex items-center gap-1.5 ${pad} ${textSize} font-semibold text-[var(--ll-success)] transition-colors hover:bg-[var(--ll-surface)] active:bg-[var(--ll-bg)] disabled:cursor-not-allowed disabled:opacity-50`}
        >
          {isRunning && verdictMode === 'submit' ? (
            <Spinner />
          ) : (
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 13a3.2 3.2 0 0 1-.4-6.37A3.8 3.8 0 0 1 11.3 5.4 2.8 2.8 0 0 1 11.5 13H5Z" />
              <path d="M8 13.2V7.4" />
              <path d="M6.1 9.1 8 7.1l1.9 2" />
            </svg>
          )}
          {isRunning && verdictMode === 'submit' ? 'Submitting' : 'Submit'}
        </button>
      </div>
    </div>
  );
}

// ── Top bar — ported from the extension's TopBar ────────────────────────────

function TopBar({
  onRun,
  onSubmit,
  isRunning,
  verdictMode,
}: {
  onRun: () => void;
  onSubmit: () => void;
  isRunning: boolean;
  verdictMode: 'run' | 'submit';
}) {
  return (
    // No banner role here — the site nav is the page's banner; this is a replica.
    <header className="relative flex h-11 shrink-0 items-center justify-between px-5">
      {/* Centered Run / Submit cluster (desktop) */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-center sm:flex">
        <div className="pointer-events-auto">
          <RunActions onRun={onRun} onSubmit={onSubmit} isRunning={isRunning} verdictMode={verdictMode} />
        </div>
      </div>

      {/* Wordmark — single-colour PNG mask filled with the theme text colour */}
      <div className="flex items-center gap-3">
        <span
          role="img"
          aria-label="LeetMeow"
          className="inline-block h-6 w-[84px] select-none"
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
      </div>

      {/* Right meta strip — unlock reward + timer */}
      <div className="flex items-center gap-2" role="group" aria-label="Challenge status">
        <div className="hidden items-center gap-1.5 rounded-md border border-[var(--ll-border)] px-2.5 py-1 lg:flex" title="Unlock reward">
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
          <span className="ll-mono text-sm font-bold text-[var(--ll-muted)] tabular-nums">10:00</span>
        </div>
      </div>
    </header>
  );
}

// ── Problem panel — ported from the extension's ProblemPanel ─────────────────

function ProblemPanel({ problem }: { problem: Problem }) {
  return (
    <section className="scrollbar-thin flex h-full flex-col overflow-y-auto" aria-label="Problem statement">
      <div className="px-6 pb-8 pt-6">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-base font-semibold leading-snug text-[var(--ll-text)]">{problem.title}</h1>
          <span
            style={{ borderRadius: '16px 10px 18px 12px / 12px 18px 10px 16px' }}
            className="inline-block border-[1.5px] border-[var(--ll-text)] px-2.5 py-0.5 ll-mono text-[10px] uppercase tracking-widest text-[var(--ll-text)]"
            aria-label={`Difficulty: ${problem.difficulty}`}
          >
            {problem.difficulty}
          </span>
        </div>

        <div className="-mx-6 mt-4 mb-6 h-px bg-[var(--ll-border)]" aria-hidden="true" />

        <div className="mb-6 text-sm leading-relaxed text-[var(--ll-text)]">
          <Markdown text={problem.description} />
        </div>

        {problem.examples.length > 0 && (
          <div className="mb-6">
            <h2 className="mb-4 text-base font-bold text-[var(--ll-text)]">Examples</h2>
            <div className="space-y-5">
              {problem.examples.map((example, i) => (
                <div key={i} aria-label={`Example ${i + 1}`}>
                  <h3 className="mb-1.5 text-sm font-bold text-[var(--ll-text)]">Example {i + 1}:</h3>
                  <div className="space-y-1.5 border-l-2 border-[var(--ll-border)] pl-3.5">
                    <p className="text-sm leading-relaxed">
                      <span className="font-semibold text-[var(--ll-text)]">Input: </span>
                      <code className="ll-mono text-sm text-[var(--ll-muted)] break-all">{example.input}</code>
                    </p>
                    <p className="text-sm leading-relaxed">
                      <span className="font-semibold text-[var(--ll-text)]">Output: </span>
                      <code className="ll-mono text-sm text-[var(--ll-muted)] break-all">{example.output}</code>
                    </p>
                    {example.explanation && (
                      <p className="text-sm leading-relaxed">
                        <span className="font-semibold text-[var(--ll-text)]">Explanation: </span>
                        <span className="text-[var(--ll-muted)]">{example.explanation}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {problem.constraints.length > 0 && (
          <div>
            <h2 className="mb-3 ll-mono text-[10px] uppercase tracking-widest text-[var(--ll-faint)]">
              Constraints
            </h2>
            <ul className="space-y-1.5" aria-label="Problem constraints">
              {problem.constraints.map((c) => (
                <li key={c} className="flex gap-2.5">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--ll-border-strong)]" aria-hidden="true" />
                  <span className="ll-mono text-xs leading-relaxed text-[var(--ll-muted)]">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

// ── Terminal — ported from the extension's TerminalPanel ────────────────────

type Entry =
  | { type: 'system'; text: string }
  | { type: 'pass'; idx: number; input: string; output: string }
  | { type: 'fail'; idx: number; input: string; expected: string; actual: string }
  | { type: 'error'; idx: number; error: string }
  | { type: 'summary'; outcome: string; passed: number; total: number; mode: 'run' | 'submit' };

const OUTCOME_LABELS: Record<string, string> = {
  accepted: 'ACCEPTED',
  'wrong-answer': 'WRONG ANSWER',
  'runtime-error': 'RUNTIME ERROR',
};

function outcomeLabel(outcome: string, mode: 'run' | 'submit'): string {
  if (outcome === 'accepted' && mode === 'run') return 'TESTS PASSED';
  return OUTCOME_LABELS[outcome] ?? outcome.toUpperCase();
}

function argsStr(args: readonly unknown[]): string {
  return args.map((a) => fmt(a)).join(', ');
}

function resolvedOutcome(outcome: RunOutcome): string {
  if (outcome.ok) return 'accepted';
  return outcome.results.some((r) => r.error) ? 'runtime-error' : 'wrong-answer';
}

function buildEntries(outcome: RunOutcome, mode: 'run' | 'submit'): Entry[] {
  const entries: Entry[] = [];
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  if (outcome.compileError) {
    entries.push({ type: 'system', text: `[${time}] ${mode === 'submit' ? 'Submitting' : 'Running'}…` });
    entries.push({ type: 'error', idx: 0, error: outcome.compileError });
    entries.push({ type: 'summary', outcome: 'runtime-error', passed: 0, total: 0, mode });
    return entries;
  }
  const total = outcome.results.length;
  entries.push({
    type: 'system',
    text: `[${time}] ${mode === 'submit' ? 'Submitting' : 'Running'} ${total} test case${total !== 1 ? 's' : ''}…`,
  });
  outcome.results.forEach((r, i) => {
    if (r.error) entries.push({ type: 'error', idx: i, error: r.error });
    else if (r.pass) entries.push({ type: 'pass', idx: i, input: argsStr(r.args), output: fmt(r.got) });
    else entries.push({ type: 'fail', idx: i, input: argsStr(r.args), expected: fmt(r.expected), actual: fmt(r.got) });
  });
  entries.push({ type: 'system', text: '' });
  entries.push({
    type: 'summary',
    outcome: resolvedOutcome(outcome),
    passed: outcome.results.filter((r) => r.pass).length,
    total,
    mode,
  });
  return entries;
}

function EntryRow({ entry }: { entry: Entry }) {
  switch (entry.type) {
    case 'system':
      return <div className="text-[var(--ll-faint)] select-text">{entry.text}</div>;
    case 'pass':
      return (
        <div className="select-text">
          <span className="font-semibold text-[var(--ll-success)]">PASS</span>
          <span className="ml-2 text-[var(--ll-faint)]">Test {entry.idx + 1}</span>
          {entry.input && <span className="ml-2 text-[var(--ll-muted)]">({entry.input})</span>}
        </div>
      );
    case 'fail':
      return (
        <div className="space-y-0.5 select-text">
          <div>
            <span className="font-semibold text-[var(--ll-error)]">FAIL</span>
            <span className="ml-2 text-[var(--ll-faint)]">Test {entry.idx + 1}</span>
            {entry.input && <span className="ml-2 text-[var(--ll-muted)]">({entry.input})</span>}
          </div>
          <div className="flex items-start gap-1 pl-4">
            <span className="shrink-0 text-[var(--ll-faint)]">Expected:</span>
            <span className="break-all text-[var(--ll-muted)]">{entry.expected}</span>
          </div>
          <div className="flex items-start gap-1 pl-4">
            <span className="shrink-0 text-[var(--ll-faint)]">Actual:</span>
            <span className="break-all text-[var(--ll-muted)]">{entry.actual}</span>
          </div>
        </div>
      );
    case 'error':
      return (
        <div className="space-y-0.5 select-text">
          <div>
            <span className="font-semibold text-[var(--ll-warning)]">ERROR</span>
            <span className="ml-2 text-[var(--ll-faint)]">Test {entry.idx + 1}</span>
          </div>
          <div className="pl-4">
            <span className="break-all text-[var(--ll-text)]">{entry.error}</span>
          </div>
        </div>
      );
    case 'summary': {
      const accepted = entry.outcome === 'accepted';
      return (
        <div className={`py-1 ${accepted ? 'font-bold text-[var(--ll-success)]' : 'font-semibold text-[var(--ll-error)]'}`}>
          {outcomeLabel(entry.outcome, entry.mode)}
          <span className="ml-3 font-normal text-[var(--ll-muted)]">
            {entry.passed}/{entry.total} passed
          </span>
        </div>
      );
    }
  }
}

function TestResultCard({
  r,
  index,
  autoExpand,
}: {
  r: RunOutcome['results'][number];
  index: number;
  autoExpand: boolean;
}) {
  const [expanded, setExpanded] = useState(autoExpand);
  const status = r.error ? 'error' : r.pass ? 'pass' : 'fail';
  return (
    <div className="rounded border border-[var(--ll-border)] bg-[var(--ll-surface-2)]">
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full items-center gap-2 px-3 py-2 text-left"
        aria-expanded={expanded}
      >
        <span
          className={`ll-mono text-[10px] font-semibold uppercase ${
            status === 'pass' ? 'text-[var(--ll-success)]' : status === 'error' ? 'text-[var(--ll-warning)]' : 'text-[var(--ll-error)]'
          }`}
        >
          {status === 'pass' ? 'PASS' : status === 'fail' ? 'FAIL' : 'ERROR'}
        </span>
        <span className="ll-mono text-[10px] text-[var(--ll-faint)]">Test {index + 1}</span>
        <svg
          className={`ml-auto h-3 w-3 shrink-0 text-[var(--ll-faint)] transition-transform duration-150 ${expanded ? 'rotate-180' : ''}`}
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
        >
          <path d="M2 4.5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {expanded && (
        <div className="space-y-1 border-t border-[var(--ll-border)] px-3 py-2 ll-mono text-xs">
          <div className="flex items-start gap-1">
            <span className="shrink-0 text-[var(--ll-faint)]">Input: </span>
            <span className="break-all text-[var(--ll-muted)]">{argsStr(r.args)}</span>
          </div>
          {status === 'pass' && (
            <div className="flex items-start gap-1">
              <span className="shrink-0 text-[var(--ll-faint)]">Output:</span>
              <span className="break-all text-[var(--ll-muted)]">{fmt(r.got)}</span>
            </div>
          )}
          {status === 'fail' && (
            <>
              <div className="flex items-start gap-1">
                <span className="shrink-0 text-[var(--ll-faint)]">Expected:</span>
                <span className="break-all text-[var(--ll-muted)]">{fmt(r.expected)}</span>
              </div>
              <div className="flex items-start gap-1">
                <span className="shrink-0 text-[var(--ll-faint)]">Actual:</span>
                <span className="break-all text-[var(--ll-muted)]">{fmt(r.got)}</span>
              </div>
            </>
          )}
          {status === 'error' && (
            <div className="flex items-start gap-1">
              <span className="shrink-0 text-[var(--ll-faint)]">Error:</span>
              <span className="break-all text-[var(--ll-text)]">{r.error}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Terminal({
  outcome,
  mode,
  running,
}: {
  outcome: RunOutcome | null;
  mode: 'run' | 'submit';
  running: boolean;
}) {
  const [tab, setTab] = useState<'output' | 'testcases'>('output');
  const keys = useShortcutKeys();
  const entries = useMemo(() => (outcome ? buildEntries(outcome, mode) : []), [outcome, mode]);
  const passed = outcome ? outcome.results.filter((r) => r.pass).length : 0;
  const total = outcome ? outcome.results.length : 0;
  const accepted = outcome?.ok ?? false;
  const firstFail = outcome ? outcome.results.findIndex((r) => !r.pass) : -1;

  return (
    <div className="flex flex-col" role="region" aria-label="Terminal output">
      {/* Tab bar */}
      <div className="flex items-center justify-between border-b border-[var(--ll-border)] bg-[var(--ll-surface)]">
        <div role="tablist" aria-label="Terminal panels" className="flex">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'output'}
            onClick={() => setTab('output')}
            className={`px-3 py-1.5 ll-mono text-[10px] uppercase tracking-widest transition-colors ${
              tab === 'output'
                ? 'border-b-2 border-[var(--ll-accent)] text-[var(--ll-text)]'
                : 'text-[var(--ll-faint)] hover:text-[var(--ll-muted)]'
            }`}
          >
            Terminal
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'testcases'}
            onClick={() => setTab('testcases')}
            className={`flex items-center gap-1.5 px-3 py-1.5 ll-mono text-[10px] uppercase tracking-widest transition-colors ${
              tab === 'testcases'
                ? 'border-b-2 border-[var(--ll-accent)] text-[var(--ll-text)]'
                : 'text-[var(--ll-faint)] hover:text-[var(--ll-muted)]'
            }`}
          >
            Test Results
            {running ? (
              <span className="tabular-nums motion-safe:animate-pulse" aria-hidden="true">···</span>
            ) : outcome ? (
              <span className={`tabular-nums ${accepted ? 'text-[var(--ll-success)]' : 'text-[var(--ll-error)]'}`}>
                {passed}/{total}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="scrollbar-thin h-[140px] overflow-y-auto bg-[var(--ll-surface)] ll-mono text-xs leading-relaxed sm:h-[200px]">
        {/* Output tab */}
        <div hidden={tab !== 'output'} className="space-y-1 p-3">
          {running && (
            <div className="text-[var(--ll-faint)] motion-safe:animate-pulse">
              <span className="mr-1">$</span> Running…
            </div>
          )}
          {!running && entries.length === 0 && (
            <div className="text-[var(--ll-faint)]">
              <span className="mr-1">$</span> Run your code to see output here
            </div>
          )}
          {!running && entries.map((e, i) => <EntryRow key={i} entry={e} />)}
        </div>

        {/* Test Results tab */}
        <div hidden={tab !== 'testcases'} className="space-y-2 p-3">
          {running && <div className="text-[var(--ll-faint)] motion-safe:animate-pulse">Running tests…</div>}
          {!running && !outcome && (
            <div className="flex flex-col items-center justify-center gap-2.5 py-10 text-center">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-[var(--ll-border-strong)]" aria-hidden="true">
                <path d="M9 3h6M10 3v5.5L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 8.5V3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 14h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <p className="text-sm text-[var(--ll-muted)]">No test results yet</p>
              <p className="flex items-center gap-1.5 ll-mono text-[10px] text-[var(--ll-faint)]">
                Press
                <kbd className="rounded border border-[var(--ll-border)] bg-[var(--ll-surface-2)] px-1 py-px text-[9px]">{keys.run}</kbd>
                to run, or
                <kbd className="rounded border border-[var(--ll-border)] bg-[var(--ll-surface-2)] px-1 py-px text-[9px]">{keys.submit}</kbd>
                to submit
              </p>
            </div>
          )}
          {!running && outcome && outcome.results.length > 0 && (
            <>
              {/* Dot matrix */}
              <div className="flex flex-wrap gap-1 pb-2" role="group" aria-label="Test results overview">
                {outcome.results.map((r, i) => (
                  <span
                    key={i}
                    title={`Test ${i + 1}`}
                    className={`h-2.5 w-2.5 shrink-0 rounded-sm ${
                      r.error ? 'bg-[var(--ll-warning)]' : r.pass ? 'bg-[var(--ll-success)]' : 'bg-[var(--ll-error)]'
                    }`}
                  />
                ))}
              </div>
              {/* Summary */}
              <div className="flex items-center gap-3 border-b border-[var(--ll-border)] pb-2">
                <span className={`ll-mono text-xs font-semibold uppercase ${accepted ? 'text-[var(--ll-success)]' : 'text-[var(--ll-error)]'}`}>
                  {outcomeLabel(resolvedOutcome(outcome), mode)}
                </span>
                <span className="ll-mono text-xs text-[var(--ll-muted)]">{passed}/{total} passed</span>
                {accepted && mode === 'run' && (
                  <span className="ml-auto ll-mono text-[10px] text-[var(--ll-faint)]">submit to run all tests</span>
                )}
              </div>
              {/* Per-test cards */}
              {outcome.results.map((r, i) => (
                <TestResultCard key={`${passed}-${i}`} r={r} index={i} autoExpand={i === firstFail} />
              ))}
            </>
          )}
          {!running && outcome && outcome.compileError && (
            <div className="space-y-2">
              <div className="ll-mono text-xs font-semibold uppercase text-[var(--ll-text)]">Runtime Error</div>
              <pre className="ll-mono text-xs whitespace-pre-wrap text-[var(--ll-muted)]">{outcome.compileError}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Main component ──────────────────────────────────────────────────────────

export function Challenge() {
  const [activeId, setActiveId] = useState(PROBLEMS[0].id);
  const [codeById, setCodeById] = useState<Record<string, string>>(() =>
    Object.fromEntries(PROBLEMS.map((p) => [p.id, p.starter])),
  );
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const [mode, setMode] = useState<'run' | 'submit'>('run');
  const [running, setRunning] = useState(false);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });

  const problem = useMemo(() => PROBLEMS.find((p) => p.id === activeId)!, [activeId]);
  const code = codeById[activeId];
  const runningTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  // The keymap closes over a ref so the extension array stays stable while
  // `execute` is recreated per keystroke.
  const executeRef = useRef<(which: 'run' | 'submit') => void>(() => {});

  // Invalidates in-flight runs when the problem switches or a new run starts.
  const runSeq = useRef(0);

  const switchTo = (id: string) => {
    runSeq.current++;
    setActiveId(id);
    setOutcome(null);
    setMode('run');
    setRunning(false);
  };

  const execute = useCallback(
    (which: 'run' | 'submit') => {
      if (runningTimer.current) clearTimeout(runningTimer.current);
      const seq = ++runSeq.current;
      setMode(which);
      setRunning(true);
      // Brief async tick so the spinner + "Running…" state is visible, like the real judge.
      runningTimer.current = setTimeout(() => {
        const tests = which === 'run' ? problem.visibleTests : [...problem.visibleTests, ...problem.hiddenTests];
        void runProblemSafe(code, problem.functionName, tests).then((outcome) => {
          if (runSeq.current !== seq) return;
          setOutcome(outcome);
          setRunning(false);
        });
      }, 320);
    },
    [code, problem],
  );
  executeRef.current = execute;

  // ⌘↵ / Ctrl+↵ runs, ⌘⇧↵ / Ctrl+⇧↵ submits — the shortcuts the UI advertises.
  const extensions = useMemo(
    () => [
      Prec.high(
        keymap.of([
          { key: 'Mod-Enter', preventDefault: true, run: () => (executeRef.current('run'), true) },
          { key: 'Mod-Shift-Enter', preventDefault: true, run: () => (executeRef.current('submit'), true) },
        ]),
      ),
      ...cmExtensions,
    ],
    [],
  );

  return (
    <div className="ll-editor overflow-hidden rounded-2xl border-2 border-[#3d3d3d] shadow-[0_30px_80px_-32px_rgba(61,61,61,0.4)]">
      <div className="flex h-[560px] flex-col overflow-hidden bg-[var(--ll-bg)] text-[var(--ll-text)] sm:h-[620px] lg:h-[680px]">
        <TopBar
          onRun={() => execute('run')}
          onSubmit={() => execute('submit')}
          isRunning={running}
          verdictMode={mode}
        />

        <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-1.5 pb-1.5 lg:flex-row lg:gap-0">
          {/* Problem panel card */}
          <div className="flex flex-col overflow-hidden rounded-xl border border-[var(--ll-border)] bg-[var(--ll-surface)] max-lg:max-h-[26%] lg:w-[42%]">
            <ProblemPanel problem={problem} />
          </div>

          {/* Splitter (visual) */}
          <div className="hidden w-2 shrink-0 items-center justify-center lg:flex" aria-hidden="true">
            <div className="h-16 w-px rounded-full bg-[var(--ll-border)]" />
          </div>

          {/* Editor column */}
          <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden">
            {/* Editor card */}
            <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-[var(--ll-border)] bg-[var(--ll-surface)]">
              {/* Header */}
              <div className="flex shrink-0 items-center justify-between border-b border-[var(--ll-border)] bg-[var(--ll-surface)] px-3 py-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="hidden items-center gap-1.5 text-[12px] font-semibold text-[var(--ll-text)] sm:inline-flex">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-[var(--ll-brand)]">
                      <path d="M5.5 4 2 8l3.5 4M10.5 4 14 8l-3.5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Code
                  </span>
                  <select
                    value={activeId}
                    onChange={(e) => switchTo(e.target.value)}
                    aria-label="Select problem"
                    className="rounded-md border border-[var(--ll-border)] bg-[var(--ll-surface-2)] px-2.5 py-1 text-[11px] font-medium text-[var(--ll-text)] transition-colors hover:border-[var(--ll-border-strong)]"
                  >
                    {PROBLEMS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    title="AI hints (available in the extension)"
                    aria-label="AI hint assistant"
                    className="relative inline-flex items-center gap-1 rounded-md border border-[var(--ll-border)] bg-[var(--ll-surface-2)] px-2 py-1 text-[11px] font-medium text-[var(--ll-brand)] transition-colors hover:border-[var(--ll-brand)]"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                      <path d="M8 1.5l1.2 3.3L12.5 6 9.2 7.2 8 10.5 6.8 7.2 3.5 6l3.3-1.2L8 1.5Z" />
                      <path d="M12.5 9.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6.6-1.6Z" opacity="0.7" />
                    </svg>
                    <span className="hidden sm:inline">AI</span>
                  </button>
                </div>
              </div>

              {/* Editor */}
              <div role="group" aria-label="Code editor — JavaScript" className="min-h-0 flex-1 overflow-hidden">
                <CodeMirror
                  value={code}
                  extensions={extensions}
                  basicSetup={{
                    lineNumbers: true,
                    foldGutter: false,
                    highlightActiveLine: true,
                    highlightActiveLineGutter: true,
                    bracketMatching: true,
                    closeBrackets: true,
                    autocompletion: false,
                  }}
                  height="100%"
                  style={{ height: '100%' }}
                  onChange={(v) => setCodeById((prev) => ({ ...prev, [activeId]: v }))}
                  onUpdate={(vu) => {
                    if (!vu.selectionSet && !vu.docChanged) return;
                    const head = vu.state.selection.main.head;
                    const line = vu.state.doc.lineAt(head);
                    const next = { line: line.number, col: head - line.from + 1 };
                    setCursor((prev) =>
                      prev.line === next.line && prev.col === next.col ? prev : next
                    );
                  }}
                />
              </div>
            </section>

            {/* Terminal resize handle (visual) */}
            <div className="flex h-2 shrink-0 items-center justify-center" aria-hidden="true">
              <div className="h-px w-16 rounded-full bg-[var(--ll-border)]" />
            </div>

            {/* Terminal card */}
            <section className="flex shrink-0 flex-col overflow-hidden rounded-xl border border-[var(--ll-border)] bg-[var(--ll-surface)]">
              <Terminal outcome={outcome} mode={mode} running={running} />
              {/* Action bar */}
              <div className="shrink-0 border-t border-[var(--ll-border)] bg-[var(--ll-surface)]">
                <div className="flex items-center justify-between px-4 py-2">
                  <div className="flex items-center gap-3 ll-mono text-[10px] text-[var(--ll-faint)]">
                    <span className="tabular-nums">Ln {cursor.line}, Col {cursor.col}</span>
                  </div>
                  <div className="sm:hidden">
                    <RunActions
                      onRun={() => execute('run')}
                      onSubmit={() => execute('submit')}
                      isRunning={running}
                      verdictMode={mode}
                      size="sm"
                    />
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
