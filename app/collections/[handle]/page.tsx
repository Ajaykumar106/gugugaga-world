import React from 'react';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import CollectionsClient from '@/components/collections/CollectionsClient';

export const metadata = {
  title: "Premium Plushie Sanctuary | Collections - Gugugaga World",
  description: "Browse our premium emotional support companions, custom styled for your sanctuary. Grade-A cloud softness.",
};

export default function CollectionHandlePage() {
  return (
    <>
      <ProductNav />
      <main className="min-h-screen">
        <CollectionsClient />
      </main>
      <ProductFooter />
    </>
  );
}
