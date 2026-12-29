import React from 'react';
import { Metadata } from 'next';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import SearchPageClient from '@/components/SearchPageClient';
import { getProducts } from '@/lib/shopify';

export const revalidate = 30;

export const metadata: Metadata = {
  title: 'Search Products',
  description:
    'Search Gugu Gaga World for cute penguin plushies, keychains, desk mats, blankets, towels, stickers, and kawaii gifts.',
  robots: { index: false, follow: true },
};

export default async function SearchPage(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = props.searchParams ? await props.searchParams : {};
  const initialQuery = typeof sp?.q === 'string' ? sp.q : '';
  const products = await getProducts(250);

  return (
    <>
      <ProductNav />
      <main className="min-h-screen bg-white">
        <SearchPageClient initialProducts={products} initialQuery={initialQuery} />
      </main>
      <ProductFooter />
    </>
  );
}
