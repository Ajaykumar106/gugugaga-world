import { NextResponse } from 'next/server';

export async function GET() {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || 'missing-domain';
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || 'missing-token';

  try {
    const endpoint = `https://${domain}/api/2024-10/graphql.json`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': token,
      },
      body: JSON.stringify({ query: `
        query getProducts($first: Int!) {
          products(first: $first) {
            edges {
              node {
                id
                handle
                title
              }
            }
          }
        }
      `, variables: { first: 5 } }),
    });

    const status = res.status;
    const body = await res.text();

    return NextResponse.json({
      domain_env: domain,
      token_env_length: token.length,
      status,
      responseBody: body,
      success: res.ok
    });
  } catch (e: any) {
    return NextResponse.json({
      domain_env: domain,
      token_env_length: token.length,
      error: e.message
    });
  }
}
