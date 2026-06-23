// Homepage FAQ. Native <details>/<summary> so it works with zero JS and stays
// accessible. The same Q&A drives the FAQPage schema in page.tsx — keep them in
// sync via the shared HOME_FAQ source (research/03: only mark up visible content).

import { HOME_FAQ } from '../lib/faqs';

export function FAQ() {
  return (
    <section id="faq" className="px-6 pt-24 sm:pt-32">
      <div className="mx-auto max-w-page">
        <h2 className="text-center text-[clamp(1.5rem,3vw,2rem)] font-extrabold tracking-tight text-ink">
          Common <span className="hand-underline">questions</span>
        </h2>

        <div className="mx-auto mt-8 max-w-[760px] space-y-3">
          {HOME_FAQ.map((item, i) => (
            <details
              key={item.q}
              className="sketch-soft group bg-paper px-5 py-4 [&_summary]:list-none"
              {...(i === 0 ? { open: true } : {})}
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-[16px] font-bold text-ink">
                {item.q}
                <svg
                  className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-open:rotate-45"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </summary>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
