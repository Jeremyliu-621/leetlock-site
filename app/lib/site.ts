// Single source of truth for site-wide constants, the canonical product
// description (the "entity sentence" — keep it identical everywhere so answer
// engines build one clean entity), and reusable JSON-LD schema objects.
// See research/03-structured-data-schema.md.

export const SITE_URL = 'https://leetmeow.vercel.app';
export const GITHUB_URL = 'https://github.com/Jeremyliu-621/leet';

// The canonical one-liner. Used in meta descriptions, schema, and on-page copy.
export const ENTITY_SENTENCE =
  'LeetMeow is a free, open-source Chrome extension that gates distracting sites behind coding problems — solve one to earn timed access.';

// The extension's real feature list (from the Chrome Web Store copy). Doubles as
// machine-readable featureList in schema and keyword-rich on-page copy.
export const FEATURE_LIST = [
  'Blocks distracting sites until you solve a coding problem',
  'One solved problem earns 10 minutes on a blocked site',
  'Real in-browser code editor with multiple languages and 10+ themes',
  'Both DSA and debugging questions',
  'Filter by difficulty, topic, curated list (Blind 75, NeetCode 150), and mode',
  'Optional AI hints using your own Google Gemini API key, stored only on your device',
  'Streaks, solve history, and time-invested tracking',
  'Runs entirely locally — no account, no tracking, no analytics',
];

// ── Reusable schema fragments ───────────────────────────────────────────────

export const organizationSchema = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'LeetMeow',
  url: SITE_URL,
  logo: `${SITE_URL}/brand/leetmeow.png`,
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'LeetMeow',
  url: SITE_URL,
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export const softwareApplicationSchema = {
  '@type': 'SoftwareApplication',
  '@id': `${SITE_URL}/#software`,
  name: 'LeetMeow',
  description: ENTITY_SENTENCE,
  applicationCategory: 'BrowserApplication',
  operatingSystem: 'Chrome',
  url: SITE_URL,
  downloadUrl: GITHUB_URL,
  isAccessibleForFree: true,
  featureList: FEATURE_LIST,
  // Free + open source. No aggregateRating until we have a real one (see file 03).
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  publisher: { '@id': `${SITE_URL}/#organization` },
};

// Build a FAQPage schema from visible Q&A pairs. Only pass questions that are
// actually rendered on the page (research/03 — don't mark up hidden content).
export function faqSchema(qa: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: qa.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

// Wrap a list of schema objects in a single @graph document.
export function graph(...nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
