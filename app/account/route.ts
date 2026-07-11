import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const shopifyDomain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || process.env.SHOPIFY_DOMAIN || process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || process.env.SHOPIFY_STORE_DOMAIN;
  
  if (!shopifyDomain) {
    // Fallback if no domain is configured
    return NextResponse.redirect(new URL('/', request.url));
  }

  const cleanDomain = shopifyDomain.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
  const accountUrl = `https://${cleanDomain}/account/login`;
  
  return NextResponse.redirect(accountUrl);
}
