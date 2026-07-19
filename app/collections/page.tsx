import React from 'react';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import CollectionsClient from '@/components/collections/CollectionsClient';
import { getProducts } from '@/lib/shopify';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Premium Plushie Sanctuary | Collections - Gugu Gaga World",
  description: "Browse our premium emotional support companions, custom styled for your sanctuary. Grade-A cloud softness.",
};

export default async function CollectionsPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  const category = (searchParams?.category as string) || 'All';
  const searchQuery = (searchParams?.q as string) || '';
  
  // Format query for Shopify Storefront API
  // Using native Shopify token matching
  const shopifyQuery = searchQuery ? searchQuery : undefined;
  
  const products = await getProducts(50, shopifyQuery);

  return (
    <>
      <ProductNav />
      <main className="min-h-screen bg-white">
        <CollectionsClient 
          key={`${category}-${searchQuery}`}
          initialCategory={category}
          initialSearchQuery={searchQuery}
          initialProducts={products}
          collectionTitle={searchQuery ? `Search Results for "${searchQuery}"` : "All Products"}
        />
      </main>
      <ProductFooter />
    </>
  );
}
