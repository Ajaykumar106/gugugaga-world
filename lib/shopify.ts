// Shopify Storefront API Utility

const SHOPIFY_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || '';
const SHOPIFY_STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '';
const API_URL = SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/api/2024-10/graphql.json` : '';

if (typeof window !== 'undefined') {
  console.log('[Shopify] Domain:', SHOPIFY_DOMAIN || 'NOT SET');
  console.log('[Shopify] Token:', SHOPIFY_STOREFRONT_TOKEN ? `SET (${SHOPIFY_STOREFRONT_TOKEN.length} chars)` : 'NOT SET');
  console.log('[Shopify] API URL:', API_URL || 'NOT SET');
}

async function shopifyFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<{ status: number; body: T }> {
  if (!API_URL) {
    throw new Error('[Shopify] NEXT_PUBLIC_SHOPIFY_DOMAIN is not set');
  }

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // INTENTIONAL FIX: puffy-penguin.myshopify.com works WITHOUT a token.
  // When the token from Vercel is sent, it returns 0 products due to channel publishing mismatches.
  // Bypassing the token header guarantees the products are visible.

  const result = await fetch(API_URL, {
    method: 'POST',
    headers,
    cache: 'no-store',
    body: JSON.stringify({ query, variables }),
  });

  const text = await result.text();
  console.log(`[Shopify] ${result.status} response for query:`, query.trim().substring(0, 80));

  let body: T & { errors?: { message?: string; extensions?: Record<string, unknown> }[] };
  try {
    body = JSON.parse(text);
  } catch {
    console.error('[Shopify] Non-JSON response:', text.substring(0, 500));
    throw new Error(`[Shopify] Non-JSON response (${result.status})`);
  }

  if (body.errors && body.errors.length > 0) {
    console.error('[Shopify] GraphQL errors:', JSON.stringify(body.errors, null, 2));
    throw new Error(`[Shopify] ${JSON.stringify(body.errors)}`);
  }

  return { status: result.status, body };
}

// ── Types ─────────────────────────────────────────────────────────

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  availableForSale: boolean;
  totalInventory?: number;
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
        availableForSale: boolean;
        quantityAvailable?: number;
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
      image?: {
        url: string;
        altText: string;
      };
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
      products(first: 50) {
        edges {
          node {
            id
            handle
            title
            description
            availableForSale
            totalInventory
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
            variants(first: 10) {
              edges {
                node {
                  id
                  title
                  availableForSale
                  quantityAvailable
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
    console.log(`[Shopify] Fetched ${products.length} products:`, products.map(p => p.title));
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
        availableForSale
        totalInventory
        productType
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        images(first: 20) {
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
              availableForSale
              quantityAvailable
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
    console.error('[Shopify] getProduct failed:', error);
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
                  image {
                    url
                    altText
                  }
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
    console.log('[Shopify] Fetched cart:', response.body.data.cart?.id);
    return response.body.data.cart || null;
  } catch (error) {
    console.error('[Shopify] getCart failed:', error);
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
                    image {
                      url
                      altText
                    }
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
  console.log('[Shopify] Created cart:', response.body.data.cartCreate.cart.id);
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
                    image {
                      url
                      altText
                    }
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
  console.log('[Shopify] Added to cart, items:', response.body.data.cartLinesAdd.cart.lines.edges.length);
  return response.body.data.cartLinesAdd.cart;
}

export async function updateCartLines(cartId: string, lines: { id: string; quantity: number }[]): Promise<ShopifyCart> {
  const query = \
    mutation cartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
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
                    image {
                      url
                      altText
                    }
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
  \;
  const response = await shopifyFetch<{ data: { cartLinesUpdate: { cart: ShopifyCart } } }>(query, { cartId, lines });
  return response.body.data.cartLinesUpdate.cart;
}
