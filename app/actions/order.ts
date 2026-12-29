'use server';

import { SHOPIFY_DOMAIN } from '@/lib/shopify';

export interface OrderLookupResult {
  found: boolean;
  requiresPortal?: boolean;
  portalUrl: string;
  orderName?: string;
  fulfillmentStatus?: string;
  financialStatus?: string;
  createdAt?: string;
  trackingNumbers?: string[];
  trackingUrls?: string[];
  trackingCompany?: string;
  items?: Array<{ title: string; quantity: number }>;
  message?: string;
}

export async function lookupOrderAction(
  rawOrderNumber: string,
  rawEmail: string
): Promise<OrderLookupResult> {
  const host = SHOPIFY_DOMAIN || 'hnx15w-m0.myshopify.com';
  const portalUrl = `https://${host}/account`;

  const orderNum = rawOrderNumber
    .trim()
    .replace(/^#/, '')
    .replace(/[^a-zA-Z0-9-]/g, '')
    .slice(0, 32);
  const email = rawEmail.trim().toLowerCase();
  const isValidEmail =
    email.length > 3 &&
    email.length <= 254 &&
    /^[^\s@"'\\<>]+@[^\s@"'\\<>]+\.[^\s@"'\\<>]+$/.test(email);

  if (!orderNum || !isValidEmail) {
    return {
      found: false,
      portalUrl,
      message: 'Please enter both your Order Number (e.g. #1001) and checkout Email.',
    };
  }

  const adminToken =
    process.env.SHOPIFY_ADMIN_ACCESS_TOKEN || process.env.SHOPIFY_ADMIN_TOKEN || '';

  // If an Admin API token is configured, query the live order directly on the server
  if (adminToken && host) {
    try {
      const endpoint = `https://${host}/admin/api/2024-10/graphql.json`;
      const query = `
        query FindOrder($q: String!) {
          orders(first: 3, query: $q) {
            edges {
              node {
                name
                email
                createdAt
                displayFinancialStatus
                displayFulfillmentStatus
                lineItems(first: 10) {
                  edges { node { title quantity } }
                }
                fulfillments(first: 5) {
                  trackingInfo(first: 5) {
                    company
                    number
                    url
                  }
                }
              }
            }
          }
        }
      `;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Access-Token': adminToken,
        },
        body: JSON.stringify({
          query,
          variables: { q: `name:#${orderNum} email:${email}` },
        }),
        cache: 'no-store',
      });

      if (res.ok) {
        const json = await res.json();
        const edges = json?.data?.orders?.edges || [];
        const match = edges.find(
          (e: { node?: { email?: string } }) =>
            (e?.node?.email || '').toLowerCase() === email
        )?.node;

        if (match) {
          const trackingNumbers: string[] = [];
          const trackingUrls: string[] = [];
          let trackingCompany = '';
          for (const f of match.fulfillments || []) {
            for (const t of f.trackingInfo || []) {
              if (t.number) trackingNumbers.push(t.number);
              if (t.url) trackingUrls.push(t.url);
              if (t.company && !trackingCompany) trackingCompany = t.company;
            }
          }

          return {
            found: true,
            portalUrl,
            orderName: match.name,
            createdAt: match.createdAt,
            financialStatus: match.displayFinancialStatus,
            fulfillmentStatus: match.displayFulfillmentStatus,
            trackingCompany,
            trackingNumbers,
            trackingUrls,
            items: (match.lineItems?.edges || []).map(
              (e: { node: { title: string; quantity: number } }) => e.node
            ),
          };
        }

        return {
          found: false,
          portalUrl,
          message: `We couldn't find order #${orderNum} under ${email}. Double-check the email used at checkout or enter your tracking number directly in the Tracking Number tab.`,
        };
      }
    } catch (err) {
      console.error('Order lookup error:', err);
    }
  }

  // Fallback when only Storefront API token is set: prompt the live Shopify Order Account Portal window
  return {
    found: false,
    requiresPortal: true,
    portalUrl,
    orderName: `#${orderNum}`,
    message:
      'Open your verified Shopify Order Portal window below (sign in with your checkout email code) to view real-time order preparation & grab your tracking number!',
  };
}
