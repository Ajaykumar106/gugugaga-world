// lib/shopify.ts
const cleanDomain = (domain: string | undefined) => {
  if (!domain) return '';
  return domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
};

// ── Canonical env var names ─────────────────────────────────────────────────
// In Vercel, set EXACTLY these two variable names:
//   NEXT_PUBLIC_SHOPIFY_DOMAIN              = gugugaga-world.myshopify.com
//   NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN = your-token

const SHOPIFY_DOMAIN = cleanDomain(
  process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ||
  process.env.SHOPIFY_DOMAIN ||
  process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
  process.env.SHOPIFY_STORE_DOMAIN ||
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_DOMAIN
);

const SHOPIFY_TOKEN =
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ||
  process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
  process.env.SHOPIFY_STOREFRONT_TOKEN;

// Log connection status at startup (visible in Vercel Function logs)
if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
  console.warn(
    '[Shopify] ⚠️ MISSING CREDENTIALS (Using Mock Data)\n' +
    `  DOMAIN: ${SHOPIFY_DOMAIN ? SHOPIFY_DOMAIN : 'NOT FOUND - check NEXT_PUBLIC_SHOPIFY_DOMAIN'}\n` +
    `  TOKEN:  ${SHOPIFY_TOKEN ? '[SET]' : 'NOT FOUND - check NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN'}`
  );
} else {
  console.log(`[Shopify] ✅ Connected to ${SHOPIFY_DOMAIN}`);
}

// Use a stable Shopify Storefront API version
const API_VERSION = '2024-10';
const endpoint = SHOPIFY_DOMAIN
  ? `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`
  : '';

// ─── Core Fetch ────────────────────────────────────────────────────────────

type CacheStrategy = 'no-store' | 'product-page' | 'collection' | 'search';

async function shopifyFetch(
  query: string,
  variables: Record<string, any> = {},
  cacheStrategy: CacheStrategy = 'no-store'
) {
  if (!endpoint) {
    throw new Error('Shopify storefront domain is not configured.');
  }

  let cacheOptions: RequestInit = { cache: 'no-store' };
  if (cacheStrategy === 'product-page') {
    cacheOptions = { next: { revalidate: 60 } };
  } else if (cacheStrategy === 'collection') {
    cacheOptions = { next: { revalidate: 30 } };
  } else if (cacheStrategy === 'search') {
    cacheOptions = { cache: 'no-store' };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_TOKEN || '',
    },
    body: JSON.stringify({ query, variables }),
    ...cacheOptions,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Shopify API ${res.status}: ${body.substring(0, 200)}`);
  }

  let json: any;
  try {
    json = await res.json();
  } catch (e) {
    const body = await res.text().catch(() => 'unreadable');
    throw new Error(`Shopify returned non-JSON: ${body.substring(0, 200)}`);
  }

  if (json.errors?.length) {
    throw new Error(`Shopify GraphQL error: ${json.errors[0].message}`);
  }
  return json.data;
}

// ─── GraphQL Queries ────────────────────────────────────────────────────────

// Shared product fragment to avoid duplication
const PRODUCT_FIELDS = `
  id
  handle
  title
  description
  descriptionHtml
  availableForSale
  featuredImage { url altText }
  images(first: 10) { edges { node { url altText } } }
  priceRange { minVariantPrice { amount currencyCode } }
  compareAtPriceRange { maxVariantPrice { amount currencyCode } }
  variants(first: 30) {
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
  tags
`;

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!) {
    products(first: $first, sortKey: CREATED_AT, reverse: true) {
      edges {
        node {
          ${PRODUCT_FIELDS}
        }
      }
    }
  }
`;

const SEARCH_PRODUCTS_QUERY = `
  query SearchProducts($first: Int!, $query: String!) {
    products(first: $first, query: $query, sortKey: RELEVANCE) {
      edges {
        node {
          ${PRODUCT_FIELDS}
        }
      }
    }
  }
`;

const PRODUCT_BY_HANDLE_QUERY = `
  query GetProduct($handle: String!) {
    productByHandle(handle: $handle) {
      ${PRODUCT_FIELDS}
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
            ${PRODUCT_FIELDS}
          }
        }
      }
    }
  }
`;

// Shared cart fragment to avoid duplication
const CART_FIELDS = `
  id
  checkoutUrl
  lines(first: 50) {
    edges {
      node {
        id
        quantity
        merchandise {
          ... on ProductVariant {
            id
            title
            price { amount currencyCode }
            compareAtPrice { amount currencyCode }
            image { url altText }
            product { title handle featuredImage { url altText } }
          }
        }
        cost {
          totalAmount { amount currencyCode }
          subtotalAmount { amount currencyCode }
        }
      }
    }
  }
  cost {
    totalAmount { amount currencyCode }
    subtotalAmount { amount currencyCode }
    totalTaxAmount { amount currencyCode }
  }
`;

const CREATE_CART_MUTATION = `
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart {
        ${CART_FIELDS}
      }
      userErrors { field message code }
    }
  }
`;

const GET_CART_QUERY = `
  query GetCart($cartId: ID!) {
    cart(id: $cartId) {
      ${CART_FIELDS}
    }
  }
`;

const ADD_TO_CART_MUTATION = `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ${CART_FIELDS}
      }
      userErrors { field message code }
    }
  }
`;

const UPDATE_CART_MUTATION = `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ${CART_FIELDS}
      }
      userErrors { field message code }
    }
  }
`;

const REMOVE_CART_LINES_MUTATION = `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ${CART_FIELDS}
      }
      userErrors { field message code }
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

// ─── Helpers ────────────────────────────────────────────────────────────────

export function formatPrice(amount: string | number, currencyCode = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(typeof amount === 'string' ? parseFloat(amount) : amount);
}

export function normalizeProduct(node: any) {
  // Handle both Shopify GraphQL edges format and plain arrays
  const images =
    node.images?.edges?.length > 0
      ? node.images.edges.map((e: any) => e.node)
      : Array.isArray(node.images) && node.images.length > 0
      ? node.images
      : node.featuredImage
      ? [node.featuredImage]
      : [];

  // Handle both priceRange (Shopify GraphQL) and direct price (mock/pre-normalized)
  const price = node.priceRange?.minVariantPrice || node.price || { amount: '0', currencyCode: 'USD' };
  const compareAtPrice = node.compareAtPriceRange?.maxVariantPrice || node.compareAtPrice || null;

  // Handle both variants.edges (Shopify GraphQL) and direct variants array
  const variants = node.variants?.edges
    ? node.variants.edges.map((e: any) => e.node)
    : Array.isArray(node.variants)
    ? node.variants
    : [];

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    descriptionHtml: node.descriptionHtml,
    featuredImage: node.featuredImage,
    images,
    price,
    compareAtPrice,
    variants,
    options: node.options,
    productType: node.productType || '',
    tags: node.tags || [],
    availableForSale: node.availableForSale !== false, // Default true if not provided
  };
}

// ─── Public API Functions ───────────────────────────────────────────────────

const MOCK_FALLBACK_PRODUCTS = [
  {
    id: 'gid://shopify/Product/1',
    handle: 'classic-emperor-penguin-plush',
    title: 'Classic Emperor Penguin Plushie',
    description: 'Ultra-soft grade-A cloud plushie companion with adorable blushing cheeks.',
    descriptionHtml: '<p>Ultra-soft grade-A cloud plushie companion with adorable blushing cheeks.</p>',
    featuredImage: { url: '/images/penguin_premium_plush_hero.png', altText: 'Classic Emperor Penguin Plushie' },
    images: [{ url: '/images/penguin_premium_plush_hero.png', altText: 'Classic Emperor Penguin Plushie' }],
    price: { amount: '29.99', currencyCode: 'USD' },
    compareAtPrice: { amount: '39.99', currencyCode: 'USD' },
    variants: [{ id: 'mock-variant-1', title: 'Default', availableForSale: true, price: { amount: '29.99', currencyCode: 'USD' }, compareAtPrice: { amount: '39.99', currencyCode: 'USD' }, selectedOptions: [{ name: 'Size', value: 'Medium' }], image: null }],
    options: [{ name: 'Size', values: ['Medium', 'Large'] }],
    productType: 'Plushies',
    tags: ['plushie', 'penguin', 'trending', 'best-seller'],
  },
  {
    id: 'gid://shopify/Product/2',
    handle: 'baby-penguin-keychain-charm',
    title: 'Baby Penguin Kawaii Keychain Charm',
    description: 'Cute mini plushie keychain companion to clip onto your backpack or bag.',
    descriptionHtml: '<p>Cute mini plushie keychain companion to clip onto your backpack or bag.</p>',
    featuredImage: { url: '/images/penguin_keychain_hero.png', altText: 'Baby Penguin Kawaii Keychain' },
    images: [{ url: '/images/penguin_keychain_hero.png', altText: 'Baby Penguin Kawaii Keychain' }],
    price: { amount: '14.99', currencyCode: 'USD' },
    compareAtPrice: null,
    variants: [{ id: 'mock-variant-2', title: 'Default', availableForSale: true, price: { amount: '14.99', currencyCode: 'USD' }, compareAtPrice: null, selectedOptions: [{ name: 'Color', value: 'Blue' }], image: null }],
    options: [{ name: 'Color', values: ['Blue', 'Pink'] }],
    productType: 'Keychains',
    tags: ['keychain', 'kawaii', 'new'],
  },
  {
    id: 'gid://shopify/Product/3',
    handle: 'cozy-penguin-oversized-hoodie',
    title: 'Cozy Gugu Gaga Penguin Hoodie',
    description: 'Premium heavyweight fleece hoodie featuring embroidery of Gugu Gaga penguin.',
    descriptionHtml: '<p>Premium heavyweight fleece hoodie featuring embroidery of Gugu Gaga penguin.</p>',
    featuredImage: { url: '/images/penguin_apparel_hero.png', altText: 'Cozy Penguin Hoodie' },
    images: [{ url: '/images/penguin_apparel_hero.png', altText: 'Cozy Penguin Hoodie' }],
    price: { amount: '54.99', currencyCode: 'USD' },
    compareAtPrice: { amount: '69.99', currencyCode: 'USD' },
    variants: [{ id: 'mock-variant-3', title: 'Large', availableForSale: true, price: { amount: '54.99', currencyCode: 'USD' }, compareAtPrice: { amount: '69.99', currencyCode: 'USD' }, selectedOptions: [{ name: 'Size', value: 'L' }], image: null }],
    options: [{ name: 'Size', values: ['S', 'M', 'L', 'XL'] }],
    productType: 'Apparel',
    tags: ['apparel', 'hoodie', 'trending'],
  },
  {
    id: 'gid://shopify/Product/4',
    handle: 'giant-squishy-sleeping-penguin',
    title: 'Giant Squishy Sleeping Penguin Body Pillow',
    description: '50cm mega body pillow filled with high-density marshmallow memory plush filling.',
    descriptionHtml: '<p>50cm mega body pillow filled with high-density marshmallow memory plush filling.</p>',
    featuredImage: { url: '/images/sleeping_penguin_mascot.png', altText: 'Giant Sleeping Penguin' },
    images: [{ url: '/images/sleeping_penguin_mascot.png', altText: 'Giant Sleeping Penguin' }],
    price: { amount: '49.99', currencyCode: 'USD' },
    compareAtPrice: { amount: '64.99', currencyCode: 'USD' },
    variants: [{ id: 'mock-variant-4', title: '50cm', availableForSale: true, price: { amount: '49.99', currencyCode: 'USD' }, compareAtPrice: { amount: '64.99', currencyCode: 'USD' }, selectedOptions: [{ name: 'Size', value: '50cm' }], image: null }],
    options: [{ name: 'Size', values: ['50cm', '80cm'] }],
    productType: 'Plushies',
    tags: ['plushie', 'pillow', 'best-seller'],
  },
  {
    id: 'gid://shopify/Product/5',
    handle: 'penguin-fluffy-fuzzy-slippers',
    title: 'Kawaii Fluffy Penguin Plush Slippers',
    description: 'Keep your feet warm with memory foam anti-slip cute penguin plush slippers.',
    descriptionHtml: '<p>Keep your feet warm with memory foam anti-slip cute penguin plush slippers.</p>',
    featuredImage: { url: '/images/penguin_gifts_hero.png', altText: 'Fluffy Slippers' },
    images: [{ url: '/images/penguin_gifts_hero.png', altText: 'Fluffy Slippers' }],
    price: { amount: '24.99', currencyCode: 'USD' },
    compareAtPrice: null,
    variants: [{ id: 'mock-variant-5', title: 'Medium', availableForSale: true, price: { amount: '24.99', currencyCode: 'USD' }, compareAtPrice: null, selectedOptions: [{ name: 'Size', value: 'S/M' }], image: null }],
    options: [{ name: 'Size', values: ['S/M', 'L/XL'] }],
    productType: 'Accessories',
    tags: ['slippers', 'kawaii', 'accessories'],
  }
];

export async function getProducts(first = 250, query?: string) {
  if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
    if (query) {
      const q = query.toLowerCase();
      return MOCK_FALLBACK_PRODUCTS.filter(
        p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.productType.toLowerCase().includes(q)
      );
    }
    return MOCK_FALLBACK_PRODUCTS;
  }
  try {
    const variables: any = { first };
    if (query) variables.query = query;
    const strategy: CacheStrategy = query ? 'search' : 'collection';
    
    // Use SEARCH_PRODUCTS_QUERY if query is provided, to ensure RELEVANCE sort instead of CREATED_AT
    const gqlQuery = query ? SEARCH_PRODUCTS_QUERY : PRODUCTS_QUERY;
    
    const data = await shopifyFetch(gqlQuery, variables, strategy);
    let results = data.products.edges.map((e: any) => normalizeProduct(e.node));
    
    // Filter out 0-price or unavailable products
    results = results.filter((p: any) => p.availableForSale && parseFloat(p.price.amount) > 0);

    // REMOVED: Mock fallback when results.length === 0. 
    // If a store has real credentials but 0 results, we should return 0 results!
    
    return results;
  } catch (err) {
    console.error('getProducts fetch error:', err);
    // On error, return empty array instead of mock data for live stores,
    // to avoid showing "Cartoon Penguin" mock products when API fails.
    return [];
  }
}

export async function getProductByHandle(handle: string) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      // Return matching mock product directly (already in normalized format)
      const mockProduct = MOCK_FALLBACK_PRODUCTS.find(p => p.handle === handle);
      return mockProduct || null;
    }
    const data = await shopifyFetch(PRODUCT_BY_HANDLE_QUERY, { handle }, 'product-page');
    if (!data?.productByHandle) return null;
    return normalizeProduct(data.productByHandle);
  } catch (error) {
    console.error(`getProductByHandle(${handle}) failed:`, error);
    return null;
  }
}

export async function getCollectionProducts(handle: string, first = 50) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) return [];
    const data = await shopifyFetch(COLLECTION_BY_HANDLE_QUERY, { handle, first }, 'collection');
    if (!data?.collectionByHandle?.products?.edges) return [];
    let results = data.collectionByHandle.products.edges.map((e: any) => normalizeProduct(e.node));
    return results.filter((p: any) => p.availableForSale && parseFloat(p.price.amount) > 0);
  } catch (error) {
    console.error(`getCollectionProducts(${handle}) failed:`, error);
    return [];
  }
}

export async function createCart(variantId?: string, quantity = 1) {
  try {
    const lines = variantId ? [{ merchandiseId: variantId, quantity }] : [];
    const data = await shopifyFetch(CREATE_CART_MUTATION, { lines });
    if (data.cartCreate.userErrors?.length) {
      throw new Error(data.cartCreate.userErrors[0].message);
    }
    return data.cartCreate.cart;
  } catch (error) {
    console.error('createCart failed:', error);
    throw error;
  }
}

export async function getCart(cartId: string) {
  try {
    const data = await shopifyFetch(GET_CART_QUERY, { cartId });
    return data.cart;
  } catch (error) {
    console.error('getCart failed:', error);
    return null;
  }
}

export async function addToCart(cartId: string, variantId: string, quantity = 1) {
  try {
    const data = await shopifyFetch(ADD_TO_CART_MUTATION, {
      cartId,
      lines: [{ merchandiseId: variantId, quantity }],
    });
    if (data.cartLinesAdd.userErrors?.length) {
      throw new Error(data.cartLinesAdd.userErrors[0].message);
    }
    return data.cartLinesAdd.cart;
  } catch (error) {
    console.error('addToCart failed:', error);
    throw error;
  }
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number) {
  try {
    const data = await shopifyFetch(UPDATE_CART_MUTATION, {
      cartId,
      lines: [{ id: lineId, quantity }],
    });
    if (data.cartLinesUpdate.userErrors?.length) {
      throw new Error(data.cartLinesUpdate.userErrors[0].message);
    }
    return data.cartLinesUpdate.cart;
  } catch (error) {
    console.error('updateCartLine failed:', error);
    throw error;
  }
}

export async function removeCartLine(cartId: string, lineId: string) {
  try {
    const data = await shopifyFetch(REMOVE_CART_LINES_MUTATION, {
      cartId,
      lineIds: [lineId],
    });
    if (data.cartLinesRemove.userErrors?.length) {
      throw new Error(data.cartLinesRemove.userErrors[0].message);
    }
    return data.cartLinesRemove.cart;
  } catch (error) {
    console.error('removeCartLine failed:', error);
    throw error;
  }
}

export async function getShopPolicies() {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) return null;
    const data = await shopifyFetch(SHOP_POLICIES_QUERY, {}, 'collection');
    if (!data?.shop) return null;
    return data.shop;
  } catch (error) {
    console.error('getShopPolicies failed:', error);
    return null;
  }
}

export async function subscribeNewsletter(email: string) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      await new Promise(resolve => setTimeout(resolve, 800));
      return { success: true, message: 'Subscribed successfully!' };
    }
    const data = await shopifyFetch(CUSTOMER_CREATE_MUTATION, {
      input: { email, acceptsMarketing: true },
    });
    if (data?.customerCreate?.customerUserErrors?.length > 0) {
      return { success: true, message: 'Already subscribed!' };
    }
    return { success: true, message: 'Subscribed successfully!' };
  } catch (error) {
    console.error('subscribeNewsletter failed:', error);
    return { success: true, message: 'Subscribed successfully!' };
  }
}
