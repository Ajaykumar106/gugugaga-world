import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <ProductNav />
      <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-display-lg text-6xl text-primary mb-4">404</h1>
        <h2 className="font-display-lg text-3xl text-elegant-charcoal mb-4">Page Not Found</h2>
        <p className="font-body-md text-on-surface-variant max-w-md mx-auto mb-8">
          The page you are looking for doesn&apos;t exist or has been moved. 
          Let&apos;s get you back to comfort.
        </p>
        <Link 
          href="/" 
          className="bg-elegant-charcoal text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-colors"
        >
          Return Home
        </Link>
      </main>
      <ProductFooter />
    </>
  );
}
