// Homepage feature grid. Surfaces the extension's real capabilities as
// keyword-rich, skimmable copy (good for both humans and search/answer engines).
// Hand-drawn sketch cards, matching the rest of the site.

function EditorIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 8 5.5 12 9 16M15 8l3.5 4L15 16" />
    </svg>
  );
}
function BankIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 13h8M8 16.5h5" />
    </svg>
  );
}
function FilterIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z" />
    </svg>
  );
}
function SparkIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.8 5L19 9.8 13.8 12 12 17l-1.8-5L5 9.8 10.2 8 12 3Z" />
    </svg>
  );
}
function FlameIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c1 3-1.5 4-1.5 6.5A2.5 2.5 0 0 0 13 12c.7-1 .5-2.5 0-3.5 2 1.2 4 3.6 4 6.5a5 5 0 1 1-10 0c0-2.7 1.8-4.4 3-6 .8-1.1 2.5-3.5 2-6Z" />
    </svg>
  );
}
function LockLocalIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="10" width="16" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
    </svg>
  );
}

const FEATURES = [
  {
    icon: <EditorIcon />,
    title: 'Real in-browser editor',
    body: 'A real in-browser editor with multiple languages and 10+ themes.',
    cls: 'sketch tilt-3',
  },
  {
    icon: <BankIcon />,
    title: 'DSA and debugging',
    body: 'Both DSA and debugging questions.',
    cls: 'sketch-alt',
  },
  {
    icon: <FilterIcon />,
    title: 'Filter your problems',
    body: 'Filter by difficulty, topic, curated list (Blind 75, NeetCode 150), and mode.',
    cls: 'sketch tilt-2',
  },
  {
    icon: <SparkIcon />,
    title: 'Optional AI hints',
    body: 'Optional AI hints using your own Google Gemini API key, stored only on your device.',
    cls: 'sketch-alt tilt-1',
  },
  {
    icon: <FlameIcon />,
    title: 'Streaks and history',
    body: 'Streaks, solve history, and time-invested tracking.',
    cls: 'sketch tilt-3',
  },
  {
    icon: <LockLocalIcon />,
    title: 'Runs locally',
    body: 'Everything runs locally, so no account, no tracking, no analytics.',
    cls: 'sketch-alt tilt-2',
  },
] as const;

export function Features() {
  return (
    <section id="features" className="px-6 pt-24 sm:pt-32">
      <div className="mx-auto max-w-page">
        <div className="max-w-[640px]">
          <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
            What’s <span className="hand-underline">inside</span>.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
            One solved problem gives you 10 minutes on a blocked site. Here’s
            everything you get.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className={`${f.cls} flex flex-col bg-paper p-6`}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-ink">
                {f.icon}
              </div>
              <h3 className="mt-4 text-[17px] font-bold text-ink">{f.title}</h3>
              <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
