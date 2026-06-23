// Shared shell for a single blog post: breadcrumb, title block, prose body,
// cross-links, a product CTA, and the BlogPosting + BreadcrumbList JSON-LD.
// Body content is passed as children (authored in app/blog/_content.tsx).

import { Nav } from './nav';
import { Footer } from './footer';
import { JsonLd } from './json-ld';
import { SITE_URL, GITHUB_URL, graph, organizationSchema } from '../lib/site';
import { getPost, type PostMeta } from '../blog/posts';

function formatDate(iso: string): string {
  // Stable, locale-independent formatting so the static export is deterministic.
  const [y, m, d] = iso.split('-').map(Number);
  const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  return `${months[m - 1]} ${d}, ${y}`;
}

function blogPostingSchema(meta: PostMeta) {
  const url = `${SITE_URL}/blog/${meta.slug}`;
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: meta.title,
    description: meta.description,
    datePublished: meta.date,
    dateModified: meta.dateModified ?? meta.date,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    image: `${SITE_URL}/og.png`,
    keywords: meta.keywords.join(', '),
    mainEntityOfPage: url,
    url,
    isAccessibleForFree: true,
  };
}

function breadcrumbSchema(meta: PostMeta) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: meta.title, item: `${SITE_URL}/blog/${meta.slug}` },
    ],
  };
}

export function BlogArticle({ meta, children }: { meta: PostMeta; children: React.ReactNode }) {
  const related = meta.related.map(getPost).filter((p): p is PostMeta => Boolean(p));

  return (
    <>
      <JsonLd
        data={graph(organizationSchema, blogPostingSchema(meta), breadcrumbSchema(meta))}
      />
      <Nav />
      <main id="main" className="px-6 pt-28 sm:pt-32">
        <article className="mx-auto max-w-[720px]">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="font-mono text-[12px] text-muted">
            <a href="/" className="hover:text-ink">Home</a>
            <span className="mx-1.5" aria-hidden="true">/</span>
            <a href="/blog" className="hover:text-ink">Blog</a>
          </nav>

          {/* Header */}
          <header className="mt-5">
            <div className="flex items-center gap-3 font-mono text-[12px] text-muted">
              <span className="rounded-full border-[1.5px] border-ink px-2.5 py-0.5 text-ink">
                {meta.tag}
              </span>
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{meta.readingTime}</span>
            </div>
            <h1 className="mt-4 text-[clamp(1.9rem,4.2vw,2.6rem)] font-extrabold leading-[1.12] tracking-tight text-ink">
              {meta.title}
            </h1>
            {/* Answer-first lead — the part most likely to be extracted/quoted. */}
            <p className="mt-5 border-l-[3px] border-ink pl-5 text-[18px] leading-relaxed text-ink-soft">
              {meta.lead}
            </p>
          </header>

          {/* Body */}
          <div className="prose mt-10">{children}</div>

          {/* CTA back to the product */}
          <div className="sketch mt-14 bg-paper px-6 py-8 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/leetmeow.png" alt="" className="tilt-2 mx-auto h-12 w-12" />
            <p className="mx-auto mt-4 max-w-[30ch] text-[18px] font-bold leading-snug text-ink">
              Put a price on your distractions.
            </p>
            <p className="mx-auto mt-2 max-w-[42ch] text-[14.5px] leading-relaxed text-muted">
              LeetMeow gates YouTube, Reddit, and the rest behind one coding problem.
              Free, open source, runs entirely on your device.
            </p>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sketch mt-5 inline-flex h-11 items-center bg-ink px-6 text-[15px] font-bold text-bg transition-transform hover:-translate-y-0.5"
            >
              Get LeetMeow →
            </a>
          </div>

          {/* Related */}
          {related.length > 0 && (
            <div className="mt-14 border-t border-line pt-8">
              <h2 className="text-[1.1rem] font-bold text-ink">Keep reading</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <a
                    key={r.slug}
                    href={`/blog/${r.slug}`}
                    className="sketch-soft block bg-paper p-5 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="font-mono text-[11px] text-muted">{r.tag}</span>
                    <h3 className="mt-1.5 text-[16px] font-bold leading-snug text-ink">{r.title}</h3>
                  </a>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
