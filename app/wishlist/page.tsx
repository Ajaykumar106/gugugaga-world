import React from 'react';
import { Metadata } from 'next';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import WishlistGrid from '@/components/wishlist/WishlistGrid';

export const metadata: Metadata = {
  title: "Your Wishlist | Gugu Gaga World",
  description: "View your saved plushies and cute collectibles at Gugu Gaga World.",
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return (
    <div className="min-h-screen bg-warm-cream flex flex-col font-poppins text-elegant-charcoal">
      <ProductNav />
      <main className="flex-grow max-w-container-max-width mx-auto px-4 md:px-margin-desktop w-full py-12">
        <div className="flex items-center gap-3 mb-8">
          <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-4xl text-red-500 animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
          <h1 className="font-display-lg text-4xl md:text-5xl font-bold">Your Wishlist</h1>
        </div>
        <WishlistGrid />
      </main>
      <ProductFooter />
    </div>
  );
}
