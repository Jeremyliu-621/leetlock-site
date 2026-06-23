// Blog post metadata registry. Kept free of JSX so sitemap.ts and schema can
// import it safely. Post bodies live in ./_content.tsx, keyed by the same slug.
// Newest-first ordering is derived from `date`. See research/04 for the strategy
// behind each post.

export type PostMeta = {
  slug: string;
  title: string;
  /** ≤ ~155 chars; used for meta description, OG, and the index card. */
  description: string;
  /** The answer-first lead shown under the H1 and quoted by answer engines. */
  lead: string;
  /** ISO date. dateModified defaults to this unless overridden. */
  date: string;
  dateModified?: string;
  readingTime: string;
  tag: string;
  keywords: string[];
  /** Slugs of 2 sibling posts to cross-link (research/04 internal-linking rule). */
  related: [string, string];
};

export const POSTS: PostMeta[] = [
  {
    slug: 'best-website-blocker-for-programmers',
    title: 'The Best Website Blocker Setup for Programmers (2026)',
    description:
      'Most blockers are built for everyone. Here’s how to set up a website blocker that fits how programmers actually work — and turns blocked time into practice.',
    lead: 'The best website blocker for a programmer isn’t the strictest one — it’s the one whose “cost to unlock” produces something useful. Block the five sites that eat your day, and make the price of entry a coding problem instead of a timer you’ll just wait out.',
    date: '2026-06-12',
    readingTime: '7 min read',
    tag: 'Tools',
    keywords: [
      'best website blocker for programmers',
      'website blocker for developers',
      'StayFocusd alternative',
      'Cold Turkey alternative',
      'Freedom alternative',
    ],
    related: ['do-website-blockers-work', 'daily-leetcode-habit'],
  },
  {
    slug: 'daily-leetcode-habit',
    title: 'How to Build a Daily LeetCode Habit That Actually Sticks',
    description:
      'A daily LeetCode habit fails when it relies on willpower. Here’s how to attach it to something you already do every day so it runs on autopilot.',
    lead: 'A daily LeetCode habit sticks when you stop relying on motivation and start attaching the problem to a trigger you already hit dozens of times a day — like opening a distracting site. One problem a day beats ten problems once a week, and consistency is the whole game.',
    date: '2026-06-09',
    readingTime: '8 min read',
    tag: 'Practice',
    keywords: [
      'daily leetcode habit',
      'practice leetcode every day',
      'leetcode routine',
      'coding interview prep habit',
    ],
    related: ['earn-your-screen-time', 'best-website-blocker-for-programmers'],
  },
  {
    slug: 'how-to-stop-doomscrolling',
    title: 'How to Stop Doomscrolling: A Developer’s Field Guide',
    description:
      'Doomscrolling isn’t a willpower problem — it’s a friction problem. Here’s how developers can design the scroll out of their day for good.',
    lead: 'You stop doomscrolling by adding friction in front of the feed and a reward for getting past it — not by promising yourself you’ll “just have more discipline.” The feed is engineered to beat your willpower, so the fix is environmental, not motivational.',
    date: '2026-06-03',
    readingTime: '7 min read',
    tag: 'Focus',
    keywords: [
      'how to stop doomscrolling',
      'how to stop scrolling',
      'stop wasting time online',
      'break social media habit',
    ],
    related: ['do-website-blockers-work', 'earn-your-screen-time'],
  },
  {
    slug: 'do-website-blockers-work',
    title: 'Do Website Blockers Actually Work? The Friction Model',
    description:
      'Most website blockers fail for the same reason. Understanding the friction model explains why — and what a blocker has to do to actually change your behavior.',
    lead: 'Website blockers work only to the degree that getting past them costs more than the distraction is worth. A blocker you can disable in two clicks adds almost no cost, so it almost never works. The fix isn’t a stricter wall — it’s a more meaningful toll.',
    date: '2026-05-27',
    readingTime: '6 min read',
    tag: 'Focus',
    keywords: [
      'do website blockers work',
      'why website blockers fail',
      'best way to block distractions',
      'friction model focus',
    ],
    related: ['how-to-stop-doomscrolling', 'earn-your-screen-time'],
  },
  {
    slug: 'earn-your-screen-time',
    title: 'Earn Your Screen Time: Turning Distraction Into Deliberate Practice',
    description:
      'What if every break you took made you a better engineer? The case for taxing your distractions with deliberate practice instead of guilt.',
    lead: 'Instead of trying to eliminate distraction, put a price on it: make every break cost one coding problem. You still get the break — but the time it would have wasted now goes into deliberate practice, so the trade stops being pure loss and starts compounding.',
    date: '2026-05-20',
    readingTime: '6 min read',
    tag: 'Philosophy',
    keywords: [
      'earn screen time by coding',
      'deliberate practice',
      'productive procrastination',
      'gamified focus',
    ],
    related: ['daily-leetcode-habit', 'do-website-blockers-work'],
  },
];

export const POSTS_BY_DATE = [...POSTS].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string): PostMeta | undefined {
  return POSTS.find((p) => p.slug === slug);
}
