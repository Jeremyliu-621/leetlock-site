'use client';

import { useCallback, useRef, useState } from 'react';

const GITHUB_URL = 'https://github.com/Jeremyliu-621/leet';

const STARTER = `function isEven(n) {
  // your move. return true if n is even.

}`;

const TESTS: [number, boolean][] = [
  [4, true],
  [7, false],
  [0, true],
  [-2, true],
  [15, false],
];

type Result = {
  input: number;
  expected: boolean;
  got: unknown;
  pass: boolean;
  err?: string;
};

type RunState = {
  ran: boolean;
  ok: boolean;
  error?: string;
  results: Result[];
};

function evaluate(code: string): RunState {
  let fn: ((n: number) => unknown) | null = null;
  try {
    // The visitor's own code, in their own browser — fine for a demo gate.
    // eslint-disable-next-line @typescript-eslint/no-implied-eval, no-new-func
    fn = new Function(
      `${code}\n; return typeof isEven === "function" ? isEven : null;`,
    )() as ((n: number) => unknown) | null;
  } catch (e) {
    return {
      ran: true,
      ok: false,
      error: e instanceof Error ? e.message : String(e),
      results: [],
    };
  }
  if (!fn) {
    return {
      ran: true,
      ok: false,
      error: 'Define a function called isEven(n).',
      results: [],
    };
  }
  const results: Result[] = TESTS.map(([input, expected]) => {
    try {
      const got = fn!(input);
      return { input, expected, got, pass: got === expected };
    } catch (e) {
      return {
        input,
        expected,
        got: undefined,
        pass: false,
        err: e instanceof Error ? e.message : String(e),
      };
    }
  });
  return { ran: true, ok: results.every((r) => r.pass), results };
}

export function Gate() {
  const [code, setCode] = useState(STARTER);
  const [run, setRun] = useState<RunState>({ ran: false, ok: false, results: [] });
  const [unlocked, setUnlocked] = useState(false);
  const taRef = useRef<HTMLTextAreaElement>(null);

  const onRun = useCallback(() => {
    const r = evaluate(code);
    setRun(r);
    if (r.ok) setUnlocked(true);
  }, [code]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      onRun();
    }
    // Tab inserts two spaces instead of leaving the field.
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const s = el.selectionStart;
      const next = code.slice(0, s) + '  ' + code.slice(el.selectionEnd);
      setCode(next);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = s + 2;
      });
    }
  };

  return (
    <div className="relative">
      {/* Purple glow behind the panel */}
      <div
        className="glow absolute -inset-10 -z-10 opacity-70"
        aria-hidden="true"
      />

      <div
        className={`overflow-hidden rounded-2xl border bg-[#0c0c0c] text-[#ededed] shadow-2xl transition-shadow duration-500 ${
          unlocked
            ? 'border-accent shadow-[0_0_0_1px_#7366da,0_30px_80px_-20px_rgba(115,102,218,0.6)]'
            : 'border-[#262626]'
        }`}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-[#1e1e1e] bg-[#121212] px-4 py-3">
          <div className="flex items-center gap-2.5 font-mono text-[12px]">
            <span
              className={`inline-block h-2.5 w-2.5 rounded-full ${
                unlocked ? 'bg-accent' : 'bg-[#e0564b]'
              }`}
            />
            <span className="text-[#bdbdbd]">youtube.com</span>
          </div>
          <span
            className={`rounded-md px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-label ${
              unlocked
                ? 'bg-accent/20 text-accent'
                : 'bg-[#e0564b]/15 text-[#e0564b]'
            }`}
          >
            {unlocked ? 'Unlocked' : 'Locked'}
          </span>
        </div>

        <div className="grid lg:grid-cols-2">
          {/* Problem */}
          <div className="border-b border-[#1a1a1a] p-6 lg:border-b-0 lg:border-r">
            <span className="font-mono text-[11px] uppercase tracking-label text-[#6f6f6f]">
              Warmup · solve to enter
            </span>
            <h3 className="mt-3 text-xl font-semibold text-white">Is it even?</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#a8a8a8]">
              Return <code className="font-mono text-[#cfcaf5]">true</code> when{' '}
              <code className="font-mono text-[#cfcaf5]">n</code> is even,{' '}
              <code className="font-mono text-[#cfcaf5]">false</code> otherwise.
              Five hidden tests. This is the easy one.
            </p>
            <div className="mt-5 space-y-1.5 font-mono text-[12px] text-[#8a8a8a]">
              <div>
                isEven(4) → <span className="text-[#7fd1a3]">true</span>
              </div>
              <div>
                isEven(7) → <span className="text-[#e0a37f]">false</span>
              </div>
            </div>
          </div>

          {/* Editor */}
          <div className="flex flex-col">
            <div className="flex items-center justify-between border-b border-[#1a1a1a] px-4 py-2">
              <span className="font-mono text-[11px] text-[#6f6f6f]">
                solution.js
              </span>
              <button
                type="button"
                onClick={onRun}
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 font-mono text-[12px] font-semibold text-white transition-colors hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 4l14 8-14 8z" />
                </svg>
                Run
              </button>
            </div>

            <label htmlFor="gate-editor" className="sr-only">
              Your JavaScript solution
            </label>
            <textarea
              id="gate-editor"
              ref={taRef}
              value={code}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={onKeyDown}
              className="min-h-[150px] flex-1 resize-none bg-transparent px-4 py-3 font-mono text-[13px] leading-relaxed text-[#e6e6e6] caret-accent outline-none"
            />

            {/* Terminal */}
            <div className="border-t border-[#1a1a1a] bg-[#0a0a0a] px-4 py-3 font-mono text-[12px]">
              {!run.ran && (
                <span className="text-[#5f5f5f]">
                  $ run the tests — ⌘↵
                </span>
              )}
              {run.ran && run.error && (
                <span className="text-[#e0564b]">✗ {run.error}</span>
              )}
              {run.ran && !run.error && (
                <div className="space-y-1">
                  {run.results.map((r, i) => (
                    <div
                      key={i}
                      className={r.pass ? 'text-[#7fd1a3]' : 'text-[#e0564b]'}
                    >
                      {r.pass ? '✓' : '✗'} isEven({r.input}) → {String(r.got)}
                      {!r.pass && !r.err && (
                        <span className="text-[#5f5f5f]">
                          {'  '}expected {String(r.expected)}
                        </span>
                      )}
                      {r.err && (
                        <span className="text-[#5f5f5f]">{'  '}{r.err}</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Unlocked banner */}
        {unlocked && (
          <div className="animate-unlock flex flex-col items-center gap-4 border-t border-accent/40 bg-gradient-to-b from-accent/15 to-transparent px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-label text-accent">
                Access granted · 10:00
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                That&apos;s the whole product. Now make it yours.
              </p>
            </div>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-lg bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Get LeetLock →
            </a>
          </div>
        )}
      </div>

      {/* Footer line */}
      <div className="mt-4 flex items-center justify-center gap-4 font-mono text-[11px] text-faint">
        <span>⌘↵ to run</span>
        <span aria-hidden="true">·</span>
        <a href="#peek" className="underline-offset-4 hover:text-text hover:underline">
          or just skip the gate ↓
        </a>
      </div>
    </div>
  );
}
