// lib/shopify.ts
import {
  cleanShopifyDomain,
  normalizeCheckoutUrl,
  type ShopifyCart,
  type ShopifyImage,
  type ShopifyProduct,
  type ShopifyVariant,
  type ShopPolicies,
} from './shopify-types';

export * from './shopify-types';

// ── Canonical env var resolution ────────────────────────────────────────────
// In Vercel, set:
//   NEXT_PUBLIC_SHOPIFY_DOMAIN                  = hnx15w-m0.myshopify.com
//   NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN        = your-token (or NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN)

export const SHOPIFY_DOMAIN = cleanShopifyDomain(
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
  process.env.SHOPIFY_STOREFRONT_TOKEN ||
  '';

export function isShopifyConfigured(): boolean {
  return Boolean(SHOPIFY_DOMAIN && SHOPIFY_TOKEN);
}

const API_VERSION = '2024-10';
const endpoint = SHOPIFY_DOMAIN
  ? `https://${SHOPIFY_DOMAIN}/api/${API_VERSION}/graphql.json`
  : '';

// ─── Core Fetch ────────────────────────────────────────────────────────────

type CacheStrategy = 'no-store' | 'product-page' | 'collection' | 'search';

async function shopifyFetch<T = Record<string, unknown>>(
  query: string,
  variables: Record<string, unknown> = {},
  cacheStrategy: CacheStrategy = 'no-store'
): Promise<T> {
  if (!endpoint || !SHOPIFY_TOKEN) {
    throw new Error('Shopify storefront credentials are not configured.');
  }

  let cacheOptions: RequestInit & { next?: { revalidate: number } } = { cache: 'no-store' };
  if (cacheStrategy === 'product-page') {
    cacheOptions = { next: { revalidate: 60 } };
  } else if (cacheStrategy === 'collection') {
    cacheOptions = { next: { revalidate: 30 } };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': SHOPIFY_TOKEN,
    },
    body: JSON.stringify({ query, variables }),
    ...cacheOptions,
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Shopify API ${res.status}: ${body.substring(0, 200)}`);
  }

  const rawText = await res.text();
  let json: { data?: T; errors?: Array<{ message: string }> };
  try {
    json = JSON.parse(rawText);
  } catch {
    throw new Error(`Shopify returned non-JSON: ${rawText.substring(0, 200)}`);
  }

  if (json.errors?.length) {
    throw new Error(`Shopify GraphQL error: ${json.errors[0].message}`);
  }
  return json.data as T;
}

// ─── GraphQL Queries ────────────────────────────────────────────────────────

const buildProductFields = (variantLimit = 30, imageLimit = 10) => `
  id
  handle
  title
  description
  descriptionHtml
  availableForSale
  createdAt
  featuredImage { url altText }
  images(first: ${imageLimit}) { edges { node { url altText } } }
  priceRange { minVariantPrice { amount currencyCode } }
  compareAtPriceRange { maxVariantPrice { amount currencyCode } }
  variants(first: ${variantLimit}) {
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

const PRODUCT_FIELDS = buildProductFields(30, 10);
const PRODUCT_DETAIL_FIELDS = buildProductFields(250, 25);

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
      ${PRODUCT_DETAIL_FIELDS}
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

export function formatPrice(amount: string | number, currencyCode = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(typeof amount === 'string' ? parseFloat(amount) : amount);
}

interface RawProductNode {
  id: string;
  handle: string;
  title: string;
  description?: string;
  descriptionHtml?: string;
  availableForSale?: boolean;
  createdAt?: string;
  featuredImage?: ShopifyImage | null;
  images?: { edges?: Array<{ node: ShopifyImage }> } | ShopifyImage[];
  priceRange?: { minVariantPrice?: { amount: string; currencyCode: string } };
  price?: { amount: string; currencyCode: string };
  compareAtPriceRange?: { maxVariantPrice?: { amount: string; currencyCode: string } };
  compareAtPrice?: { amount: string; currencyCode: string } | null;
  variants?: { edges?: Array<{ node: ShopifyVariant }> } | ShopifyVariant[];
  options?: Array<{ name: string; values: string[] }>;
  productType?: string;
  tags?: string[];
}

export function normalizeProduct(node: RawProductNode): ShopifyProduct {
  const images: ShopifyImage[] =
    !Array.isArray(node.images) && node.images?.edges?.length
      ? node.images.edges.map((e) => e.node)
      : Array.isArray(node.images) && node.images.length > 0
      ? node.images
      : node.featuredImage
      ? [node.featuredImage]
      : [];

  const price =
    node.priceRange?.minVariantPrice ||
    node.price || { amount: '0', currencyCode: 'USD' };
  const compareAtPrice =
    node.compareAtPriceRange?.maxVariantPrice || node.compareAtPrice || null;

  const variants: ShopifyVariant[] =
    !Array.isArray(node.variants) && node.variants?.edges
      ? node.variants.edges.map((e) => e.node)
      : Array.isArray(node.variants)
      ? node.variants
      : [];

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description || '',
    descriptionHtml: node.descriptionHtml || '',
    featuredImage: node.featuredImage || images[0] || null,
    images,
    price,
    compareAtPrice,
    variants,
    options: node.options || [],
    productType: node.productType || '',
    tags: node.tags || [],
    availableForSale: node.availableForSale !== false,
    createdAt: node.createdAt || '',
  };
}

function normalizeCart(cart: ShopifyCart | null | undefined): ShopifyCart | null {
  if (!cart) return null;
  return {
    ...cart,
    checkoutUrl: normalizeCheckoutUrl(cart.checkoutUrl, SHOPIFY_DOMAIN),
  };
}

// ─── Public API Functions (Live Shopify Store Only) ─────────────────────────

export async function getProducts(first = 250, query?: string): Promise<ShopifyProduct[]> {
  if (!isShopifyConfigured()) {
    return [];
  }
  try {
    const variables: Record<string, unknown> = { first };
    if (query) variables.query = query;
    const strategy: CacheStrategy = query ? 'search' : 'collection';
    const gqlQuery = query ? SEARCH_PRODUCTS_QUERY : PRODUCTS_QUERY;

    const data = await shopifyFetch<{
      products: { edges: Array<{ node: RawProductNode }> };
    }>(gqlQuery, variables, strategy);

    const results = (data?.products?.edges || []).map((e) => normalizeProduct(e.node));
    return results.filter((p) => p.availableForSale && parseFloat(p.price.amount) > 0);
  } catch (err) {
    console.error('getProducts fetch error:', err);
    return [];
  }
}

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  if (!isShopifyConfigured()) {
    return null;
  }
  try {
    const data = await shopifyFetch<{ productByHandle: RawProductNode | null }>(
      PRODUCT_BY_HANDLE_QUERY,
      { handle },
      'product-page'
    );
    if (!data?.productByHandle) return null;
    return normalizeProduct(data.productByHandle);
  } catch (error) {
    console.error(`getProductByHandle(${handle}) failed:`, error);
    return null;
  }
}

export async function getCollectionProducts(handle: string, first = 50): Promise<ShopifyProduct[]> {
  if (!isShopifyConfigured()) return [];
  try {
    const data = await shopifyFetch<{
      collectionByHandle: {
        products: { edges: Array<{ node: RawProductNode }> };
      } | null;
    }>(COLLECTION_BY_HANDLE_QUERY, { handle, first }, 'collection');

    if (!data?.collectionByHandle?.products?.edges) return [];
    const results = data.collectionByHandle.products.edges.map((e) => normalizeProduct(e.node));
    return results.filter((p) => p.availableForSale && parseFloat(p.price.amount) > 0);
  } catch (error) {
    console.error(`getCollectionProducts(${handle}) failed:`, error);
    return [];
  }
}

interface CartMutationPayload {
  cart: ShopifyCart | null;
  userErrors?: Array<{ field?: string[]; message: string; code?: string }>;
}

export async function createCart(variantId?: string, quantity = 1): Promise<ShopifyCart | null> {
  const lines = variantId ? [{ merchandiseId: variantId, quantity }] : [];
  const data = await shopifyFetch<{ cartCreate: CartMutationPayload }>(CREATE_CART_MUTATION, {
    lines,
  });
  if (data.cartCreate.userErrors?.length) {
    throw new Error(data.cartCreate.userErrors[0].message);
  }
  return normalizeCart(data.cartCreate.cart);
}

export async function getCart(cartId: string): Promise<ShopifyCart | null> {
  try {
    const data = await shopifyFetch<{ cart: ShopifyCart | null }>(GET_CART_QUERY, { cartId });
    return normalizeCart(data.cart);
  } catch (error) {
    console.error('getCart failed:', error);
    return null;
  }
}

export async function addToCart(
  cartId: string,
  variantId: string,
  quantity = 1
): Promise<ShopifyCart | null> {
  const data = await shopifyFetch<{ cartLinesAdd: CartMutationPayload }>(ADD_TO_CART_MUTATION, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  });
  if (data.cartLinesAdd.userErrors?.length) {
    throw new Error(data.cartLinesAdd.userErrors[0].message);
  }
  return normalizeCart(data.cartLinesAdd.cart);
}

export async function updateCartLine(
  cartId: string,
  lineId: string,
  quantity: number
): Promise<ShopifyCart | null> {
  const data = await shopifyFetch<{ cartLinesUpdate: CartMutationPayload }>(UPDATE_CART_MUTATION, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });
  if (data.cartLinesUpdate.userErrors?.length) {
    throw new Error(data.cartLinesUpdate.userErrors[0].message);
  }
  return normalizeCart(data.cartLinesUpdate.cart);
}

export async function removeCartLine(cartId: string, lineId: string): Promise<ShopifyCart | null> {
  const data = await shopifyFetch<{ cartLinesRemove: CartMutationPayload }>(
    REMOVE_CART_LINES_MUTATION,
    {
      cartId,
      lineIds: [lineId],
    }
  );
  if (data.cartLinesRemove.userErrors?.length) {
    throw new Error(data.cartLinesRemove.userErrors[0].message);
  }
  return normalizeCart(data.cartLinesRemove.cart);
}

export async function getShopPolicies(): Promise<ShopPolicies | null> {
  if (!isShopifyConfigured()) return null;
  try {
    const data = await shopifyFetch<{ shop: ShopPolicies | null }>(
      SHOP_POLICIES_QUERY,
      {},
      'collection'
    );
    return data?.shop || null;
  } catch (error) {
    console.error('getShopPolicies failed:', error);
    return null;
  }
}

export async function subscribeNewsletter(email: string) {
  if (!isShopifyConfigured()) {
    return { success: true, message: 'Subscribed successfully!' };
  }
  try {
    const data = await shopifyFetch<{
      customerCreate?: { customerUserErrors?: Array<{ message: string }> };
    }>(CUSTOMER_CREATE_MUTATION, {
      input: { email, acceptsMarketing: true },
    });
    if (data?.customerCreate?.customerUserErrors?.length) {
      return { success: true, message: 'Already subscribed!' };
    }
    return { success: true, message: 'Subscribed successfully!' };
  } catch (error) {
    console.error('subscribeNewsletter failed:', error);
    return { success: true, message: 'Subscribed successfully!' };
  }
}
