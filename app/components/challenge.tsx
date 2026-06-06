'use client';

import { useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { javascript } from '@codemirror/lang-javascript';
import { EditorView } from '@codemirror/view';
import { PROBLEMS, runProblem, fmt, type RunOutcome } from '../lib/problems';

const GITHUB_URL = 'https://github.com/Jeremyliu-621/leet';

const CodeMirror = dynamic(() => import('@uiw/react-codemirror'), {
  ssr: false,
  loading: () => (
    <div className="h-[260px] bg-white px-4 py-3 font-mono text-[13px] text-faint">
      loading editor…
    </div>
  ),
});

const cmTheme = EditorView.theme(
  {
    '&': { backgroundColor: '#ffffff', fontSize: '13px' },
    '.cm-gutters': {
      backgroundColor: '#ffffff',
      border: 'none',
      color: '#c4bdb1',
    },
    '.cm-activeLine': { backgroundColor: 'rgba(61,61,61,0.035)' },
    '.cm-activeLineGutter': { backgroundColor: 'transparent' },
    '.cm-content': {
      fontFamily: 'var(--font-geist-mono), monospace',
      color: '#2c2a28',
    },
    '.cm-cursor': { borderLeftColor: '#3d3d3d' },
    '&.cm-focused': { outline: 'none' },
  },
  { dark: false },
);

// ── tiny markdown ──────────────────────────────────────────────────────────────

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
          className="rounded bg-ink/10 px-1 py-0.5 font-mono text-[12px] text-ink"
        >
          {m[1]}
        </code>,
      );
    } else {
      out.push(
        <strong key={`${k}-${i}`} className="font-bold text-ink">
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

// ── component ──────────────────────────────────────────────────────────────────

export function Challenge() {
  const [activeId, setActiveId] = useState(PROBLEMS[0].id);
  const [codeById, setCodeById] = useState<Record<string, string>>(() =>
    Object.fromEntries(PROBLEMS.map((p) => [p.id, p.starter])),
  );
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const [mode, setMode] = useState<'run' | 'submit' | null>(null);
  const [unlocked, setUnlocked] = useState(false);

  const problem = useMemo(
    () => PROBLEMS.find((p) => p.id === activeId)!,
    [activeId],
  );
  const code = codeById[activeId];

  const switchTo = (id: string) => {
    setActiveId(id);
    setOutcome(null);
    setMode(null);
    setUnlocked(false);
  };

  const run = (which: 'run' | 'submit') => {
    const tests = which === 'run' ? problem.visibleTests : problem.hiddenTests;
    const res = runProblem(code, problem.functionName, tests);
    setOutcome(res);
    setMode(which);
    if (which === 'submit' && res.ok) setUnlocked(true);
  };

  return (
    <div className="sketch-soft overflow-hidden bg-paper">
      {/* Title bar */}
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5 text-[13px]">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full border-2 border-ink ${
              unlocked ? 'bg-ink' : 'bg-transparent'
            }`}
          />
          <span className="font-mono text-ink">youtube.com</span>
          <span className="sketch-soft px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
            {unlocked ? 'unlocked!' : 'locked'}
          </span>
        </div>
        <div className="font-mono text-[12px] text-muted">
          <span className="hidden sm:inline">unlock 10m · </span>time 10:00
        </div>
      </div>

      {/* Problem tabs */}
      <div className="flex items-center gap-1 overflow-x-auto border-b border-line px-3 py-2">
        {PROBLEMS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => switchTo(p.id)}
            className={`shrink-0 px-3 py-1 text-[14px] transition-colors ${
              p.id === activeId
                ? 'hand-underline font-bold text-ink'
                : 'text-muted hover:text-ink'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2">
        {/* Problem panel */}
        <div className="max-h-[320px] overflow-y-auto border-b border-line p-5 lg:max-h-[460px] lg:border-b-0 lg:border-r sm:p-6">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-ink">{problem.title}</h3>
            <span className="sketch-soft px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-muted">
              {problem.difficulty}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {problem.tags.map((t) => (
              <span
                key={t}
                className="rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[10px] text-muted"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-3 text-[14px] text-text">
            <Markdown text={problem.description} />
          </div>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
            Examples
          </p>
          <div className="mt-2 space-y-2">
            {problem.examples.map((ex, i) => (
              <div key={i} className="sketch-soft bg-bg p-3 font-mono text-[12px]">
                <div className="text-muted">
                  input: <span className="text-ink">{ex.input}</span>
                </div>
                <div className="text-muted">
                  output: <span className="text-ink">{ex.output}</span>
                </div>
                {ex.explanation && (
                  <div className="mt-1 text-faint">{ex.explanation}</div>
                )}
              </div>
            ))}
          </div>

          <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
            Constraints
          </p>
          <ul className="mt-2 space-y-1">
            {problem.constraints.map((c) => (
              <li key={c} className="font-mono text-[11px] text-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Editor panel */}
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-line px-4 py-2">
            <span className="font-mono text-[11px] text-muted">
              {problem.functionName}.js
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => run('run')}
                className="sketch-soft px-3 py-1 font-mono text-[13px] text-ink transition-transform hover:-translate-y-px"
              >
                Run
              </button>
              <button
                type="button"
                onClick={() => run('submit')}
                className="sketch-soft bg-ink px-4 py-1 font-mono text-[13px] font-bold text-bg transition-transform hover:-translate-y-px"
              >
                Submit
              </button>
            </div>
          </div>

          <div className="min-h-[220px] flex-1 bg-white">
            <CodeMirror
              value={code}
              extensions={[javascript(), cmTheme]}
              basicSetup={{
                lineNumbers: true,
                foldGutter: false,
                highlightActiveLine: true,
                autocompletion: false,
              }}
              height="100%"
              minHeight="220px"
              onChange={(v) =>
                setCodeById((prev) => ({ ...prev, [activeId]: v }))
              }
            />
          </div>

          {/* Terminal */}
          <div className="max-h-[180px] min-h-[80px] overflow-y-auto border-t border-line bg-bg px-4 py-3 font-mono text-[12px]">
            {!outcome && (
              <span className="text-faint">
                $ press Run to test, or Submit to unlock.
              </span>
            )}
            {outcome?.compileError && (
              <span className="text-[#b3503e]">✗ {outcome.compileError}</span>
            )}
            {outcome && !outcome.compileError && (
              <div className="space-y-1">
                <div className="text-muted">
                  {mode === 'submit' ? 'hidden tests' : 'visible tests'} —{' '}
                  {outcome.results.filter((r) => r.pass).length}/
                  {outcome.results.length} passed
                </div>
                {outcome.results.map((r, i) => (
                  <div
                    key={i}
                    className={r.pass ? 'text-[#4a7c59]' : 'text-[#b3503e]'}
                  >
                    {r.pass ? '✓' : '✗'} {problem.functionName}(
                    {r.args.map((a) => fmt(a)).join(', ')}) → {fmt(r.got)}
                    {!r.pass && !r.error && (
                      <span className="text-faint">
                        {'  '}expected {fmt(r.expected)}
                      </span>
                    )}
                    {r.error && (
                      <span className="text-faint">{'  '}{r.error}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Unlock banner */}
      {unlocked && (
        <div className="animate-unlock flex flex-col items-center gap-3 border-t-2 border-ink bg-bg px-6 py-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/leetmeow.png"
              alt=""
              className="tilt-2 h-9 w-9"
            />
            <p className="text-[15px] text-ink">
              <span className="font-bold">Access granted!</span> youtube.com is
              open for 10 minutes.
            </p>
          </div>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sketch-soft inline-flex h-9 shrink-0 items-center bg-ink px-5 text-[14px] font-bold text-bg transition-transform hover:-translate-y-px"
          >
            Get LeetLock →
          </a>
        </div>
      )}
    </div>
  );
}
