"use client";

import React from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  handle: string;
  title: string;
  price: string;
  image: string;
}

export default function RelatedProducts({ products }: { products: any[] }) {
  if (!products || products.length === 0) return null;

  const mappedProducts: Product[] = products.map((p) => ({
    id: p.id,
    handle: p.handle,
    title: p.title,
    price: p.price?.amount ? `Rs. ${Math.round(parseFloat(p.price.amount)).toLocaleString('en-IN')}` : "Price Unavailable",
    image: p.images?.[0]?.url || p.featuredImage?.url || "",
  }));

  return (
    <section className="py-16 mt-16 border-t border-outline-variant/30">
      <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal mb-8 text-center">You May Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-gutter">
        {mappedProducts.slice(0, 4).map((product) => (
          <div key={product.id} className="group bg-white border border-outline-variant/30 overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
            <Link href={`/products/${product.handle}`} className="flex flex-col h-full">
              <div className="relative aspect-square overflow-hidden bg-surface-container-low">
                {product.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    src={product.image} 
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-outline-variant/20">
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant">image</span>
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h4 className="font-headline-md text-sm md:text-base text-elegant-charcoal mb-2 line-clamp-2">{product.title}</h4>
                <div className="mt-auto pt-2">
                  <span className="font-label-lg text-base md:text-lg text-elegant-charcoal font-bold">{product.price}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
