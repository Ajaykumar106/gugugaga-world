import React from 'react';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import CollectionsClient from '@/components/collections/CollectionsClient';
import { getProducts } from '@/lib/shopify';
import RelatedProducts from '@/components/product/RelatedProducts';

export const revalidate = 30;

export const metadata = {
  title: "Premium Plushie Sanctuary | Collections - Gugu Gaga World",
  description: "Browse our premium emotional support companions, custom styled for your sanctuary. Grade-A cloud softness.",
};

export default async function CollectionsPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  const category = (searchParams?.category as string) || 'All';
  const searchQuery = (searchParams?.q as string) || '';
  const sort = (searchParams?.sort as string) || 'Featured';
  
  // Format query for Shopify Storefront API
  const shopifyQuery = searchQuery ? searchQuery : undefined;
  
  let products: any[] = [];
  try {
    products = await getProducts(250, shopifyQuery);
  } catch (error) {
    console.warn('Shopify products fetch failed or unconfigured, fallback loaded:', error);
  }

  return (
    <>
      <ProductNav />
      <main className="min-h-screen bg-white">
        <CollectionsClient 
          key={`${category}-${searchQuery}-${sort}`}
          initialCategory={category}
          initialSearchQuery={searchQuery}
          initialSort={sort}
          initialProducts={products}
          collectionTitle={
            searchQuery 
              ? `Search Results for "${searchQuery}"` 
              : category !== 'All' 
                ? category 
                : sort === 'best-selling' 
                  ? 'TRENDING PRODUCTS' 
                  : sort === 'newest' 
                    ? 'NEW ARRIVALS' 
                    : 'ALL PRODUCTS'
          }
        />
        <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop pb-16">
          <RelatedProducts 
            products={products.slice(0, 8)} 
            title="TRENDING RIGHT NOW" 
            subtitle="Explore these community favorites before you go" 
          />
        </div>
      </main>
      <ProductFooter />
    </>
  );
}
