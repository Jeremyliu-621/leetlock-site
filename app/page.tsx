import { Nav } from './components/nav';
import { Challenge } from './components/challenge';
import { Footer } from './components/footer';
import { BrowserDemo } from './components/browser-demo';
import { LockedScreen } from './components/cinematic/locked-screen';
import { BlockGraphic, SolveGraphic, UnlockGraphic } from './components/how-graphics';
import { Features } from './components/features';
import { FAQ } from './components/faq';
import { JsonLd } from './components/json-ld';
import { HOME_FAQ } from './lib/faqs';
import {
  GITHUB_URL,
  graph,
  softwareApplicationSchema,
  websiteSchema,
  organizationSchema,
  faqSchema,
} from './lib/site';

// Visual-first: the page is carried by recreated portions of the actual
// extension. Copy is kept to single lines wherever possible.

function Hero() {
  return (
    <section id="top" className="px-6 pt-24 sm:pt-28">
      <div className="mx-auto max-w-page">
        <div className="mx-auto max-w-[680px] text-center">
          <h1 className="text-[clamp(2.1rem,4.6vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.01em] text-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/leetmeow.png"
              alt=""
              className="tilt-1 mr-1 inline-block h-[0.9em] w-auto align-[-0.12em]"
            />
            Earn your <span className="hand-underline">distractions</span>.
          </h1>

          <div className="mt-7 flex items-center justify-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch inline-flex h-11 items-center bg-ink px-6 text-[15px] font-bold text-bg transition-transform hover:-translate-y-0.5"
            >
              Get LeetMeow →
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-semibold text-ink underline-offset-4 hover:underline"
            >
              View source
            </a>
          </div>
        </div>
      </div>

      {/* The film: a browser tries to reach YouTube and meets the gate. */}
      <div className="mx-auto mt-12 max-w-page sm:mt-14">
        <BrowserDemo />
        <p className="mt-4 text-center font-mono text-[12px] text-muted">
          every blocked site costs one problem
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: '1', t: 'Block', cls: 'sketch tilt-3', g: <BlockGraphic /> },
    { n: '2', t: 'Solve', cls: 'sketch-alt', g: <SolveGraphic /> },
    { n: '3', t: 'Unlock', cls: 'sketch tilt-2', g: <UnlockGraphic /> },
  ] as const;

  return (
    <section className="px-6 pt-24 sm:pt-32">
      <div className="mx-auto max-w-page">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
          How it works
        </h2>
        <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className={`${s.cls} flex flex-col bg-paper p-6`}>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink text-[16px] font-extrabold text-ink">
                  {s.n}
                </div>
                <h3 className="text-xl font-bold text-ink">{s.t}</h3>
              </div>
              <div className="mt-5 min-h-[180px] flex-1">{s.g}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CalmSection() {
  return (
    <section className="px-6 pt-24 sm:pt-32">
      <div className="mx-auto max-w-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          <div className="max-w-[420px]">
            <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
              Fail the challenge,
              <br />
              meet the <span className="hand-underline">calm</span> screen.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
              No nagging. No guilt trips. Just a locked door — and a way to earn the key.
            </p>
          </div>
          <LockedScreen domain="youtube.com" />
        </div>
      </div>
    </section>
  );
}

function YourTurn() {
  return (
    <section className="px-6 pt-24 sm:pt-32">
      <div className="mx-auto max-w-page">
        <h2 className="text-center text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
          Your turn — this one&apos;s <span className="hand-underline">real</span>.
        </h2>
        <div className="mt-8">
          <Challenge />
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="px-6 pt-24 sm:pt-32">
      <div className="mx-auto max-w-page">
        <div className="sketch bg-paper px-6 py-14 text-center">
          <img
            // eslint-disable-next-line @next/next/no-img-element
            src="/brand/leetmeow.png"
            alt=""
            className="tilt-2 mx-auto h-16 w-16"
          />
          <h2 className="mx-auto mt-5 max-w-[18ch] text-[clamp(1.7rem,3.6vw,2.5rem)] font-extrabold leading-[1.1] tracking-tight text-ink">
            Make distraction earn its keep.
          </h2>
          <div className="mt-7 flex justify-center">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch inline-flex h-12 items-center bg-ink px-7 text-[16px] font-bold text-bg transition-transform hover:-translate-y-0.5"
            >
              Get LeetMeow →
            </a>
          </div>
          <p className="mt-5 font-mono text-[12px] text-muted">
            free · open source · MIT
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          organizationSchema,
          websiteSchema,
          softwareApplicationSchema,
          faqSchema(HOME_FAQ),
        )}
      />
      <Nav />
      <main id="main">
        <Hero />
        <HowItWorks />
        <Features />
        <CalmSection />
        <YourTurn />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
