'use client';

import { useEffect, useRef, useState } from 'react';

// A faithful recreation of the extension's Blocked page (src/pages/blocked/
// Blocked.tsx) — the calm "Locked" interstitial. Copy is verbatim. Animation is
// deliberately minimal, mirroring the screen's own design intent: the mascot
// breathes, the content rises in once when scrolled into view, nothing nags.

function useInView<T extends HTMLElement>(): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

export function LockedScreen({ domain = 'youtube.com' }: { domain?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`The LeetMeow blocked screen: "Locked — ${domain} is blocked. Earn timed access by solving the next challenge."`}
      className="ll-editor overflow-hidden rounded-2xl border-2 border-[#3d3d3d] shadow-[0_30px_80px_-32px_rgba(61,61,61,0.4)]"
    >
      <div className="grid min-h-[420px] place-items-center bg-[var(--ll-bg)] px-8 py-14 text-[var(--ll-text)]">
        <section
          className={`w-full max-w-md text-center ${inView ? 'animate-rise-in' : 'opacity-0'}`}
        >
          {/* Mascot — the extension's .brand-logo: a CSS mask recoloured to ink. */}
          <span
            aria-hidden="true"
            className="animate-breathe mx-auto mb-3 block h-14 w-14"
            style={{
              backgroundColor: 'var(--ll-text)',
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
          <p className="ll-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ll-faint)]">
            LeetMeow
          </p>
          <h2 className="mt-5 text-2xl font-semibold tracking-tight">Locked</h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ll-muted)]">
            <span className="ll-mono text-[var(--ll-text)]">{domain}</span> is blocked.{' '}
            Earn timed access by solving the next challenge.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <span className="rounded-sm border border-[var(--ll-accent)] bg-[var(--ll-accent)] px-6 py-2 ll-mono text-xs font-bold text-[var(--ll-on-accent)]">
              Try another challenge
            </span>
            <span className="ll-mono text-[11px] text-[var(--ll-faint)]">Close tab</span>
          </div>
        </section>
      </div>
    </div>
  );
}
