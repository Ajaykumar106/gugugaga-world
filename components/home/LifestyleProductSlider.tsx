"use client";

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '@/lib/shopify';

interface LifestyleProductSliderProps {
  title: string;
  products: any[];
}

export default function LifestyleProductSlider({ title, products }: LifestyleProductSliderProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = 350;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section className="py-10 md:py-16 bg-white overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 md:mb-12 flex justify-between items-end">
        <h2 className="font-display-lg text-2xl md:text-3xl lg:text-4xl text-elegant-charcoal font-bold uppercase tracking-wide">
          {title}
        </h2>
        
        {/* Navigation Arrows & View All */}
        <div className="flex items-center gap-4">
          <a href="/collections?sort=newest" className="text-sm font-bold text-[#00A896] hover:text-elegant-charcoal uppercase tracking-widest transition-colors flex items-center gap-1 mr-4">
            VIEW ALL <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
          </a>
          <div className="hidden md:flex gap-4">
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
      </div>

      <div className="relative max-w-container-max-width mx-auto">
        <div 
          ref={scrollContainerRef}
          className="flex gap-4 md:gap-6 overflow-x-auto pl-4 md:pl-margin-desktop pr-4 pb-12 hide-scrollbar snap-x snap-mandatory"
        >
          {products.map((product, index) => {
            const imgUrl = product.featuredImage?.url || '/images/penguin_lifestyle_hero.png';
            const price = product.price ? formatPrice(product.price.amount, product.price.currencyCode) : '$0.00';
            const categoryLabel = product.productType || 'KAWAII';
            
            // Random vibrant background color for the image container to match screenshot 3
            const bgColors = ['bg-[#A1C9F1]', 'bg-[#FCAEAE]', 'bg-[#B5EAD7]', 'bg-[#FFDAC1]'];
            const bgColor = bgColors[index % bgColors.length];

            return (
              <div
                key={product.id}
                className="group relative min-w-[140px] w-[140px] md:min-w-[220px] md:w-[220px] snap-start shrink-0 flex flex-col"
              >
                {/* Product Image */}
                <Link href={`/products/${product.handle}`} className={`relative aspect-[4/5] rounded-xl overflow-hidden mb-3 ${bgColor} block`}>
                  <Image
                    src={imgUrl}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 600px) 140px, 220px"
                  />
                  {/* NEW Badge */}
                  <div className="absolute top-2 left-2 z-10 bg-white text-[#00A896] text-[8px] md:text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm">
                    NEW
                  </div>
                </Link>

                {/* Product Info */}
                <div className="flex flex-col px-1">
                  <h3 className="font-bold text-xs md:text-sm text-elegant-charcoal line-clamp-2 mb-1 group-hover:text-[#00A896] transition-colors">
                    {product.title}
                  </h3>
                  <div className="flex flex-col mt-auto pt-1">
                    <div className="flex items-center gap-1.5">
                      {product.compareAtPrice && parseFloat(product.compareAtPrice.amount) > parseFloat(product.price?.amount || '0') && (
                        <span className="text-[10px] md:text-xs font-black text-[#CC0C39] bg-[#CC0C39]/10 px-1 py-0.5 rounded">
                          -{Math.round(((parseFloat(product.compareAtPrice.amount) - parseFloat(product.price?.amount || '0')) / parseFloat(product.compareAtPrice.amount)) * 100)}%
                        </span>
                      )}
                      <span className="text-[14px] md:text-lg font-extrabold text-elegant-charcoal leading-none">{price}</span>
                    </div>
                    {product.compareAtPrice && parseFloat(product.compareAtPrice.amount) > parseFloat(product.price?.amount || '0') && (
                      <span className="text-[10px] md:text-xs text-gray-500 line-through mt-0.5">
                        M.R.P: {formatPrice(product.compareAtPrice.amount, product.compareAtPrice.currencyCode)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
