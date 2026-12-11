import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config/site';

/* No per-app URLs here. The apps are listed on the landing page and each one
   links straight out to wherever it actually lives, so there is nothing of
   ours at /apps/<id> to crawl. The privacy policies below are real pages and
   are linked from live store listings, so they stay. */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL;
  const now = new Date();

  const privacy: MetadataRoute.Sitemap = [
    'botornot',
    'bumboo',
    'calendify',
    'minutely',
    'pitchplease',
    'screenful',
    'textpert',
  ].map((id) => ({
    url: `${base}/apps/${id}/privacy`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }));

  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...privacy,
    { url: `${base}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    /* The games and game-dev back-catalogue, which had its own domain until
       spark-games.co.uk was retired. Real pages of ours, so they are crawled
       here; the individual products still live on third-party storefronts and
       have no page of their own, exactly as the apps above do not. */
    { url: `${base}/gaming`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/gaming/team`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    {
      url: `${base}/gaming/careers`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.6,
    },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];
}
