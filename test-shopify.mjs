// test-shopify.mjs
import fetch from 'node-fetch'; // Requires node fetch, or Node 18+ native fetch

const DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN;
const TOKEN = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN;

if (!DOMAIN || !TOKEN) {
  console.error("❌ Missing environment variables. Please provide NEXT_PUBLIC_SHOPIFY_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN.");
  process.exit(1);
}

const endpoint = `https://${DOMAIN}/api/2024-01/graphql.json`;

const query = `
  {
    shop {
      name
    }
  }
`;

console.log('--- SHOPIFY API TEST ---');
console.log(`📡 Endpoint: ${endpoint}`);
console.log(`🔑 Token length: ${TOKEN.length} characters`);
console.log(`------------------------`);

try {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Shopify-Storefront-Access-Token': TOKEN,
    },
    body: JSON.stringify({ query }),
  });

  console.log(`HTTP Status: ${res.status} ${res.statusText}`);

  const text = await res.text();
  console.log('Response Body:', text);

  if (res.ok) {
    console.log('✅ Connection Successful!');
  } else {
    console.error('❌ Connection Failed. Check your token and permissions.');
  }

} catch (error) {
  console.error('Network Error:', error);
}
