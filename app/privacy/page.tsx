import type { Metadata } from 'next';
import { Nav } from '../components/nav';
import { Footer } from '../components/footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — LeetMeow',
  description:
    'How LeetMeow handles your data. Short version: it stays on your device.',
};

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main className="px-6 pt-28 sm:pt-32">
        <article className="legal mx-auto max-w-[720px]">
          <h1 className="text-[clamp(2rem,4.4vw,2.8rem)] font-extrabold tracking-tight text-ink">
            Privacy Policy
          </h1>
          <p className="mt-2 font-mono text-[13px] text-faint">
            Last updated: June 6, 2026
          </p>

          <div className="sketch-soft mt-8 bg-paper p-5">
            <p className="my-0">
              <strong>The short version.</strong> LeetMeow runs entirely in your
              browser. Your blocked sites, settings, and progress are stored on
              your own device and your own Chrome account. There is no LeetMeow
              server, no analytics, no tracking, and no ads. The only time any
              data leaves your browser is if you choose to use AI hints with your
              own Google Gemini API key — and then it goes straight to Google, not
              to us.
            </p>
          </div>

          <h2>Who we are</h2>
          <p>
            LeetMeow (“LeetMeow”, “we”, “us”) is a free, open-source Chrome
            extension that gates distracting websites behind short coding
            challenges. This policy explains what data the extension handles and
            how. It applies to the LeetMeow browser extension and this website.
          </p>

          <h2>What LeetMeow stores</h2>
          <p>
            Everything below is created by you, for you, and kept in your browser
            through Chrome’s extension storage. We never receive it.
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
              and the active “unlock tokens” that grant timed access after you
              solve a problem.
            </li>
            <li>
              <strong>AI settings</strong> — if you use AI hints, your Google
              Gemini API key, stored only on the local device. It is never synced
              and never sent to us.
            </li>
          </ul>

          <h2>Where it’s stored</h2>
          <p>Chrome gives extensions two storage areas, and LeetMeow uses both:</p>
          <ul>
            <li>
              <strong>Local storage</strong> (<code>chrome.storage.local</code>) —
              stays on the device you’re using. Your API key and larger or
              fast-changing data (solve history, unlock tokens) live here.
            </li>
            <li>
              <strong>Synced storage</strong> (<code>chrome.storage.sync</code>) —
              your rules and settings, so they stay consistent across the Chrome
              profiles you’re signed into. Chrome performs this sync through your
              Google account under{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google’s Privacy Policy
              </a>
              . LeetMeow has no access to that account or those sync servers.
            </li>
          </ul>
          <p>
            Either way, there is no LeetMeow-operated server or database. We
            cannot see your rules, your code, or your progress.
          </p>

          <h2>What we don’t collect</h2>
          <ul>
            <li>
              <strong>No browsing history.</strong> LeetMeow checks the page
              you’re on against your block rules locally, in the moment, to decide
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

          <h2>AI hints and Google Gemini</h2>
          <p>
            AI hints are off by default. If you enable them and enter your own
            Google Gemini API key, then each time you ask for a hint your browser
            sends the current problem and the code you’ve written in the editor
            directly to Google’s Generative Language (Gemini) API, authenticated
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
          <ul>
            <li>
              <code>storage</code> — to save your rules, settings, and progress as
              described above.
            </li>
            <li>
              <code>declarativeNetRequest</code> — to redirect navigations to
              blocked sites to the challenge page. Chrome applies these rules
              itself; LeetMeow does not read your network traffic.
            </li>
            <li>
              <code>webNavigation</code> and <code>tabs</code> — to notice when you
              navigate to a blocked site (including in-page navigations within
              single-page apps) and to redirect or close that tab.
            </li>
            <li>
              <code>alarms</code> — to expire your timed unlocks on schedule.
            </li>
            <li>
              <strong>Access to all sites</strong> (<code>{'<all_urls>'}</code>) —
              because you can block any site, the extension must be able to run on
              any site you choose. It acts only on sites that match your own rules.
            </li>
          </ul>

          <h2>Keeping and deleting your data</h2>
          <p>
            Your data stays until you remove it. You can delete individual rules
            and clear settings from the extension’s options page. Uninstalling
            LeetMeow removes its local data from that device; synced settings are
            governed by your Chrome account and clear according to Chrome’s sync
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
            If we change how LeetMeow handles data, we’ll update this page and the
            “last updated” date above. Material changes will also be reflected in
            the extension’s Chrome Web Store listing.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this policy or your data? Reach us at{' '}
            <a href="mailto:jeremyliu621@gmail.com">jeremyliu621@gmail.com</a> or{' '}
            <a href="mailto:ttethanyang@gmail.com">ttethanyang@gmail.com</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
