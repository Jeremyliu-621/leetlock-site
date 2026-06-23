// Homepage FAQ — answer-first, short answers, phrased as real searched questions
// (research/02). Shared between the visible <FAQ> section and the FAQPage schema,
// so the marked-up content always matches what's on the page.

export const HOME_FAQ: { q: string; a: string }[] = [
  {
    q: 'What is LeetMeow?',
    a: 'LeetMeow is a free, open-source Chrome extension that blocks distracting sites like YouTube, Reddit, X, Instagram, and TikTok behind a coding problem. Solve one problem and you earn 10 minutes on the blocked site. Fail, and the tab closes.',
  },
  {
    q: 'How does earning distraction time work?',
    a: 'When you open a site on your block list, LeetMeow intercepts the tab and shows a coding challenge in a real in-browser editor. Submit a correct solution and it hands you a timed unlock — 10 minutes by default. When the timer runs out, the site locks again until you solve another problem.',
  },
  {
    q: 'Is LeetMeow free?',
    a: 'Yes. LeetMeow is completely free and open source under the MIT license. There are no accounts, no subscriptions, and no ads.',
  },
  {
    q: 'Does LeetMeow track me or collect my data?',
    a: 'No. Everything runs locally in your browser — your rules, settings, streaks, and solve history never leave your device. There is no LeetMeow server, no analytics, and no tracking. AI hints are optional and use your own Google Gemini API key, sent straight to Google, never through us.',
  },
  {
    q: 'What kind of problems does it give me?',
    a: 'Both data-structures-and-algorithms questions and debugging questions. You can filter by difficulty, topic, mode, and curated list — including Blind 75 and NeetCode 150 — so the practice matches what you are studying for.',
  },
  {
    q: 'Who is LeetMeow for?',
    a: 'Programmers and CS students who lose hours to doomscrolling and want their distraction time to cost something useful. Every break you take doubles as interview-style practice, so the time still moves you forward.',
  },
];
