// Shopify Storefront API Utility
// Placeholders are used here until environment variables are configured.

const SHOPIFY_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || '';
const SHOPIFY_STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '';
const API_URL = SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/api/2024-10/graphql.json` : '';

if (typeof window !== 'undefined') {
  console.log('[Shopify] Domain:', SHOPIFY_DOMAIN || 'NOT SET');
  console.log('[Shopify] Token:', SHOPIFY_STOREFRONT_TOKEN ? `SET (${SHOPIFY_STOREFRONT_TOKEN.length} chars)` : 'NOT SET');
  console.log('[Shopify] API URL:', API_URL || 'NOT SET');
}

async function shopifyFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<{ status: number; body: T } | never> {
  if (!API_URL || !SHOPIFY_STOREFRONT_TOKEN) {
    throw new Error('[Shopify] Missing NEXT_PUBLIC_SHOPIFY_DOMAIN or NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN');
  }

  try {
    const result = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables })
    });

    const body = await result.json();

    if (body.errors) {
      throw body.errors[0];
    }

    return {
      status: result.status,
      body
    };
  } catch (error) {
    console.error('Error in Shopify Fetch:', error);
    throw {
      error,
      query
    };
  }
}

// ── Types ─────────────────────────────────────────────────────────

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  images: {
    edges: {
      node: {
        url: string;
        altText: string;
      };
    }[];
  };
  variants: {
    edges: {
      node: {
        id: string;
        title: string;
      };
    }[];
  };
  productType: string;
}

export interface ShopifyCartLine {
  node: {
    id: string;
    quantity: number;
    merchandise: {
      id: string;
      title: string;
      price: {
        amount: string;
        currencyCode: string;
      };
      product?: {
        title: string;
        handle: string;
      };
    };
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string;
  lines: {
    edges: ShopifyCartLine[];
  };
}

// ── API Functions ──────────────────────────────────────────────────

export async function getProducts(): Promise<ShopifyProduct[]> {
  const query = `
    query getProducts {
      products(first: 10) {
        edges {
          node {
            id
            handle
            title
            description
            productType
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            variants(first: 1) {
              edges {
                node {
                  id
                  title
                }
              }
            }
          }
        }
      }
    }
  `;
  try {
    const response = await shopifyFetch<{ data: { products: { edges: { node: ShopifyProduct }[] } } }>(query);
    const products = response.body.data.products.edges.map(edge => edge.node);
    console.log(`[Shopify] Fetched ${products.length} products`);
    return products;
  } catch (error) {
    console.error('[Shopify] getProducts failed:', error);
    return [];
  }
}

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  const query = `
    query getProduct($handle: String!) {
      product(handle: $handle) {
        id
        handle
        title
        description
        productType
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        images(first: 5) {
          edges {
            node {
              url
              altText
            }
          }
        }
        variants(first: 10) {
          edges {
            node {
              id
              title
            }
          }
        }
      }
    }
  `;

  try {
    const response = await shopifyFetch<{ data: { product: ShopifyProduct } }>(query, { handle });
    return response.body.data.product || null;
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  const query = `
    query getCart($cartId: ID!) {
      cart(id: $cartId) {
        id
        checkoutUrl
        lines(first: 100) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price {
                    amount
                    currencyCode
                  }
                  product {
                    title
                    handle
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const response = await shopifyFetch<{ data: { cart: ShopifyCart } }>(query, { cartId });
    return response.body.data.cart || null;
  } catch (error) {
    console.error('Failed to fetch cart:', error);
    return null;
  }
}

export async function createCart(): Promise<ShopifyCart> {
  const query = `
    mutation cartCreate {
      cartCreate {
        cart {
          id
          checkoutUrl
          lines(first: 100) {
            edges {
              node {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    price {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;
  const response = await shopifyFetch<{ data: { cartCreate: { cart: ShopifyCart } } }>(query);
  return response.body.data.cartCreate.cart;
}

export async function addToCart(cartId: string, lines: { merchandiseId: string; quantity: number }[]): Promise<ShopifyCart> {
  const query = `
    mutation cartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          id
          checkoutUrl
          lines(first: 100) {
            edges {
              node {
                id
                quantity
                merchandise {
                  ... on ProductVariant {
                    id
                    title
                    price {
                      amount
                      currencyCode
                    }
                    product {
                      title
                      handle
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;
  const response = await shopifyFetch<{ data: { cartLinesAdd: { cart: ShopifyCart } } }>(query, { cartId, lines });
  return response.body.data.cartLinesAdd.cart;
}

