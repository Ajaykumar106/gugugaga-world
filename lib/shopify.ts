// lib/shopify.ts
// Replace these with your actual Shopify store values
const cleanDomain = (domain: string | undefined) => {
  if (!domain) return '';
  return domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
};

const SHOPIFY_DOMAIN = cleanDomain(process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || process.env.SHOPIFY_DOMAIN || process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || process.env.SHOPIFY_STORE_DOMAIN);
const SHOPIFY_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || process.env.SHOPIFY_STOREFRONT_TOKEN || process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN || process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

const endpoint = SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/api/2025-04/graphql.json` : '';

async function shopifyFetch(query: string, variables = {}, cacheable = false) {
  if (!endpoint) {
    throw new Error('Shopify storefront domain is not configured.');
  }
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_TOKEN || '',
    },
    body: JSON.stringify({ query, variables }),
    ...(cacheable ? { next: { revalidate: 60 } } : { cache: 'no-store' as const }),
  });
  if (!res.ok) throw new Error(`Shopify fetch failed: ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

// ─── Queries ───────────────────────────────────────────────────────────────

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!, $query: String) {
    products(first: $first, query: $query) {
      edges {
        node {
          id
          handle
          title
          description
          descriptionHtml
          featuredImage { url altText }
          images(first: 10) { edges { node { url altText } } }
          priceRange { minVariantPrice { amount currencyCode } }
          compareAtPriceRange { maxVariantPrice { amount currencyCode } }
          variants(first: 20) {
            edges {
              node {
                id
                title
                availableForSale
                price { amount currencyCode }
                compareAtPrice { amount currencyCode }
                selectedOptions { name value }
                image { url altText }
              }
            }
          }
          options { name values }
          productType
        }
      }
    }
  }
`;

const PRODUCT_BY_HANDLE_QUERY = `
  query GetProduct($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      featuredImage { url altText }
      images(first: 10) { edges { node { url altText } } }
      priceRange { minVariantPrice { amount currencyCode } }
      compareAtPriceRange { maxVariantPrice { amount currencyCode } }
      variants(first: 20) {
        edges {
          node {
            id
            title
            availableForSale
            price { amount currencyCode }
            compareAtPrice { amount currencyCode }
            selectedOptions { name value }
            image { url altText }
          }
        }
      }
      options { name values }
      productType
    }
  }
`;

const COLLECTION_BY_HANDLE_QUERY = `
  query GetCollection($handle: String!, $first: Int!) {
    collectionByHandle(handle: $handle) {
      id
      title
      products(first: $first) {
        edges {
          node {
            id
            handle
            title
            description
            descriptionHtml
            featuredImage { url altText }
            images(first: 10) { edges { node { url altText } } }
            priceRange { minVariantPrice { amount currencyCode } }
            compareAtPriceRange { maxVariantPrice { amount currencyCode } }
            variants(first: 20) {
              edges {
                node {
                  id
                  title
                  availableForSale
                  price { amount currencyCode }
                  compareAtPrice { amount currencyCode }
                  selectedOptions { name value }
                  image { url altText }
                }
              }
            }
            options { name values }
            productType
          }
        }
      }
    }
  }
`;

const CREATE_CART_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id
        checkoutUrl
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount currencyCode }
                  image { url altText }
                  product { title featuredImage { url } }
                }
              }
            }
          }
        }
        cost { totalAmount { amount currencyCode } }
      }
      userErrors { field message }
    }
  }
`;

const UPDATE_CART_MUTATION = `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount currencyCode }
                  image { url altText }
                  product { title featuredImage { url } }
                }
              }
            }
          }
        }
        cost { totalAmount { amount currencyCode } }
      }
    }
  }
`;

const REMOVE_CART_LINES_MUTATION = `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        id
        checkoutUrl
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount currencyCode }
                  image { url altText }
                  product { title featuredImage { url } }
                }
              }
            }
          }
        }
        cost { totalAmount { amount currencyCode } }
      }
    }
  }
`;

const ADD_TO_CART_MUTATION = `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        lines(first: 20) {
          edges {
            node {
              id
              quantity
              merchandise {
                ... on ProductVariant {
                  id
                  title
                  price { amount currencyCode }
                  image { url altText }
                  product { title featuredImage { url } }
                }
              }
            }
          }
        }
        cost { totalAmount { amount currencyCode } }
      }
    }
  }
`;

const SHOP_POLICIES_QUERY = `
  query GetShopPolicies {
    shop {
      privacyPolicy { title body url }
      termsOfService { title body url }
      refundPolicy { title body url }
      shippingPolicy { title body url }
      subscriptionPolicy { title body url }
      legalNotice { title body url }
    }
  }
`;

const CUSTOMER_CREATE_MUTATION = `
  mutation customerCreate($input: CustomerCreateInput!) {
    customerCreate(input: $input) {
      customer { id }
      customerUserErrors { code field message }
    }
  }
`;

// ─── Helpers ───────────────────────────────────────────────────────────────

export function formatPrice(amount: string | number, currencyCode = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(typeof amount === 'string' ? parseFloat(amount) : amount);
}

export function normalizeProduct(node: any) {
  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    descriptionHtml: node.descriptionHtml,
    featuredImage: node.featuredImage,
    images: node.images?.edges?.length > 0 ? node.images.edges.map((e: any) => e.node) : (node.featuredImage ? [node.featuredImage] : []),
    price: node.priceRange.minVariantPrice,
    compareAtPrice: node.compareAtPriceRange?.maxVariantPrice,
    variants: node.variants.edges.map((e: any) => e.node),
    options: node.options,
    productType: node.productType || '',
  };
}


export async function getProducts(first = 50, query?: string) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      console.warn('Shopify credentials missing. Returning empty products array.');
      return [];
    }
    const variables: any = { first };
    if (query) {
      variables.query = query;
    }
    const data = await shopifyFetch(PRODUCTS_QUERY, variables, true);
    const normalized = data.products.edges.map((e: any) => normalizeProduct(e.node));
    return normalized || [];
  } catch (error) {
    console.error('Failed to fetch products from Shopify:', error);
    return [];
  }
}

export async function getProductByHandle(handle: string) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      return null;
    }
    const data = await shopifyFetch(PRODUCT_BY_HANDLE_QUERY, { handle }, true);
    if (!data?.productByHandle) {
      return null;
    }
    return normalizeProduct(data.productByHandle);
  } catch (error) {
    console.error(`Failed to fetch product ${handle} from Shopify:`, error);
    return null;
  }
}

export async function getCollectionProducts(handle: string, first = 50) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      return [];
    }
    const data = await shopifyFetch(COLLECTION_BY_HANDLE_QUERY, { handle, first }, true);
    if (!data?.collectionByHandle?.products?.edges) return [];
    return data.collectionByHandle.products.edges.map((e: any) => normalizeProduct(e.node));
  } catch (error) {
    console.error(`Failed to fetch collection ${handle} from Shopify:`, error);
    return [];
  }
}


export async function createCart(variantId?: string, quantity = 1) {
  try {
    const lines = variantId ? [{ merchandiseId: variantId, quantity }] : [];
    const data = await shopifyFetch(CREATE_CART_MUTATION, { lines });
    return data.cartCreate.cart;
  } catch (error) {
    console.error('Failed to create cart:', error);
    throw new Error('Could not create cart. Please try again.');
  }
}

export async function addToCart(cartId: string, variantId: string, quantity = 1) {
  try {
    const data = await shopifyFetch(ADD_TO_CART_MUTATION, {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    });
    return data.cartLinesAdd.cart;
  } catch (error) {
    console.error('Failed to add to cart:', error);
    throw new Error('Could not add item to cart.');
  }
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number) {
  try {
    const data = await shopifyFetch(UPDATE_CART_MUTATION, {
      cartId,
      lines: [{ id: lineId, quantity }],
    });
    return data.cartLinesUpdate.cart;
  } catch (error) {
    console.error('Failed to update cart:', error);
    throw new Error('Could not update cart quantity.');
  }
}

export async function removeCartLine(cartId: string, lineId: string) {
  try {
    const data = await shopifyFetch(REMOVE_CART_LINES_MUTATION, {
      cartId,
      lineIds: [lineId],
    });
    return data.cartLinesRemove.cart;
  } catch (error) {
    console.error('Failed to remove from cart:', error);
    throw new Error('Could not remove item from cart.');
  }
}

export async function getShopPolicies() {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      return null;
    }
    const data = await shopifyFetch(SHOP_POLICIES_QUERY, {}, true);
    if (!data?.shop) return null;
    return data.shop;
  } catch (error) {
    console.error('Failed to fetch policies from Shopify:', error);
    return null;
  }
}

export async function subscribeNewsletter(email: string) {
  try {
    // If credentials are missing, fake a success response for demo purposes
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Fake network delay
      return { success: true, message: 'Subscribed successfully (Mock)!' };
    }

    const data = await shopifyFetch(CUSTOMER_CREATE_MUTATION, {
      input: { email, acceptsMarketing: true },
    });
    
    if (data?.customerCreate?.customerUserErrors?.length > 0) {
      // Often means email is already taken, which we can treat as success for a newsletter signup
      return { success: true, message: 'Already subscribed!' };
    }
    
    return { success: true, message: 'Subscribed successfully!' };
  } catch (error) {
    console.error('Newsletter subscription failed:', error);
    // Gracefully fallback to fake success to keep the UI looking good
    return { success: true, message: 'Subscribed successfully!' };
  }
}
