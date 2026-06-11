import type { Metadata } from 'next';
import { Nav } from '../components/nav';
import { Footer } from '../components/footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — LeetMeow',
  description:
    'How LeetMeow handles your data. Short version: it stays on your device.',
};

// ── Small inline icons (charcoal ink, hand-drawn weight) ────────────────────

function DeviceIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="3" width="16" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  );
}
function EyeOffIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 12s3.5-6 10-6c1.2 0 2.3.2 3.3.6M22 12s-3.5 6-10 6c-1.2 0-2.3-.2-3.3-.6" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M4 20 20 4" />
    </svg>
  );
}
function KeyIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="14" r="4" />
      <path d="M11 11 20 2M16 6l3 3M13 9l2 2" />
    </svg>
  );
}
function ServerOffIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="7" rx="1.5" />
      <rect x="3" y="13" width="18" height="7" rx="1.5" />
      <path d="M7 7.5h.01M7 16.5h.01M2.5 2.5l19 19" />
    </svg>
  );
}

// ── At-a-glance facts, rendered as cards before the legal text ──────────────

const GLANCE = [
  {
    icon: <DeviceIcon />,
    title: 'Stays on your device',
    body: 'Rules, settings, progress — stored in your browser, nowhere else.',
    cls: 'sketch tilt-3',
  },
  {
    icon: <ServerOffIcon />,
    title: 'No LeetMeow servers',
    body: 'There is no backend. We could not see your data if we wanted to.',
    cls: 'sketch-alt',
  },
  {
    icon: <EyeOffIcon />,
    title: 'Nothing collected',
    body: 'No analytics, no tracking, no accounts, no ads. Ever.',
    cls: 'sketch tilt-2',
  },
  {
    icon: <KeyIcon />,
    title: 'AI hints are opt-in',
    body: 'Your own Gemini key, sent straight to Google — never through us.',
    cls: 'sketch-alt tilt-1',
  },
] as const;

// ── Permissions table data ──────────────────────────────────────────────────

const PERMISSIONS = [
  {
    perm: 'storage',
    why: 'Save your rules, settings, and progress in the browser.',
  },
  {
    perm: 'declarativeNetRequest',
    why: 'Redirect blocked navigations to the challenge page. Chrome applies the rules itself; LeetMeow does not read your traffic.',
  },
  {
    perm: 'webNavigation + tabs',
    why: 'Notice navigations to blocked sites (including single-page apps) and redirect or close that tab.',
  },
  {
    perm: 'alarms',
    why: 'Expire your timed unlocks on schedule.',
  },
  {
    perm: '<all_urls>',
    why: 'You can block any site, so the extension must be able to act on any site. It only acts on sites matching your own rules.',
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main" className="px-6 pt-28 sm:pt-32">
        <div className="mx-auto max-w-[880px]">
          {/* ── Visual hero ── */}
          <div className="text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/leetmeow.png" alt="" className="tilt-1 mx-auto h-14 w-14" />
            <h1 className="mt-4 text-[clamp(2rem,4.4vw,2.8rem)] font-extrabold tracking-tight text-ink">
              Your data <span className="hand-underline">never leaves home</span>.
            </h1>
            <p className="mx-auto mt-3 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft">
              LeetMeow runs entirely in your browser. No servers, no analytics, no
              accounts — there is nothing to leak, sell, or subpoena.
            </p>
            <p className="mt-4 font-mono text-[12px] text-muted">
              Privacy Policy · last updated June 9, 2026
            </p>
          </div>

          {/* ── At a glance ── */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GLANCE.map((g) => (
              <div key={g.title} className={`${g.cls} bg-paper p-5`}>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink text-ink">
                  {g.icon}
                </div>
                <h2 className="mt-3 text-[16px] font-bold text-ink">{g.title}</h2>
                <p className="mt-1 text-[14px] leading-relaxed text-muted">{g.body}</p>
              </div>
            ))}
          </div>

          {/* ── Data-flow diagram: everything stays inside the browser ── */}
          <div className="sketch-soft mt-10 bg-paper px-6 py-8">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-6">
              {/* Browser bubble */}
              <div className="sketch flex flex-col items-center gap-2 bg-bg px-8 py-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  your browser
                </span>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {['rules', 'settings', 'progress', 'streaks'].map((d) => (
                    <span
                      key={d}
                      className="rounded-full border-[1.5px] border-ink px-3 py-1 font-mono text-[11px] text-ink"
                      style={{ borderRadius: '14px 8px 16px 10px / 10px 16px 8px 14px' }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
              {/* Crossed arrow out */}
              <div className="flex flex-col items-center gap-1" aria-hidden="true">
                <svg width="64" height="28" viewBox="0 0 64 28" fill="none" className="text-faint">
                  <path d="M4 14 H52 M52 14 l-8 -6 M52 14 l-8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="3 5" />
                  <path d="M22 4 42 24M42 4 22 24" stroke="#b3503e" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <span className="font-mono text-[10px] text-muted">nothing sent</span>
              </div>
              {/* The internet */}
              <div className="flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-line px-8 py-6">
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  the internet
                </span>
                <span className="text-[14px] text-muted">no LeetMeow server exists</span>
              </div>
            </div>
          </div>

          {/* ── Full policy ── */}
          <article className="legal mx-auto mt-14 max-w-[720px]">
            <h2>Who we are</h2>
            <p>
              LeetMeow (&ldquo;LeetMeow&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) is a free, open-source Chrome
              extension that gates distracting websites behind short coding
              challenges. This policy explains what data the extension handles and
              how. It applies to the LeetMeow browser extension and this website.
              Because the source is{' '}
              <a
                href="https://github.com/Jeremyliu-621/leet"
                target="_blank"
                rel="noopener noreferrer"
              >
                public on GitHub
              </a>
              , every claim below can be verified in the code.
            </p>

            <h2>What LeetMeow stores</h2>
            <p>
              Everything below is created by you, for you, and kept in your browser
              through Chrome&rsquo;s extension storage. We never receive it.
            </p>
            <ul>
              <li>
                <strong>Block rules</strong> — the domains, URLs, and keywords you
                choose to block.
              </li>
              <li>
                <strong>Preferences</strong> — challenge difficulty, problem
                categories, time limits, unlock duration, and what happens when you
                fail.
              </li>
              <li>
                <strong>Commitment locks</strong> — an optional settings password
                (stored only as a one-way hash, never in plain text) and an
                optional accountability-partner code.
              </li>
              <li>
                <strong>Progress</strong> — your streaks, solved-problem history,
                and the active &ldquo;unlock tokens&rdquo; that grant timed access after you
                solve a problem.
              </li>
              <li>
                <strong>AI settings</strong> — if you use AI hints, your Google
                Gemini API key, stored only on the local device. It is never synced
                and never sent to us.
              </li>
            </ul>

            <h2>Where it&rsquo;s stored</h2>
            <p>Chrome gives extensions two storage areas, and LeetMeow uses both:</p>
            <ul>
              <li>
                <strong>Local storage</strong> (<code>chrome.storage.local</code>) —
                stays on the device you&rsquo;re using. Your API key and larger or
                fast-changing data (solve history, unlock tokens) live here.
              </li>
              <li>
                <strong>Synced storage</strong> (<code>chrome.storage.sync</code>) —
                your rules and settings, so they stay consistent across the Chrome
                profiles you&rsquo;re signed into. Chrome performs this sync through your
                Google account under{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google&rsquo;s Privacy Policy
                </a>
                . LeetMeow has no access to that account or those sync servers.
              </li>
            </ul>
            <p>
              Either way, there is no LeetMeow-operated server or database. We
              cannot see your rules, your code, or your progress.
            </p>

            <h2>What we don&rsquo;t collect</h2>
            <ul>
              <li>
                <strong>No browsing history.</strong> LeetMeow checks the page
                you&rsquo;re on against your block rules locally, in the moment, to decide
                whether to show a challenge. It does not log, store, or transmit the
                sites you visit.
              </li>
              <li>No accounts, names, or email addresses.</li>
              <li>No analytics, telemetry, fingerprinting, or advertising.</li>
              <li>
                We never sell or share your data. There is nothing collected to
                sell.
              </li>
            </ul>

            <h2>This website</h2>
            <p>
              This site is a static page. It sets no cookies, runs no analytics,
              and has no sign-in. The interactive editor demo on the homepage runs
              your code locally in your own browser tab — nothing you type is
              transmitted or retained.
            </p>

            <h2>AI hints and Google Gemini</h2>
            <p>
              AI hints are off by default. If you enable them and enter your own
              Google Gemini API key, then each time you ask for a hint your browser
              sends the current problem and the code you&rsquo;ve written in the editor
              directly to Google&rsquo;s Generative Language (Gemini) API, authenticated
              with your key. This request goes from your browser straight to Google —
              it does not pass through any LeetMeow server, and we never see your key
              or your code.
            </p>
            <p>
              That data is then handled by Google under the{' '}
              <a
                href="https://ai.google.dev/gemini-api/terms"
                target="_blank"
                rel="noopener noreferrer"
              >
                Gemini API Terms
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
              . If you never enter a key, no problem or code data ever leaves your
              browser.
            </p>

            <h2>Permissions we request, and why</h2>
            <p>
              Chrome requires LeetMeow to ask for a few permissions. Each is used
              only to make the blocking work, entirely on your device:
            </p>
          </article>

          {/* Permissions table — visual, outside the prose flow */}
          <div className="mx-auto mt-6 max-w-[720px]">
            <div className="sketch-soft overflow-hidden bg-paper">
              {PERMISSIONS.map((p, i) => (
                <div
                  key={p.perm}
                  className={`grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6 ${
                    i > 0 ? 'border-t border-line' : ''
                  }`}
                >
                  <code className="self-start justify-self-start rounded bg-[rgba(61,61,61,0.08)] px-2 py-1 font-mono text-[12.5px] font-semibold text-ink">
                    {p.perm}
                  </code>
                  <p className="text-[14.5px] leading-relaxed text-ink-soft">{p.why}</p>
                </div>
              ))}
            </div>
          </div>

          <article className="legal mx-auto mt-4 max-w-[720px]">
            <h2>Keeping and deleting your data</h2>
            <p>
              Your data stays until you remove it. You can delete individual rules
              and clear settings from the extension&rsquo;s options page. Uninstalling
              LeetMeow removes its local data from that device; synced settings are
              governed by your Chrome account and clear according to Chrome&rsquo;s sync
              behavior. To remove your Gemini API key, clear it in Settings or
              uninstall the extension.
            </p>

            <h2>Children</h2>
            <p>
              LeetMeow is a productivity tool for developers and students and is not
              directed to children under 13.
            </p>

            <h2>Changes to this policy</h2>
            <p>
              If we change how LeetMeow handles data, we&rsquo;ll update this page and the
              &ldquo;last updated&rdquo; date above. Material changes will also be reflected in
              the extension&rsquo;s Chrome Web Store listing.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this policy or your data? Reach us at{' '}
              <a href="mailto:jeremyliu621@gmail.com">jeremyliu621@gmail.com</a> or{' '}
              <a href="mailto:ttethanyang@gmail.com">ttethanyang@gmail.com</a>.
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
