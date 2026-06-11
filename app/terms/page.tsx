import type { Metadata } from 'next';
import { Nav } from '../components/nav';
import { Footer } from '../components/footer';

export const metadata: Metadata = {
  title: 'Terms of Service — LeetMeow',
  description: 'The terms for using the LeetMeow extension and website.',
};

export default function TermsPage() {
  return (
    <>
      <Nav />
      <main id="main" className="px-6 pt-28 sm:pt-32">
        <article className="legal mx-auto max-w-[720px]">
          <h1 className="text-[clamp(2rem,4.4vw,2.8rem)] font-extrabold tracking-tight text-ink">
            Terms of Service
          </h1>
          <p className="mt-2 font-mono text-[12px] text-faint">
            last updated June 6, 2026
          </p>

          <h2>1. Acceptance</h2>
          <p>
            By installing or using the LeetMeow browser extension or this website
            (together, the “Service”), you agree to these Terms. If you don’t
            agree, please don’t use the Service.
          </p>

          <h2>2. What LeetMeow is</h2>
          <p>
            LeetMeow is a free, open-source Chrome extension that blocks websites
            you choose and asks you to solve a short coding problem to earn timed
            access. It’s a self-discipline aid — a source of friction, not a
            security control.
          </p>

          <h2>3. Honest limits</h2>
          <p>
            LeetMeow works within the constraints of the Chrome extension
            platform. It can add real friction to visiting distracting sites, but
            it <strong>cannot</strong> guarantee that you won’t access them. Any
            user can disable or remove a Chrome extension from{' '}
            <code>chrome://extensions</code>. Please don’t rely on LeetMeow as a
            parental control, a security boundary, or any safety-critical filter.
            It exists to help you, not to police you.
          </p>

          <h2>4. Your responsibilities</h2>
          <ul>
            <li>You decide which sites to block and how strict your settings are.</li>
            <li>
              You’re responsible for your own commitment-lock choices (passwords,
              partner codes, cooldowns). If you forget a password you set, we
              can’t recover it — it never leaves your device.
            </li>
            <li>
              You won’t misuse the Service or use it to violate the law or the
              rights of others.
            </li>
          </ul>

          <h2>5. AI hints and your API key</h2>
          <p>
            AI hints are optional and require your own Google Gemini API key. If
            you enable them, your use of Google’s API is governed by{' '}
            <a
              href="https://ai.google.dev/gemini-api/terms"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google’s Gemini API Terms
            </a>
            . You are responsible for your key, for keeping it secure, and for any
            usage or costs Google charges against it. See our{' '}
            <a href="/privacy">Privacy Policy</a> for what is sent and to whom.
          </p>

          <h2>6. Open source and license</h2>
          <p>
            LeetMeow is released under the MIT License. The source is available at{' '}
            <a
              href="https://github.com/Jeremyliu-621/leet"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/Jeremyliu-621/leet
            </a>
            . The coding problems shipped with LeetMeow are authored for the
            project; LeetMeow is not affiliated with, endorsed by, or connected to
            LeetCode or any other platform.
          </p>

          <h2>7. No warranty</h2>
          <p>
            The Service is provided “as is” and “as available”, without warranties
            of any kind, express or implied, including merchantability, fitness for
            a particular purpose, and non-infringement. We don’t warrant that the
            Service will be uninterrupted, error-free, or that it will block any
            particular site.
          </p>

          <h2>8. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, the developers of LeetMeow
            will not be liable for any indirect, incidental, or consequential
            damages, or for any lost time, productivity, data, or API costs,
            arising out of your use of (or inability to use) the Service.
          </p>

          <h2>9. Governing law</h2>
          <p>
            LeetMeow is available to people anywhere in the world. These Terms are
            governed by the laws of the Province of Ontario and the federal laws of
            Canada that apply there, without regard to conflict-of-law rules, and
            the courts located in Ontario will have jurisdiction over any dispute —
            except where the mandatory consumer-protection laws of your own country
            or region give you rights that cannot be waived, which continue to
            apply to you.
          </p>

          <h2>10. Changes</h2>
          <p>
            We may update the Service and these Terms over time. When we do, we’ll
            update the “last updated” date above. Continuing to use the Service
            after changes take effect means you accept the revised Terms.
          </p>

          <h2>11. Contact</h2>
          <p>
            Questions about these Terms? Reach us at{' '}
            <a href="mailto:jeremyliu621@gmail.com">jeremyliu621@gmail.com</a> or{' '}
            <a href="mailto:ttethanyang@gmail.com">ttethanyang@gmail.com</a>.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}
