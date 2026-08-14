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
                className={`group relative min-w-[120px] w-[120px] md:min-w-[260px] md:w-[260px] aspect-[3/4] rounded-3xl md:rounded-[2.5rem] ${bgColor} overflow-visible snap-start shrink-0 flex items-center justify-center`}
              >
                {/* Product Image */}
                <Link href={`/products/${product.handle}`} className="absolute inset-0 z-10">
                  <Image
                    src={imgUrl}
                    alt={product.title}
                    fill
                    className="object-contain p-4 md:p-8 group-hover:scale-105 transition-transform duration-700 drop-shadow-xl"
                    sizes="(max-width: 600px) 160px, 260px"
                  />
                </Link>

                {/* NEW Badge */}
                <div className="absolute top-3 left-3 md:top-6 md:left-6 z-20 w-8 h-8 md:w-12 md:h-12 bg-white text-[#00A896] rounded-full flex items-center justify-center shadow-lg pointer-events-none transform -rotate-12 border border-dashed border-[#00A896] md:border-2">
                  <span className="font-bold text-[8px] md:text-xs uppercase tracking-widest leading-none text-center">NEW</span>
                </div>

                {/* Big 3D Category Text Bottom Left */}
                <div className="absolute bottom-3 left-3 md:bottom-6 md:left-6 z-20 pointer-events-none">
                  <span 
                    className="font-display-lg text-xl md:text-4xl text-white font-black tracking-widest uppercase"
                    style={{ WebkitTextStroke: '1px #005C53', textShadow: '2px 2px 0px rgba(0,0,0,0.15)' }}
                  >
                    {categoryLabel}
                  </span>
                </div>

                {/* Arrow Icon Button Bottom Right */}
                <div className="absolute bottom-3 right-3 md:bottom-6 md:right-6 z-20 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-0 transition-transform duration-300">
                  <span className="material-symbols-outlined text-sm md:text-base text-[#00A896]">north_east</span>
                </div>

                {/* Hover Pop-up White Box Bottom Right */}
                <div className="absolute -bottom-6 -right-2 md:-right-6 z-30 bg-white p-4 rounded-2xl shadow-xl w-[260px] opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-4">
                  <div className="w-12 h-12 relative bg-gray-50 rounded-lg shrink-0 overflow-hidden">
                    <Image src={imgUrl} alt={product.title} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-elegant-charcoal truncate">{product.title}</h4>
                    <p className="text-xs font-bold text-elegant-charcoal/70 mt-1">{price}</p>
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
