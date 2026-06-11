import type { ReactNode } from 'react';

// A tiny, partial-string-safe Python highlighter for the scripted editor. It
// runs on whatever fragment has been "typed" so far, so it must tolerate
// half-written tokens. Colors are the warm Gruvbox-light palette used across
// the Paper theme.
const KW = '#9d0006'; // keywords
const FN = '#8a5a0f'; // function-call names
const NUM = '#8f3f71'; // numbers
const STR = '#797403'; // strings
const COM = '#a39d94'; // comments
const TX = '#3a352e'; // default ink

const TOKEN =
  /(#[^\n]*)|('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")|\b(def|return|for|in|if|elif|else|while|not|and|or|is|None|True|False|class|import|from|pass|break|continue|lambda)\b|\b(\d+)\b|([A-Za-z_]\w*)(?=\s*\()/g;

export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(code))) {
    if (m.index > last) out.push(<span key={i++}>{code.slice(last, m.index)}</span>);
    const color = m[1] ? COM : m[2] ? STR : m[3] ? KW : m[4] ? NUM : FN;
    const italic = Boolean(m[1]);
    out.push(
      <span key={i++} style={{ color, fontStyle: italic ? 'italic' : 'normal' }}>
        {m[0]}
      </span>,
    );
    last = TOKEN.lastIndex;
  }
  if (last < code.length) out.push(<span key={i++} style={{ color: TX }}>{code.slice(last)}</span>);
  return out;
}
