import React from 'react';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import CollectionsClient from '@/components/collections/CollectionsClient';
import { getProducts } from '@/lib/shopify';

export const metadata = {
  title: "Premium Plushie Sanctuary | Collections - Gugu Gaga World",
  description: "Browse our premium emotional support companions, custom styled for your sanctuary. Grade-A cloud softness.",
};

export default async function CollectionsPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  const category = (searchParams?.category as string) || 'All';
  const searchQuery = (searchParams?.q as string) || '';
  
  // Format query for Shopify Storefront API
  // e.g. title:keyword OR product_type:keyword
  const shopifyQuery = searchQuery ? `title:*${searchQuery}* OR tag:*${searchQuery}*` : undefined;
  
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
