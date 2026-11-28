import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config/site';

export default function robots(): MetadataRoute.Robots {
  const base = SITE_URL;
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/privacy', '/terms', '/contact', '/llms.txt', '/llms-full.txt'],
        disallow: ['/dashboard/', '/api/', '/error'],
      },
      // AI retrieval crawlers (search/citation)
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Google-Extended', allow: '/' },
      { userAgent: 'Applebot-Extended', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      // AI training crawlers
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'anthropic-ai', allow: '/' },
      // Common Crawl: the corpus many smaller AI products and RAG pipelines
      // retrieve from, so blocking it costs reach and protects nothing.
      { userAgent: 'CCBot', allow: '/' },
      // Block low-value scrapers
      { userAgent: 'Bytespider', disallow: '/' },
    ],
    sitemap: `${base}/sitemap.xml`,
  };
}
