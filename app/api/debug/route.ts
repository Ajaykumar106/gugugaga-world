import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  // Check every possible variable name
  const allEnvChecks = {
    'NEXT_PUBLIC_SHOPIFY_DOMAIN': process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN,
    'SHOPIFY_DOMAIN': process.env.SHOPIFY_DOMAIN,
    'NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN': process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN,
    'SHOPIFY_STORE_DOMAIN': process.env.SHOPIFY_STORE_DOMAIN,
    'NEXT_PUBLIC_SHOPIFY_STOREFRONT_DOMAIN': process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_DOMAIN,
    'NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN': process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    'NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN': process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN,
    'SHOPIFY_STOREFRONT_ACCESS_TOKEN': process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    'SHOPIFY_STOREFRONT_TOKEN': process.env.SHOPIFY_STOREFRONT_TOKEN,
  };

  // Resolve which ones are actually set
  const domain =
    process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ||
    process.env.SHOPIFY_DOMAIN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
    process.env.SHOPIFY_STORE_DOMAIN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_DOMAIN ||
    null;

  const token =
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_TOKEN ||
    null;

  const cleanDomain = domain?.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  const endpoint = cleanDomain
    ? `https://${cleanDomain}/api/2025-04/graphql.json`
    : null;

  // Try a live ping to Shopify
  let shopifyStatus = 'NOT_TESTED';
  let shopifyError: string | null = null;
  let sampleProducts: string[] = [];
  let httpStatus: number | null = null;

  if (endpoint && token) {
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

      httpStatus = res.status;
      const json = await res.json();

      if (!res.ok) {
        shopifyStatus = `HTTP_ERROR_${res.status}`;
        shopifyError = `HTTP ${res.status}: ${res.statusText}`;
      } else if (json.errors?.length) {
        shopifyStatus = 'GRAPHQL_ERROR';
        shopifyError = json.errors[0]?.message;
      } else if (json.data?.products?.edges) {
        shopifyStatus = '✅ CONNECTED';
        sampleProducts = json.data.products.edges.map((e: any) => e.node.title);
      } else {
        shopifyStatus = 'UNEXPECTED_RESPONSE';
        shopifyError = JSON.stringify(json).substring(0, 200);
      }
    } catch (e: any) {
      shopifyStatus = 'FETCH_FAILED';
      shopifyError = e.message;
    }
  }

  const envStatus = Object.fromEntries(
    Object.entries(allEnvChecks).map(([key, val]) => [
      key,
      val ? `✅ SET (${val.substring(0, 12)}...)` : '❌ NOT SET',
    ])
  );

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    instructions: {
      vercel_env_vars_to_set: {
        'NEXT_PUBLIC_SHOPIFY_DOMAIN': 'gugugaga-world.myshopify.com',
        'NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN': 'your-token-from-shopify-admin',
      },
      how_to_get_token: 'Shopify Admin → Settings → Apps and sales channels → Develop apps → Your App → API credentials → Storefront API access token',
      after_adding_vars: 'You MUST redeploy on Vercel after adding env vars',
    },
    env_check: envStatus,
    resolved: {
      domain: domain || '❌ NO DOMAIN RESOLVED',
      token: token ? `✅ ${token.substring(0, 8)}...` : '❌ NO TOKEN RESOLVED',
      endpoint: endpoint || '❌ NO ENDPOINT',
    },
    shopify_live_test: {
      status: shopifyStatus,
      http_status: httpStatus,
      error: shopifyError,
      sample_products: sampleProducts,
    },
  }, { status: 200 });
}
