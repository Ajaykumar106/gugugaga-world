"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '@/lib/shopify';

interface RelatedProductsProps {
  products: any[];
  title?: string;
  subtitle?: string;
}

export default function RelatedProducts({ products, title = "YOU MAY ALSO LIKE", subtitle = "Customers who viewed this item also bought" }: RelatedProductsProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  if (!products || products.length === 0) return null;

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = 300;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section id="related-products" className="py-12 border-t border-elegant-charcoal/10 mt-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <div className="flex items-center gap-4">
            <h2 className="font-display-lg text-2xl md:text-3xl text-elegant-charcoal font-bold uppercase tracking-wide">
              {title}
            </h2>
            <Link href="/collections/all" className="hidden md:inline-block text-xs font-bold text-digital-lavender uppercase tracking-widest hover:underline">
              View All
            </Link>
          </div>
          <p className="text-elegant-charcoal/60 mt-1 text-sm">{subtitle}</p>
        </div>
        
        {/* Navigation Arrows */}
        <div className="hidden md:flex gap-3">
          <button
            onClick={() => scrollBy('left')}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-all"
            aria-label="Scroll left"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <button
            onClick={() => scrollBy('right')}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-all"
            aria-label="Scroll right"
          >
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </button>
        </div>
      </div>

      <div className="relative -mx-4 md:mx-0">
        <div 
          ref={scrollContainerRef}
          className="flex gap-3 md:gap-6 overflow-x-auto px-4 md:px-0 pb-8 hide-scrollbar snap-x snap-mandatory"
        >
          {products.map((product) => {
            const imgUrl = product.featuredImage?.url || '/products/plush.png';
            const price = product.price ? formatPrice(product.price.amount, product.price.currencyCode) : '$0.00';
            
            return (
              <Link
                key={product.id}
                href={`/products/${product.handle}`}
                className="group w-[140px] md:w-[200px] shrink-0 snap-start block"
              >
                <div className="aspect-[4/5] relative bg-gray-100 rounded-2xl md:rounded-3xl overflow-hidden mb-3 md:mb-4">
                  <Image
                    src={imgUrl}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 600px) 140px, 200px"
                  />
                  {/* Quick Add overlay */}
                  <div className="absolute inset-x-2 md:inset-x-4 bottom-2 md:bottom-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="bg-white/90 backdrop-blur text-elegant-charcoal text-center py-2 md:py-3 rounded-lg md:rounded-xl font-bold text-[10px] md:text-sm uppercase shadow-lg">
                      View
                    </div>
                  </div>
                </div>
                <h3 className="font-bold text-elegant-charcoal text-[11px] md:text-sm leading-tight line-clamp-2 mb-1 group-hover:text-[#00A896] transition-colors">{product.title}</h3>
                <p className="font-bold text-elegant-charcoal/70 text-xs md:text-sm">{price}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
