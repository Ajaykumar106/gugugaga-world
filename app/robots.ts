import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/cart',
          '/checkout',
          '/account',
          '/orders',
          '/wishlist',
          '/track-order',
        ],
      },
    ],
    sitemap: 'https://www.gugugagaworld.com/sitemap.xml',
  };
}
