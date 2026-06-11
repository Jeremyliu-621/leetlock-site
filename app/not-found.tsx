import Link from 'next/link';
import { Nav } from './components/nav';
import { Footer } from './components/footer';

// The 404 leans on the product's own vocabulary: a page you can't reach,
// presented like the extension's calm Locked interstitial.

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main id="main" className="flex flex-1 items-center px-6 pt-24 sm:pt-28">
        <div className="mx-auto w-full max-w-[520px] pb-16 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/leetmeow.png" alt="" className="tilt-1 mx-auto h-16 w-16" />
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            404
          </p>
          <h1 className="mt-4 text-[clamp(1.8rem,4vw,2.4rem)] font-extrabold tracking-tight text-ink">
            This page is <span className="hand-underline">locked</span>.
          </h1>
          <p className="mt-3 text-balance text-[16px] leading-relaxed text-ink-soft">
            Permanently, though — it doesn&apos;t exist. No challenge will unlock it.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/"
              className="sketch inline-flex h-11 items-center bg-ink px-6 text-[15px] font-bold text-bg transition-transform hover:-translate-y-0.5"
            >
              Back to the homepage
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
