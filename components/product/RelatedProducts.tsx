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
    price: p.price?.amount ? `$${parseFloat(p.price.amount).toFixed(2)}` : "Price Unavailable",
    image: p.images?.[0]?.url || p.featuredImage?.url || "",
  }));

  return (
    <section className="py-16 mt-16 border-t border-outline-variant/30">
      <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal mb-8 text-center">You May Also Like</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-gutter">
        {mappedProducts.slice(0, 4).map((product) => (
          <Link
            key={product.id}
            href={`/products/${product.handle}`}
            className="flex flex-col group w-full"
          >
            <div className="aspect-[4/5] bg-gray-50 border border-gray-100 rounded-t-[2.5rem] rounded-b-xl overflow-hidden mb-4 relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
              {product.image ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-elegant-charcoal/20">
                  <span className="material-symbols-outlined text-4xl">image</span>
                </div>
              )}
              
              {/* NEW ARRIVAL Badge - Sticker Style */}
              <div className="absolute top-2 right-2 w-12 h-12 md:w-16 md:h-16 bg-[#FFF9E6] border border-dashed border-[#00A896] text-[#00A896] rounded-full flex flex-col items-center justify-center rotate-12 shadow-sm">
                <span className="text-[7px] md:text-[9px] font-bold uppercase text-center leading-none tracking-widest">
                  NEW<br/>ARRIVAL
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 px-1 mb-4 flex-grow">
              <h3 className="font-medium text-[11px] md:text-[13px] text-elegant-charcoal uppercase tracking-widest line-clamp-2 min-h-[32px]">
                {product.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-bold text-[13px] md:text-[15px] text-elegant-charcoal">
                  {product.price}
                </span>
              </div>
            </div>

            {/* Full Width Teal Add to Cart Button */}
            <button className="w-full bg-[#00A896] text-white py-2.5 md:py-3 rounded-full font-bold text-[11px] md:text-[13px] uppercase tracking-widest hover:bg-[#008f80] transition-colors mt-auto">
              ADD TO CART
            </button>
          </Link>
        ))}
      </div>
    </section>
  );
}
