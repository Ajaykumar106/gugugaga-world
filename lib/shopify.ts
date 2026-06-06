// lib/shopify.ts
// Replace these with your actual Shopify store values
const cleanDomain = (domain: string | undefined) => {
  if (!domain) return '';
  return domain.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
};

const SHOPIFY_DOMAIN = cleanDomain(process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || process.env.SHOPIFY_DOMAIN);
const SHOPIFY_TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || process.env.SHOPIFY_STOREFRONT_TOKEN;

const endpoint = SHOPIFY_DOMAIN ? `https://${SHOPIFY_DOMAIN}/api/2024-01/graphql.json` : '';

async function shopifyFetch(query: string, variables = {}) {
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
  });
  if (!res.ok) throw new Error(`Shopify fetch failed: ${res.status}`);
  const json = await res.json();
  if (json.errors) throw new Error(json.errors[0].message);
  return json.data;
}

// ─── Queries ───────────────────────────────────────────────────────────────

const PRODUCTS_QUERY = `
  query GetProducts($first: Int!) {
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
          variants(first: 20) {
            edges {
              node {
                id
                title
                availableForSale
                price { amount currencyCode }
                selectedOptions { name value }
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
      variants(first: 20) {
        edges {
          node {
            id
            title
            availableForSale
            price { amount currencyCode }
            selectedOptions { name value }
          }
        }
      }
      options { name values }
      productType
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
    images: node.images.edges.map((e: any) => e.node),
    price: node.priceRange.minVariantPrice,
    variants: node.variants.edges.map((e: any) => e.node),
    options: node.options,
    productType: node.productType || '',
  };
}


// ─── Mock Data Fallback ───────────────────────────────────────────────────

export const MOCK_PRODUCTS = [
  {
    id: "gid://shopify/Product/1",
    handle: "pipsy-penguin",
    title: "The Pipsy Penguin",
    description: "Designed as more than a toy—Pipsy is a tactile sanctuary. Hand-stitched with ultra-premium cloud-touch velvet to alleviate stress and anchor your space in comfort.",
    descriptionHtml: "<p>Designed as more than a toy—Pipsy is a tactile sanctuary. Hand-stitched with ultra-premium cloud-touch velvet to alleviate stress and anchor your space in comfort.</p>",
    featuredImage: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRKmzH5YZ1Z0b-JUfsWqjmhxmB_VgAsLVpBNYmr-lCXf-yONDmN7xZxusOlsWwu0BjMJe48e_r9s9CiEbrV77U5sV6maRwNXfGWhbn-caMC--MxAOM3r6EjIfeSx-GFEOBTh4WH_IILRcuRL4_hiycosk-m8zP1hWHyOjqOKEaORg3DkW4MvkqrTqKH_R6jTIPqcDXMO3blkokPo5qWkfnG9op4OLF8Sj7TJ0TJ6mr_GYJcqneifC-7L651KeTGoJWNMHZsIey1PU",
      altText: "Gugugaga Penguin Plushie Hero"
    },
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDRKmzH5YZ1Z0b-JUfsWqjmhxmB_VgAsLVpBNYmr-lCXf-yONDmN7xZxusOlsWwu0BjMJe48e_r9s9CiEbrV77U5sV6maRwNXfGWhbn-caMC--MxAOM3r6EjIfeSx-GFEOBTh4WH_IILRcuRL4_hiycosk-m8zP1hWHyOjqOKEaORg3DkW4MvkqrTqKH_R6jTIPqcDXMO3blkokPo5qWkfnG9op4OLF8Sj7TJ0TJ6mr_GYJcqneifC-7L651KeTGoJWNMHZsIey1PU",
        altText: "Gugugaga Penguin Plushie Hero"
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDq22gDBjt-dqA10UNXGZmyhXU24bWVsykIVBEcxKBFeAaWmI66nuO24Z48KBlTWsFeAt5EJDGMKtErR-YnSLYt5fCG9R0eOBwfDvUqjOb0D35ZzFnG4Wh08db2gmunN35AN_qA3xqlBUSozTILb-A5GMUXKH79E70Hjq-0048v651-RWBncv66JdR3Qi_jRuI-qvwdbFRm-8vcOWfPTZYEeKcWhMKf9MSTfMAg8qYthdBBFD0c-eNmtQHxTygs5YYlQJ2Wwuae0eE",
        altText: "Detail 1"
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFoCadxX7ecR2Modiqp1-O_xeuR_WKX0jQlD9CPzJs1RHSvbbiL5688OdNOaeDWubgRJiCrYZt5d_6baY3EoP3sR058978JM2xRSeLyWlfZucRsGpbm9ebrC9JWj8EjFFBn7M2xwIh1Zd7DBEfML83-BNHhjK7HsKs_ZF4LEYyaLscNNgMxYTcA3OfszGr76CAzbY_8q7e2r7oxgg5zhUuZP3BV2_lCLFbifalMXHQNhxHILmXd2DAkfgTN4mEnQkl3xpRvqh1jfw",
        altText: "Detail 2"
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCngQrVC2W_LQcf3UBeT0QPKta5ooPTR3VkaeMxoN_qUjrHtW13NRN3hBv9YDBBx6cghkfC2nZH7AQDX0f06XWtkHvJ96FFauVqFY5eGvUANf8d7lQy6iTkTfJqPSHRwWndL4rBkeTVeHGUYTNPNLcOj0z23l3Qp1Jkd_K4fk9CP8LROM9KAhdFLN8lz0USSPQLwORicscHD_HwKpFybxZEFH_cIE_bA5-sBbsrlNOO9aBfELKsE0WumnGpSw8Gpob4yc9jOAHIbuc",
        altText: "Detail 3"
      }
    ],
    price: { amount: "89.00", currencyCode: "USD" },
    variants: [
      {
        id: "gid://shopify/ProductVariant/101",
        title: "Default Title",
        availableForSale: true,
        price: { amount: "89.00", currencyCode: "USD" },
        selectedOptions: [{ name: "Title", value: "Default Title" }]
      }
    ],
    options: [{ name: "Title", values: ["Default Title"] }],
    productType: "Plushies"
  },
  {
    id: "gid://shopify/Product/2",
    handle: "gugu-penguin-noir",
    title: "Gugu Penguin Noir",
    description: "Our flagship emotional companion. Crafted with high-density plush fiber for ultimate squishiness. Premium close-up stitch quality.",
    descriptionHtml: "<p>Our flagship emotional companion. Crafted with high-density plush fiber for ultimate squishiness. Premium close-up stitch quality.</p>",
    featuredImage: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZO7WbAke_3V_j9pyyrXHaMZF8etAgUHTbeU6mkmRcJY7nUYJJZ4-_xjo8AnSafbQM--zZ17PwGA6kMIlFQBfYGVy9B0Kp4xW5WK1W5-eJQl2Aq5oPTWoV5DTt8YtgKA0kNQsgTGefm1wK1BXgNCP2TB49yRTds37gESMwjwwX9ZXgHtZKa2sFAurfVaGXndxnkSy0h_mM6UYSt_3bpFQbgimzX4DMZStMOnpmdDqNrhja9a9l3i7zA6GDWcX1P3OniXZXFRT9OuY",
      altText: "Gugu Penguin Noir"
    },
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZO7WbAke_3V_j9pyyrXHaMZF8etAgUHTbeU6mkmRcJY7nUYJJZ4-_xjo8AnSafbQM--zZ17PwGA6kMIlFQBfYGVy9B0Kp4xW5WK1W5-eJQl2Aq5oPTWoV5DTt8YtgKA0kNQsgTGefm1wK1BXgNCP2TB49yRTds37gESMwjwwX9ZXgHtZKa2sFAurfVaGXndxnkSy0h_mM6UYSt_3bpFQbgimzX4DMZStMOnpmdDqNrhja9a9l3i7zA6GDWcX1P3OniXZXFRT9OuY",
        altText: "Gugu Penguin Noir"
      }
    ],
    price: { amount: "85.00", currencyCode: "USD" },
    variants: [
      {
        id: "gid://shopify/ProductVariant/201",
        title: "Default Title",
        availableForSale: true,
        price: { amount: "85.00", currencyCode: "USD" },
        selectedOptions: [{ name: "Title", value: "Default Title" }]
      }
    ],
    options: [{ name: "Title", values: ["Default Title"] }],
    productType: "Plushies"
  },
  {
    id: "gid://shopify/Product/3",
    handle: "momo-cloud",
    title: "Momo Cloud",
    description: "A soft, peach-toned plushie character sitting gracefully. Sleepy vibe, designed for calming sanctuaries.",
    descriptionHtml: "<p>A soft, peach-toned plushie character sitting gracefully. Sleepy vibe, designed for calming sanctuaries.</p>",
    featuredImage: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnjupEEVaB6dNb2kMXTTZan4Myp0RRwLra_hsd0Is5qKrMuvm96FKiYOYFGTwEA0rq5ke_X8UHWFwwAQ0mP8AN5KjjicgtVXnxHjznrxDk1w6WaJ5hPzFWKExOIC4POFoRBnUxJJtQP5aSdJ7mWJ0RWNnuRqS7biPoFKNr0U3HdpI7SFCc-LykOlDm2SAoylN45QR3hDSdnEJ2e4PFXr07NRMCySmiTMzKQi130iy06MwiIUB4ggxxKH_iAH7eRMsFIn2R1GwVUUU",
      altText: "Momo Cloud"
    },
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnjupEEVaB6dNb2kMXTTZan4Myp0RRwLra_hsd0Is5qKrMuvm96FKiYOYFGTwEA0rq5ke_X8UHWFwwAQ0mP8AN5KjjicgtVXnxHjznrxDk1w6WaJ5hPzFWKExOIC4POFoRBnUxJJtQP5aSdJ7mWJ0RWNnuRqS7biPoFKNr0U3HdpI7SFCc-LykOlDm2SAoylN45QR3hDSdnEJ2e4PFXr07NRMCySmiTMzKQi130iy06MwiIUB4ggxxKH_iAH7eRMsFIn2R1GwVUUU",
        altText: "Momo Cloud"
      }
    ],
    price: { amount: "62.00", currencyCode: "USD" },
    variants: [
      {
        id: "gid://shopify/ProductVariant/301",
        title: "Default Title",
        availableForSale: true,
        price: { amount: "62.00", currencyCode: "USD" },
        selectedOptions: [{ name: "Title", value: "Default Title" }]
      }
    ],
    options: [{ name: "Title", values: ["Default Title"] }],
    productType: "Plushies"
  },
  {
    id: "gid://shopify/Product/4",
    handle: "key-bundle-xl",
    title: "Key Bundle XL",
    description: "A collection of miniature accessory plushies displayed beautifully. Energetic vibe.",
    descriptionHtml: "<p>A collection of miniature accessory plushies displayed beautifully. Energetic vibe.</p>",
    featuredImage: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUJDLYbWZ6NAVMkJ2S8BUbdtyRREdLKwpDD87YJEV8Jx8rlsqFe3lWlxHXCKHGJGraTt3o0IHf2hDWTv5Y_Rc8erAY1Z5Qg02EMAgrQlO_nhIftLyXuUh3rwBP8l_3u_qInCm6Lw8zlX3drUrr51ZmPlsrcmruciMk8CwVRI6LEwTQl7t3KrhGBL8mfb9Chq0mu48Okt7szzgLNDunzRGXbGUOYutlU4_sEhsbXhmcrzBAhzPM7j7d87bSox4-JKUNNCLx5Wt6-1k",
      altText: "Key Bundle XL"
    },
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUJDLYbWZ6NAVMkJ2S8BUbdtyRREdLKwpDD87YJEV8Jx8rlsqFe3lWlxHXCKHGJGraTt3o0IHf2hDWTv5Y_Rc8erAY1Z5Qg02EMAgrQlO_nhIftLyXuUh3rwBP8l_3u_qInCm6Lw8zlX3drUrr51ZmPlsrcmruciMk8CwVRI6LEwTQl7t3KrhGBL8mfb9Chq0mu48Okt7szzgLNDunzRGXbGUOYutlU4_sEhsbXhmcrzBAhzPM7j7d87bSox4-JKUNNCLx5Wt6-1k",
        altText: "Key Bundle XL"
      }
    ],
    price: { amount: "34.00", currencyCode: "USD" },
    variants: [
      {
        id: "gid://shopify/ProductVariant/401",
        title: "Default Title",
        availableForSale: true,
        price: { amount: "34.00", currencyCode: "USD" },
        selectedOptions: [{ name: "Title", value: "Default Title" }]
      }
    ],
    options: [{ name: "Title", values: ["Default Title"] }],
    productType: "Accessories"
  },
  {
    id: "gid://shopify/Product/5",
    handle: "sage-forest-friend",
    title: "Sage Forest Friend",
    description: "A lifestyle product companion. Comforting presence in soft sage, perfect as a design asset.",
    descriptionHtml: "<p>A lifestyle product companion. Comforting presence in soft sage, perfect as a design asset.</p>",
    featuredImage: {
      url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_NVcAx9fVjJJGIeNI4PzNcdiHvBj6bOrc00DOMnfsewH_w9NFJLtg3H4gJfJdI5gW_q9k--TmA15J0_BdWEiSkj8x3ujbXb-NrCMo9oF0ABIqSbLiiqC7w1-0eNxUC4G-4CmYRJdJSvs-1n93ShRuJYjQW7Ki0LQB07FZjD88p5kScWwDyYNNnRdYX42sWKiMomJr-bjVN8XhLQrLO-Ho5BHVlVllzhwSnkN8RH3xfbudFf5rDKKSWUq9D1vPh-ZqAV5KUZ1WlxQ",
      altText: "Sage Forest Friend"
    },
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_NVcAx9fVjJJGIeNI4PzNcdiHvBj6bOrc00DOMnfsewH_w9NFJLtg3H4gJfJdI5gW_q9k--TmA15J0_BdWEiSkj8x3ujbXb-NrCMo9oF0ABIqSbLiiqC7w1-0eNxUC4G-4CmYRJdJSvs-1n93ShRuJYjQW7Ki0LQB07FZjD88p5kScWwDyYNNnRdYX42sWKiMomJr-bjVN8XhLQrLO-Ho5BHVlVllzhwSnkN8RH3xfbudFf5rDKKSWUq9D1vPh-ZqAV5KUZ1WlxQ",
        altText: "Sage Forest Friend"
      }
    ],
    price: { amount: "74.00", currencyCode: "USD" },
    variants: [
      {
        id: "gid://shopify/ProductVariant/501",
        title: "Default Title",
        availableForSale: true,
        price: { amount: "74.00", currencyCode: "USD" },
        selectedOptions: [{ name: "Title", value: "Default Title" }]
      }
    ],
    options: [{ name: "Title", values: ["Default Title"] }],
    productType: "Plushies"
  }
];

// ─── Exports ───────────────────────────────────────────────────────────────

export async function getProducts(first = 50) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      return MOCK_PRODUCTS;
    }
    const data = await shopifyFetch(PRODUCTS_QUERY, { first });
    const normalized = data.products.edges.map((e: any) => normalizeProduct(e.node));
    if (normalized.length === 0) return MOCK_PRODUCTS;
    return normalized;
  } catch (error) {
    console.error('Failed to fetch products from Shopify, using mock data:', error);
    return MOCK_PRODUCTS;
  }
}

export async function getProductByHandle(handle: string) {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      return MOCK_PRODUCTS.find(p => p.handle === handle) || null;
    }
    const data = await shopifyFetch(PRODUCT_BY_HANDLE_QUERY, { handle });
    if (!data?.productByHandle) {
      return MOCK_PRODUCTS.find(p => p.handle === handle) || null;
    }
    return normalizeProduct(data.productByHandle);
  } catch (error) {
    console.error(`Failed to fetch product ${handle} from Shopify, using mock data:`, error);
    return MOCK_PRODUCTS.find(p => p.handle === handle) || null;
  }
}


export async function createCart(variantId?: string, quantity = 1) {
  const lines = variantId ? [{ merchandiseId: variantId, quantity }] : [];
  const data = await shopifyFetch(CREATE_CART_MUTATION, { lines });
  return data.cartCreate.cart;
}

export async function addToCart(cartId: string, variantId: string, quantity = 1) {
  const data = await shopifyFetch(ADD_TO_CART_MUTATION, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  });
  return data.cartLinesAdd.cart;
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number) {
  const data = await shopifyFetch(UPDATE_CART_MUTATION, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });
  return data.cartLinesUpdate.cart;
}

export async function removeCartLine(cartId: string, lineId: string) {
  const data = await shopifyFetch(REMOVE_CART_LINES_MUTATION, {
    cartId,
    lineIds: [lineId],
  });
  return data.cartLinesRemove.cart;
}

const MOCK_POLICIES = {
  privacyPolicy: {
    title: "Privacy Policy",
    body: `
      <h2>1. Introduction</h2>
      <p>Welcome to Gugugaga Sanctuary. We value your privacy and are committed to protecting your personal data.</p>
      <h2>2. Data We Collect</h2>
      <p>We collect email addresses for newsletters and transaction information to process orders.</p>
      <h2>3. How We Use Data</h2>
      <p>Your data is used solely to fulfill orders and send updates about our comfort drops.</p>
    `,
    url: "/policies/privacy"
  },
  termsOfService: {
    title: "Terms of Service",
    body: `
      <h2>1. General Terms</h2>
      <p>By accessing Gugugaga Sanctuary, you agree to follow these Terms of Service.</p>
      <h2>2. E-commerce Conditions</h2>
      <p>All transactions are securely processed. Prices and availability of our emotional companions are subject to change.</p>
      <h2>3. Shipping & Delivery</h2>
      <p>We provide worldwide shipping. Delivery times depend on your destination.</p>
    `,
    url: "/policies/terms"
  },
  refundPolicy: {
    title: "Refund Policy",
    body: `
      <h2>1. Returns</h2>
      <p>We want you to love your companion. We offer a 30-day return policy if the item is in its original, squishy condition.</p>
      <h2>2. Refunds</h2>
      <p>Once received, refunds are processed back to your original payment method within 5-7 business days.</p>
    `,
    url: "/policies/refunds"
  },
  shippingPolicy: {
    title: "Shipping Policy",
    body: `
      <h2>1. Shipping rates</h2>
      <p>Free express shipping on all orders over $150. Standard rates apply otherwise.</p>
      <h2>2. Delivery times</h2>
      <p>Orders are dispatched within 2 business days. International shipping takes 5-10 business days.</p>
    `,
    url: "/policies/shipping"
  },
  legalNotice: {
    title: "Legal Notice",
    body: `
      <h2>Gugugaga Sanctuary Ltd.</h2>
      <p>Operational headquarters: Tokyo / London / New York.</p>
      <p>Contact: support@gugugagaworld.com</p>
    `,
    url: "/policies/legal"
  }
};

export async function getShopPolicies() {
  try {
    if (!SHOPIFY_DOMAIN || !SHOPIFY_TOKEN) {
      return MOCK_POLICIES;
    }
    const data = await shopifyFetch(SHOP_POLICIES_QUERY);
    if (!data?.shop) return MOCK_POLICIES;
    return data.shop;
  } catch (error) {
    console.error('Failed to fetch policies from Shopify, using mock data:', error);
    return MOCK_POLICIES;
  }
}

export async function subscribeNewsletter(email: string) {
  try {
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
    return { success: false, message: 'Failed to subscribe. Please try again.' };
  }
}
