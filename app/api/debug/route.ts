import { NextResponse } from 'next/server';
import { getProducts } from '@/lib/shopify';

export const dynamic = 'force-dynamic';

async function testShopifyVersion(domain: string, token: string, version: string) {
  const endpoint = `https://${domain}/api/${version}/graphql.json`;
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': token,
      },
      body: JSON.stringify({
        query: `{ shop { name } products(first: 3) { edges { node { id title } } } }`,
      }),
      cache: 'no-store',
    });

    const text = await res.text();
    if (!res.ok) return { version, status: `HTTP_${res.status}`, error: text.substring(0, 150) };

    let json: any;
    try { json = JSON.parse(text); } catch { return { version, status: 'NON_JSON', error: text.substring(0, 150) }; }

    if (json.errors?.length) return { version, status: 'GRAPHQL_ERROR', error: json.errors[0].message };

    return {
      version,
      status: '✅ WORKS',
      shopName: json.data?.shop?.name,
      products: json.data?.products?.edges?.map((e: any) => e.node.title) || [],
    };
  } catch (e: any) {
    return { version, status: 'FETCH_ERROR', error: e.message };
  }
}

export async function GET() {
  const allEnvChecks: Record<string, string | undefined> = {
    'NEXT_PUBLIC_SHOPIFY_DOMAIN': process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN,
    'SHOPIFY_DOMAIN': process.env.SHOPIFY_DOMAIN,
    'NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN': process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    'NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN': process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN,
    'SHOPIFY_STOREFRONT_ACCESS_TOKEN': process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
    'SHOPIFY_STOREFRONT_TOKEN': process.env.SHOPIFY_STOREFRONT_TOKEN,
  };

  const domain = (
    process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ||
    process.env.SHOPIFY_DOMAIN || ''
  ).replace(/^https?:\/\//i, '').replace(/\/+$/, '');

  const token =
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_TOKEN || '';

  const envStatus = Object.fromEntries(
    Object.entries(allEnvChecks).map(([key, val]) => [
      key,
      val ? `✅ "${val.substring(0, 15)}..."` : '❌ NOT SET',
    ])
  );

  let apiTests: any[] = [];
  let getProductsResult: any = null;
  if (domain && token) {
    // Test multiple API versions to find the working one
    const versions = ['2024-10', '2024-07', '2024-04', '2023-10'];
    apiTests = await Promise.all(versions.map(v => testShopifyVersion(domain, token, v)));
    
    try {
      const prods = await getProducts(5);
      getProductsResult = { status: 'SUCCESS', count: prods.length, data: prods.map((p: any) => p.title) };
    } catch (e: any) {
      getProductsResult = { status: 'ERROR', message: e.message, stack: e.stack };
    }
  }

  const working = apiTests.find(t => t.status === '✅ WORKS');

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    summary: working
      ? `✅ SHOPIFY CONNECTED via API version ${working.version} — Shop: "${working.shopName}" — ${working.products.length} products found`
      : domain && token
        ? '❌ SHOPIFY NOT CONNECTING — credentials set but all API versions failed'
        : '❌ ENV VARS MISSING — set NEXT_PUBLIC_SHOPIFY_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN in Vercel',
    get_products_test: getProductsResult,
    env_check: envStatus,
    resolved: {
      domain: domain || '❌ MISSING',
      token: token ? `✅ ${token.substring(0, 8)}...` : '❌ MISSING',
    },
    api_version_tests: apiTests,
    fix_instructions: {
      step1: 'Vercel → Settings → Environment Variables → Add:',
      vars: {
        'NEXT_PUBLIC_SHOPIFY_DOMAIN': 'puffy-penguin.myshopify.com',
        'NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN': 'your-storefront-api-token',
      },
      step2: 'Vercel → Deployments → Redeploy after saving vars',
      step3: 'Get token from: Shopify Admin → Settings → Apps → Develop apps → API credentials → Storefront API access token',
    },
  });
}
