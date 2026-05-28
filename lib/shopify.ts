// Shopify Storefront API Utility
// Placeholders are used here until environment variables are configured.

const SHOPIFY_DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || 'your-store.myshopify.com';
const SHOPIFY_STOREFRONT_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || 'placeholder-token';
const API_URL = `https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json`;

async function shopifyFetch<T>(query: string, variables: Record<string, unknown> = {}): Promise<{ status: number; body: T } | never> {
  try {
    const result = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({
        ...(query && { query }),
        ...(variables && { variables })
      })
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

  // If missing token, return mock data immediately to preserve frontend layout during development
  if (SHOPIFY_STOREFRONT_TOKEN === 'placeholder-token') {
    return mockProducts();
  }

  const response = await shopifyFetch<{ data: { products: { edges: { node: ShopifyProduct }[] } } }>(query);
  return response.body.data.products.edges.map(edge => edge.node);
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

// ── Mock Data for Frontend Continuation ─────────────────────────────
// This ensures the frontend doesn't break while waiting for real Shopify credentials

function mockProducts(): ShopifyProduct[] {
  return [
    {
      id: 'gid://shopify/Product/1',
      handle: 'plush-buddy',
      title: 'Gugugaga Plush Buddy',
      description: 'The cutest penguin plush.',
      productType: 'Plush Toys',
      priceRange: { minVariantPrice: { amount: '39.99', currencyCode: 'USD' } },
      images: { edges: [{ node: { url: '/products/plush.png', altText: 'Plush Buddy' } }] },
      variants: { edges: [{ node: { id: 'gid://shopify/ProductVariant/1', title: 'Default Title' } }] }
    },
    {
      id: 'gid://shopify/Product/2',
      handle: 'hoodie',
      title: 'Arctic Explorer Hoodie',
      description: 'Warm and cozy hoodie.',
      productType: 'Apparel',
      priceRange: { minVariantPrice: { amount: '59.99', currencyCode: 'USD' } },
      images: { edges: [{ node: { url: '/products/hoodie.png', altText: 'Hoodie' } }] },
      variants: { edges: [{ node: { id: 'gid://shopify/ProductVariant/2', title: 'Default Title' } }] }
    },
    {
      id: 'gid://shopify/Product/3',
      handle: 'stickers',
      title: 'Emoji Sticker Pack',
      description: 'Stickers for your laptop.',
      productType: 'Stickers',
      priceRange: { minVariantPrice: { amount: '12.99', currencyCode: 'USD' } },
      images: { edges: [{ node: { url: '/products/stickers.png', altText: 'Stickers' } }] },
      variants: { edges: [{ node: { id: 'gid://shopify/ProductVariant/3', title: 'Default Title' } }] }
    },
    {
      id: 'gid://shopify/Product/4',
      handle: 'poster',
      title: 'Aurora Dreams Poster',
      description: 'Beautiful poster.',
      productType: 'Art',
      priceRange: { minVariantPrice: { amount: '24.99', currencyCode: 'USD' } },
      images: { edges: [{ node: { url: '/products/poster.png', altText: 'Poster' } }] },
      variants: { edges: [{ node: { id: 'gid://shopify/ProductVariant/4', title: 'Default Title' } }] }
    },
    {
      id: 'gid://shopify/Product/5',
      handle: 'figure',
      title: 'Collector Figure Set',
      description: 'Premium vinyl figures.',
      productType: 'Collectibles',
      priceRange: { minVariantPrice: { amount: '49.99', currencyCode: 'USD' } },
      images: { edges: [{ node: { url: '/products/figure.png', altText: 'Figures' } }] },
      variants: { edges: [{ node: { id: 'gid://shopify/ProductVariant/5', title: 'Default Title' } }] }
    },
    {
      id: 'gid://shopify/Product/6',
      handle: 'digital',
      title: 'Digital Gugugaga NFT',
      description: 'Digital collectible.',
      productType: 'Collectibles',
      priceRange: { minVariantPrice: { amount: '19.99', currencyCode: 'USD' } },
      images: { edges: [{ node: { url: '/products/digital.png', altText: 'Digital' } }] },
      variants: { edges: [{ node: { id: 'gid://shopify/ProductVariant/6', title: 'Default Title' } }] }
    }
  ];
}
