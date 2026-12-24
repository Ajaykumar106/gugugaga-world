import { MetadataRoute } from 'next';

const DISALLOWED = [
  '/api/',
  '/cart',
  '/checkout',
  '/account',
  '/wishlist',
  '/track-order',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: DISALLOWED,
      },
      // Explicitly welcome major search & AI/GEO answer-engine crawlers on public pages
      {
        userAgent: [
          'Googlebot',
          'Bingbot',
          'GPTBot',
          'OAI-SearchBot',
          'ClaudeBot',
          'PerplexityBot',
          'Google-Extended',
        ],
        allow: ['/', '/llms.txt'],
        disallow: DISALLOWED,
      },
    ],
    sitemap: 'https://www.gugugagaworld.com/sitemap.xml',
    host: 'https://www.gugugagaworld.com',
  };
}
