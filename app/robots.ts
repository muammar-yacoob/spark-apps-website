import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config/site';

/**
 * Paths no crawler should spend a request on: the signed-in app, the API
 * surface and the error page.
 *
 * Shared by every group rather than written once under `*`, because a crawler
 * obeys only the single most specific group that matches its token and ignores
 * every other one (RFC 9309, and Google's own documentation says the same).
 * So the named AI groups below used to carry `Allow: /` and nothing else,
 * which did not inherit these three lines: every answer engine named here was
 * being invited into /api/ and /error while the generic `*` group it
 * never reads was the only thing refusing them.
 */
const DISALLOW = ['/api/', '/error'];

const AI_AGENTS = [
  // AI retrieval crawlers (search/citation)
  'OAI-SearchBot',
  'ChatGPT-User',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'ClaudeBot',
  // AI training crawlers
  'GPTBot',
  'anthropic-ai',
  // Common Crawl: the corpus many smaller AI products and RAG pipelines
  // retrieve from, so blocking it costs reach and protects nothing.
  'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL;
  return {
    rules: [
      {
        userAgent: '*',
        // /api/mark/ is the favicon; search engines only show one they may crawl.
        allow: ['/', '/privacy', '/terms', '/contact', '/llms.txt', '/llms-full.txt', '/api/mark/'],
        disallow: DISALLOW,
      },
      ...AI_AGENTS.map((userAgent) => ({ userAgent, allow: '/', disallow: DISALLOW })),
      // Block low-value scrapers
      { userAgent: 'Bytespider', disallow: '/' },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
