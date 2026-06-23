import type { MetadataRoute } from 'next';
import { POSTS } from './blog/posts';

export const dynamic = 'force-static';

const BASE = 'https://leetmeow.vercel.app';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts: MetadataRoute.Sitemap = POSTS.map((p) => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: p.dateModified ?? p.date,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    { url: `${BASE}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/blog`, changeFrequency: 'weekly', priority: 0.8 },
    ...posts,
    { url: `${BASE}/privacy`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE}/terms`, changeFrequency: 'yearly', priority: 0.5 },
  ];
}
