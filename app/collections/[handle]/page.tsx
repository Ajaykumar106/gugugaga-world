import React from 'react';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import CollectionsClient from '@/components/collections/CollectionsClient';
import { getCollectionProducts } from '@/lib/shopify';

import { Metadata } from 'next';

export async function generateMetadata(props: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await props.params;
  const formattedHandle = handle.charAt(0).toUpperCase() + handle.slice(1).replace('-', ' ');
  return {
    title: `${formattedHandle} Collection - Gugugaga World`,
    description: `Shop the best ${formattedHandle} at Gugugaga World. Premium quality, expertly crafted.`,
  };
}

export default async function CollectionHandlePage(props: { params: Promise<{ handle: string }> }) {
  const { handle } = await props.params;
  const products = await getCollectionProducts(handle, 50);

  return (
    <>
      <ProductNav />
      <main className="min-h-screen">
        <CollectionsClient 
          initialProducts={products} 
          collectionTitle={handle.replace('-', ' ')}
        />
      </main>
      <ProductFooter />
    </>
  );
}
