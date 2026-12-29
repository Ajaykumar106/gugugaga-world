export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyImage {
  url: string;
  altText?: string | null;
}

export interface ShopifySelectedOption {
  name: string;
  value: string;
}

export interface ShopifyVariant {
  id: string;
  title: string;
  availableForSale: boolean;
  price: ShopifyMoney;
  compareAtPrice?: ShopifyMoney | null;
  selectedOptions?: ShopifySelectedOption[];
  image?: ShopifyImage | null;
}

export interface ShopifyProductOption {
  name: string;
  values: string[];
}

export interface ShopifyProduct {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  featuredImage?: ShopifyImage | null;
  images: ShopifyImage[];
  price: ShopifyMoney;
  compareAtPrice?: ShopifyMoney | null;
  variants: ShopifyVariant[];
  options?: ShopifyProductOption[];
  productType: string;
  tags: string[];
  availableForSale: boolean;
  createdAt?: string;
}

export interface ShopifyCartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price: ShopifyMoney;
    compareAtPrice?: ShopifyMoney | null;
    image?: ShopifyImage | null;
    product: {
      title: string;
      handle: string;
      featuredImage?: ShopifyImage | null;
    };
  };
  cost?: {
    totalAmount: ShopifyMoney;
    subtotalAmount: ShopifyMoney;
  };
}

export interface ShopifyCart {
  id: string;
  checkoutUrl: string | null;
  lines: {
    edges: Array<{ node: ShopifyCartLine }>;
  };
  cost: {
    totalAmount: ShopifyMoney;
    subtotalAmount?: ShopifyMoney;
    totalTaxAmount?: ShopifyMoney | null;
  };
}

export interface ShopPolicy {
  title: string;
  body: string;
  url: string;
}

export interface ShopPolicies {
  privacyPolicy?: ShopPolicy | null;
  termsOfService?: ShopPolicy | null;
  refundPolicy?: ShopPolicy | null;
  shippingPolicy?: ShopPolicy | null;
  subscriptionPolicy?: ShopPolicy | null;
  legalNotice?: ShopPolicy | null;
}

export const DEFAULT_SHOPIFY_DOMAIN = 'hnx15w-m0.myshopify.com';

export function formatPrice(amount: string | number, currencyCode = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
  }).format(typeof amount === 'string' ? parseFloat(amount) : amount);
}

export function cleanShopifyDomain(domain: string | undefined | null): string {
  if (!domain) return '';
  return domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '').trim();
}

/**
 * Ensures Shopify checkout URLs always point to the real `.myshopify.com` host
 * rather than the headless Vercel domain (which would 404 on `/cart/c/...`).
 */
export function normalizeCheckoutUrl(
  checkoutUrl: string | null | undefined,
  preferredDomain?: string
): string | null {
  if (!checkoutUrl) return null;

  const host =
    cleanShopifyDomain(preferredDomain) ||
    cleanShopifyDomain(process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN) ||
    cleanShopifyDomain(process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN) ||
    DEFAULT_SHOPIFY_DOMAIN;

  try {
    if (checkoutUrl.startsWith('/')) {
      return `https://${host}${checkoutUrl}`;
    }

    const url = new URL(checkoutUrl);
    if (url.hostname !== host) {
      url.hostname = host;
      url.port = '';
    }
    return url.toString();
  } catch {
    return `https://${host}${checkoutUrl.startsWith('/') ? '' : '/'}${checkoutUrl}`;
  }
}
