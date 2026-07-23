import { NextResponse } from 'next/server';

export async function GET() {
  const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || 'missing-domain';
  const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || 'missing-token';

  try {
    const endpoint = `https://${domain}/api/2024-10/graphql.json`;

    // Step 1: Get the first product's variant ID
    const productsRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': token,
      },
      body: JSON.stringify({
        query: `
          query {
            products(first: 1) {
              edges {
                node {
                  id
                  title
                  variants(first: 1) {
                    edges {
                      node {
                        id
                        title
                        availableForSale
                      }
                    }
                  }
                }
              }
            }
          }
        `
      }),
    });

    const productsData = await productsRes.json();
    const firstProduct = productsData.data?.products?.edges?.[0]?.node;
    const firstVariant = firstProduct?.variants?.edges?.[0]?.node;

    if (!firstVariant) {
      return NextResponse.json({ error: 'No variants found', productsData });
    }

    // Step 2: Create a cart with that variant
    const cartRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': token,
      },
      body: JSON.stringify({
        query: `
          mutation CartCreate($lines: [CartLineInput!]!) {
            cartCreate(input: { lines: $lines }) {
              cart {
                id
                checkoutUrl
              }
              userErrors { field message code }
            }
          }
        `,
        variables: {
          lines: [{ merchandiseId: firstVariant.id, quantity: 1 }]
        }
      }),
    });

    const cartData = await cartRes.json();
    const cart = cartData.data?.cartCreate?.cart;
    const userErrors = cartData.data?.cartCreate?.userErrors;

    // Step 3: Analyze the checkout URL
    const checkoutUrl = cart?.checkoutUrl || null;
    let analysis = '';
    if (checkoutUrl) {
      try {
        const url = new URL(checkoutUrl);
        analysis = `hostname=${url.hostname}, protocol=${url.protocol}, pathname=${url.pathname}`;
      } catch {
        analysis = `Not a valid URL. Raw value: "${checkoutUrl}"`;
      }
    }

    return NextResponse.json({
      success: true,
      product: firstProduct?.title,
      variantId: firstVariant?.id,
      variantAvailable: firstVariant?.availableForSale,
      cartId: cart?.id,
      checkoutUrl,
      checkoutUrlAnalysis: analysis,
      userErrors,
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
