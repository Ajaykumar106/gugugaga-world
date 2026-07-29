require('dotenv').config({ path: '.env.local' });
const q = `query {
  productByHandle(handle: "cute-cute-penguin-case") {
    options { name values }
    variants(first: 10) { edges { node { id title selectedOptions { name value } } } }
  }
}`;
fetch('https://gugugaga-world.myshopify.com/api/2024-10/graphql.json', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'X-Shopify-Storefront-Access-Token': process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN
  },
  body: JSON.stringify({ query: q })
}).then(r => r.json()).then(j => console.log(JSON.stringify(j, null, 2)));
