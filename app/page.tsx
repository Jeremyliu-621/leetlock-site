import { Nav } from './components/nav';
import { Challenge } from './components/challenge';

const GITHUB_URL = 'https://github.com/Jeremyliu-621/leet';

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

          <p className="mx-auto mt-4 text-[19px] leading-relaxed text-ink-soft sm:whitespace-nowrap">
            LeetMeow blocks sites until you do a LeetMeow question first.
          </p>

          <div className="mt-7 flex items-center justify-center gap-4">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch inline-flex h-11 items-center bg-ink px-6 text-[15px] font-bold text-bg transition-transform hover:-translate-y-0.5"
            >
              Get LeetLock →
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

      {/* Full-width window */}
      <div className="mx-auto mt-12 max-w-page sm:mt-14">
        <Challenge />
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: '1', t: 'Block', d: 'Add the sites that eat your day.', cls: 'sketch tilt-3' },
    { n: '2', t: 'Solve', d: 'Each visit costs one coding problem.', cls: 'sketch-alt' },
    { n: '3', t: 'Unlock', d: 'Pass the tests, earn timed access.', cls: 'sketch tilt-2' },
  ] as const;

  return (
    <section className="px-6 pt-24 sm:pt-32">
      <div className="mx-auto max-w-page">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
          How it works
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className={`${s.cls} bg-paper p-6`}>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink text-[16px] font-extrabold text-ink">
                {s.n}
              </div>
              <h3 className="mt-4 text-xl font-bold text-ink">{s.t}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                {s.d}
              </p>
            </div>
          ))}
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
              Get LeetLock →
            </a>
          </div>
          <p className="mt-5 font-mono text-[12px] text-faint">
            free · open source · MIT
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-20 px-6 py-8">
      <div className="mx-auto flex max-w-page items-center justify-between border-t border-line pt-6">
        <div className="flex items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/leetmeow.png" alt="" className="h-6 w-6" />
          <span className="font-bold text-ink">LeetLock</span>
          <span className="text-muted">· MIT © 2026</span>
        </div>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[15px] text-muted transition-colors hover:text-ink"
        >
          GitHub →
        </a>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
