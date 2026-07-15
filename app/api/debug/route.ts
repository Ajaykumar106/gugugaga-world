import { NextResponse } from 'next/server';

export async function GET() {
  const domain =
    process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ||
    process.env.SHOPIFY_DOMAIN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
    process.env.SHOPIFY_STORE_DOMAIN ||
    'NOT SET';

  const token =
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_TOKEN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    'NOT SET';

  const endpoint = domain !== 'NOT SET'
    ? `https://${domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '')}/api/2025-04/graphql.json`
    : 'NOT CONFIGURED';

  // Try a live ping to Shopify
  let shopifyStatus = 'NOT TESTED';
  let shopifyError = null;
  let productCount = 0;

  if (domain !== 'NOT SET' && token !== 'NOT SET') {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': token,
        },
        body: JSON.stringify({
          query: `{ products(first: 5) { edges { node { id title } } } }`,
        }),
        cache: 'no-store',
      });

      const json = await res.json();

      if (json.errors) {
        shopifyStatus = 'GRAPHQL_ERROR';
        shopifyError = json.errors[0]?.message;
      } else if (json.data?.products?.edges) {
        shopifyStatus = 'CONNECTED ✅';
        productCount = json.data.products.edges.length;
      } else {
        shopifyStatus = 'UNEXPECTED_RESPONSE';
        shopifyError = JSON.stringify(json);
      }
    } catch (e: any) {
      shopifyStatus = 'FETCH_ERROR';
      shopifyError = e.message;
    }
  }

  return NextResponse.json({
    env: {
      NEXT_PUBLIC_SHOPIFY_DOMAIN: process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ? '✅ SET' : '❌ MISSING',
      SHOPIFY_DOMAIN: process.env.SHOPIFY_DOMAIN ? '✅ SET' : '❌ MISSING',
      NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ? '✅ SET' : '❌ MISSING',
      SHOPIFY_STORE_DOMAIN: process.env.SHOPIFY_STORE_DOMAIN ? '✅ SET' : '❌ MISSING',
      NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ? '✅ SET' : '❌ MISSING',
      SHOPIFY_STOREFRONT_TOKEN: process.env.SHOPIFY_STOREFRONT_TOKEN ? '✅ SET' : '❌ MISSING',
      NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ? '✅ SET' : '❌ MISSING',
      SHOPIFY_STOREFRONT_ACCESS_TOKEN: process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ? '✅ SET' : '❌ MISSING',
    },
    resolved: {
      domain: domain !== 'NOT SET' ? domain : '❌ NO DOMAIN FOUND',
      token: token !== 'NOT SET' ? token.substring(0, 8) + '...' : '❌ NO TOKEN FOUND',
      endpoint,
    },
    shopify: {
      status: shopifyStatus,
      productCount,
      error: shopifyError,
    },
  });
}
