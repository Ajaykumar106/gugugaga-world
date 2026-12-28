import React from 'react';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import TrackOrderClient from '@/components/TrackOrderClient';
import { SHOPIFY_DOMAIN } from '@/lib/shopify';

export const metadata = {
  title: 'Track Your Order - Gugu Gaga World',
  description: 'Track your Gugu Gaga World plushie or collectible order live in real time.',
  robots: { index: false, follow: false },
};

export default async function TrackOrderPage(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const sp = props.searchParams ? await props.searchParams : {};
  const initialNum =
    typeof sp?.num === 'string'
      ? sp.num
      : typeof sp?.tracking === 'string'
      ? sp.tracking
      : '';

  return (
    <>
      <ProductNav />
      <main className="min-h-screen bg-[#FAFDFC]">
        <TrackOrderClient
          initialTrackingNumber={initialNum}
          storeDomain={SHOPIFY_DOMAIN || 'hnx15w-m0.myshopify.com'}
        />
      </main>
      <ProductFooter />
    </>
  );
}
