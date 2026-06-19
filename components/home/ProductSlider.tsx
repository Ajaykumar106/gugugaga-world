"use client";

import React from 'react';

interface ProductSliderProps {
  title: string;
  products: any[];
}

export default function ProductSlider({ title, products }: ProductSliderProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8">
        <div className="flex justify-between items-end border-b border-elegant-charcoal/10 pb-4">
          <h2 className="font-headline-md text-2xl md:text-4xl text-elegant-charcoal font-bold tracking-tight uppercase">
            {title}
          </h2>
          <a href="/collections/all" className="text-sm font-bold text-digital-lavender hover:text-elegant-charcoal uppercase tracking-widest transition-colors flex items-center gap-1">
            VIEW ALL <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
          </a>
        </div>
      </div>

      <div className="flex gap-4 md:gap-6 overflow-x-auto px-4 md:px-margin-desktop pb-8 hide-scrollbar snap-x">
        {products.map((product) => {
          const firstImage = product.images?.[0]?.url;
          return (
            <a 
              key={product.id} 
              href={`/products/${product.handle}`}
              className="flex flex-col min-w-[200px] md:min-w-[280px] w-[200px] md:w-[280px] snap-start group"
            >
              <div className="aspect-[4/5] bg-surface-container-low rounded-2xl overflow-hidden mb-4 relative">
                {firstImage ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img 
                    src={firstImage} 
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-elegant-charcoal/30">
                    <span className="material-symbols-outlined text-4xl">image</span>
                  </div>
                )}
                {/* Sale Badge (Mock) */}
                <div className="absolute top-3 left-3 bg-[#F83A3A] text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">
                  SALE
                </div>
              </div>
              
              <div className="flex flex-col gap-1">
                <h3 className="font-bold text-sm md:text-base text-elegant-charcoal truncate">
                  {product.title}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-base md:text-lg text-elegant-charcoal">
                    {product.priceRange?.minVariantPrice?.currencyCode} {product.priceRange?.minVariantPrice?.amount}
                  </span>
                  {/* Mock old price */}
                  <span className="text-xs md:text-sm text-elegant-charcoal/50 line-through">
                    {product.priceRange?.minVariantPrice?.currencyCode} {(parseFloat(product.priceRange?.minVariantPrice?.amount || "0") * 1.5).toFixed(2)}
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
