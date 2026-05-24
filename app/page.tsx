const GITHUB_URL = 'https://github.com/Jeremyliu-621/leet';
const DOCS_URL = 'https://github.com/Jeremyliu-621/leet#documentation';

// ─── Shared primitives ───────────────────────────────────────────────────────

function SectionDivider() {
  return <hr className="border-t border-border" aria-hidden="true" />;
}

function Microlabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="font-mono text-[10px] uppercase tracking-widest text-faint">
      {children}
    </span>
  );
}

// ─── Sections ────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="py-16" aria-label="Introduction">
      <Microlabel>Chrome Extension</Microlabel>

      <h1 className="mt-4 font-mono text-3xl font-semibold tracking-tight text-accent leading-tight">
        LeetLock
      </h1>

      <p className="mt-5 text-lg leading-relaxed text-text max-w-[560px]">
        Turn distracting websites into mini coding-interview gates.
      </p>

      <p className="mt-2 text-sm leading-relaxed text-muted max-w-[560px]">
        A focus extension for programmers. Solve a problem, earn timed access.
        Fail, the tab closes.
      </p>

      <nav
        className="mt-8 flex flex-wrap gap-4"
        aria-label="Primary links"
      >
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center border border-border px-4 py-2 font-mono text-sm text-text hover:border-border-strong hover:text-accent transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          View on GitHub &rarr;
        </a>
        <a
          href={DOCS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center border border-border px-4 py-2 font-mono text-sm text-muted hover:border-border-strong hover:text-text transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          Read the docs
        </a>
      </nav>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: '01',
      title: 'Block a site',
      body: 'Add a domain, full URL, or keyword pattern. Any matching navigation is intercepted.',
    },
    {
      n: '02',
      title: 'Solve a problem',
      body: 'A native challenge screen replaces the page. Write a JavaScript solution inside the time limit.',
    },
    {
      n: '03',
      title: 'Earn timed access',
      body: 'Pass every test and LeetLock grants a configurable unlock window. When it expires, the gate resets.',
    },
  ] as const;

  return (
    <section className="py-12" aria-labelledby="how-it-works-heading">
      <h2
        id="how-it-works-heading"
        className="font-mono text-[10px] uppercase tracking-widest text-faint mb-8"
      >
        How it works
      </h2>

      <ol className="space-y-4" aria-label="Steps">
        {steps.map(({ n, title, body }) => (
          <li
            key={n}
            className="flex gap-5 border border-border bg-surface px-5 py-4"
          >
            <span
              className="font-mono text-[10px] uppercase tracking-widest text-faint mt-0.5 shrink-0 w-6"
              aria-hidden="true"
            >
              {n}
            </span>
            <div>
              <p className="text-sm font-semibold text-text">{title}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Features() {
  const items = [
    'Native challenge screen — in-extension CodeMirror editor, test runner, examples.',
    'Original problem bank — 24 problems across 8 tags, authored from scratch. No LeetCode dependency.',
    'Anti-bypass: settings cooldown, password lock, accountability-partner code.',
    'Streak tracking with damage on disable or fail.',
    'Cross-device sync via chrome.storage.sync.',
    'Manifest V3 only — no remote code execution.',
  ] as const;

  return (
    <section className="py-12" aria-labelledby="features-heading">
      <h2
        id="features-heading"
        className="font-mono text-[10px] uppercase tracking-widest text-faint mb-8"
      >
        Features
      </h2>

      <ul className="space-y-3" aria-label="Feature list">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              className="mt-2 h-px w-3 shrink-0 bg-faint"
              aria-hidden="true"
            />
            <span className="text-sm leading-relaxed text-text">{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Limits() {
  return (
    <section className="py-12" aria-labelledby="limits-heading">
      <h2
        id="limits-heading"
        className="font-mono text-[10px] uppercase tracking-widest text-faint mb-8"
      >
        What it can and cannot do
      </h2>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Can */}
        <div className="border border-border bg-surface px-5 py-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-faint mb-4">
            Can do
          </p>
          <ul className="space-y-3">
            {[
              'Intercept and redirect navigations to blocked sites.',
              'Gate access behind a real coding challenge.',
              'Add meaningful friction to changing settings (cooldowns, password lock, partner lock).',
              'Sync settings across your signed-in Chrome profiles.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-2 h-px w-3 shrink-0 bg-faint"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-text">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cannot */}
        <div className="border border-border bg-surface px-5 py-5">
          <p className="font-mono text-[10px] uppercase tracking-widest text-faint mb-4">
            Cannot do
          </p>
          <ul className="space-y-3">
            {[
              'Truly prevent its own uninstallation. Any extension can be removed from chrome://extensions — MV3 has no escape hatch.',
              'Stop a determined user. LeetLock raises the cost of bypassing; it does not make bypassing impossible.',
            ].map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-2 h-px w-3 shrink-0 bg-faint"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-muted">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-faint border-t border-border pt-4">
            The design philosophy is friction, not a cage. A relapse should be a
            deliberate, friction-heavy choice rather than a reflex.
          </p>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    {
      q: 'Why not just block sites outright?',
      a: 'Hard blocks are easy to circumvent in a moment of boredom — switch browsers, use a phone, disable the extension. LeetLock bets that the cost of solving a real problem is just high enough to break the reflex, while still letting you through when you genuinely need access.',
    },
    {
      q: 'Does it really stop me?',
      a: 'Honestly: no, not if you are determined. You can always open Chrome settings and remove the extension. What LeetLock does is raise the friction high enough that a casual distraction grab becomes a deliberate decision.',
    },
    {
      q: 'What problems are in the bank?',
      a: '24 original problems across arrays, strings, hash maps, two pointers, sliding window, binary search, and stacks. All problems are authored from scratch — there is no dependency on LeetCode or any external API.',
    },
    {
      q: 'Is it free?',
      a: 'Yes. The extension is open source under the MIT license. No accounts, no subscriptions, no telemetry.',
    },
    {
      q: 'Where do I install it?',
      a: 'The extension is currently in active development (MVP phase). Clone the repository, run `npm run build`, and load the `dist/` folder as an unpacked extension from chrome://extensions.',
    },
  ] as const;

  return (
    <section className="py-12" aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className="font-mono text-[10px] uppercase tracking-widest text-faint mb-8"
      >
        FAQ
      </h2>

      <dl className="space-y-6">
        {items.map(({ q, a }) => (
          <div key={q} className="border-t border-border pt-5">
            <dt className="text-sm font-semibold text-text">{q}</dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">{a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-10 border-t border-border" role="contentinfo">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-mono text-xs text-faint">
          MIT &copy; 2026 Jeremy Liu
        </p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-faint hover:text-text transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          github.com/Jeremyliu-621/leet
        </a>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <main className="mx-auto max-w-[720px] px-6">
      <Hero />
      <SectionDivider />
      <HowItWorks />
      <SectionDivider />
      <Features />
      <SectionDivider />
      <Limits />
      <SectionDivider />
      <FAQ />
      <Footer />
    </main>
  );
}
