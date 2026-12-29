import type { NextConfig } from "next";

const shopifyHost = (
  process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ||
  process.env.SHOPIFY_DOMAIN ||
  'hnx15w-m0.myshopify.com'
).replace(/^https?:\/\//i, '').replace(/\/+$/, '');

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      {
        // Enforce single canonical host: permanently redirect bare gugugagaworld.com -> www.gugugagaworld.com (308)
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'gugugagaworld.com',
          },
        ],
        destination: 'https://www.gugugagaworld.com/:path*',
        permanent: true,
      },
      {
        // CRITICAL: Shopify sets gugugagaworld.com as primary domain,
        // so checkout URLs point to Vercel instead of Shopify.
        // This server-side redirect catches them and sends users to the real Shopify checkout.
        source: '/cart/c/:path*',
        destination: `https://${shopifyHost}/cart/c/:path*`,
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        // Security headers for all routes
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Content-Security-Policy',
            value: "upgrade-insecure-requests; default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.youtube.com https://www.googletagmanager.com https://fonts.googleapis.com https://pagead2.googlesyndication.com https://www.googletagservices.com https://adservice.google.com https://googleads.g.doubleclick.net https://fundingchoicesmessages.google.com https://tpc.googlesyndication.com https://va.vercel-scripts.com https://ep2.adtrafficquality.google https://www.17track.net https://*.17track.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.17track.net https://*.17track.net; img-src 'self' data: blob: https://cdn.shopify.com https://img.youtube.com https://ui-avatars.com https://*.googleusercontent.com https://images.unsplash.com https://*.google-analytics.com https://*.googletagmanager.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://ep1.adtrafficquality.google https://www.17track.net https://*.17track.net; font-src 'self' https://fonts.gstatic.com https://fonts.googleapis.com https://*.17track.net; frame-src https://www.youtube.com https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://fundingchoicesmessages.google.com https://ep2.adtrafficquality.google https://www.google.com https://www.17track.net https://*.17track.net; connect-src 'self' https://*.myshopify.com https://*.shopify.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net https://fundingchoicesmessages.google.com https://ep1.adtrafficquality.google https://ep2.adtrafficquality.google https://vitals.vercel-insights.com https://www.17track.net https://*.17track.net; media-src 'self' https://www.youtube.com;",
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
      {
        // Cache-control for static assets
        source: '/images/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        // Cache-control for font files
        source: '/fonts/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
