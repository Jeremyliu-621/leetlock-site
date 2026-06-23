import type { Metadata } from 'next';
import { Nav } from '../components/nav';
import { Footer } from '../components/footer';
import { JsonLd } from '../components/json-ld';
import { SITE_URL, graph, organizationSchema } from '../lib/site';
import { POSTS_BY_DATE } from './posts';

export const metadata: Metadata = {
  title: 'Blog — Focus, habits, and coding practice | LeetMeow',
  description:
    'Field notes on beating doomscrolling, building a daily coding habit, and turning distraction into deliberate practice — from the team behind LeetMeow.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'LeetMeow Blog — Focus, habits, and coding practice',
    description:
      'Beat doomscrolling, build a daily coding habit, and turn distraction into deliberate practice.',
    url: '/blog',
    type: 'website',
  },
};

function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[m - 1]} ${d}, ${y}`;
}

const blogSchema = {
  '@type': 'Blog',
  '@id': `${SITE_URL}/blog#blog`,
  name: 'LeetMeow Blog',
  url: `${SITE_URL}/blog`,
  description:
    'Field notes on focus, anti-procrastination, and coding practice habits for programmers.',
  publisher: { '@id': `${SITE_URL}/#organization` },
  blogPost: POSTS_BY_DATE.map((p) => ({
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    url: `${SITE_URL}/blog/${p.slug}`,
  })),
};

export default function BlogIndex() {
  const [featured, ...rest] = POSTS_BY_DATE;

  return (
    <>
      <JsonLd data={graph(organizationSchema, blogSchema)} />
      <Nav />
      <main id="main" className="px-6 pt-28 sm:pt-32">
        <div className="mx-auto max-w-page">
          {/* Header */}
          <div className="mx-auto max-w-[680px] text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/leetmeow.png" alt="" className="tilt-1 mx-auto h-14 w-14" />
            <h1 className="mt-4 text-[clamp(2rem,4.4vw,2.8rem)] font-extrabold tracking-tight text-ink">
              Focus, habits &amp; <span className="hand-underline">coding practice</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[52ch] text-[17px] leading-relaxed text-ink-soft">
              Field notes on beating doomscrolling, building a daily coding habit, and turning
              distraction into deliberate practice.
            </p>
          </div>

          {/* Featured (newest) */}
          <a
            href={`/blog/${featured.slug}`}
            className="sketch mt-12 block bg-paper p-7 transition-transform hover:-translate-y-0.5 sm:p-9"
          >
            <div className="flex items-center gap-3 font-mono text-[12px] text-muted">
              <span className="rounded-full border-[1.5px] border-ink px-2.5 py-0.5 text-ink">
                {featured.tag}
              </span>
              <time dateTime={featured.date}>{formatDate(featured.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{featured.readingTime}</span>
              <span className="ml-auto hidden font-bold text-ink sm:inline">Latest →</span>
            </div>
            <h2 className="mt-4 text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-[1.12] tracking-tight text-ink">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-ink-soft">
              {featured.description}
            </p>
          </a>

          {/* The rest */}
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <a
                key={p.slug}
                href={`/blog/${p.slug}`}
                className="sketch-soft flex flex-col bg-paper p-6 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-2.5 font-mono text-[11px] text-muted">
                  <span className="rounded-full border-[1.5px] border-ink px-2 py-0.5 text-ink">
                    {p.tag}
                  </span>
                  <time dateTime={p.date}>{formatDate(p.date)}</time>
                </div>
                <h3 className="mt-3 text-[18px] font-bold leading-snug text-ink">{p.title}</h3>
                <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-muted">
                  {p.description}
                </p>
                <span className="mt-4 text-[14px] font-semibold text-ink">Read →</span>
              </a>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
