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
                className={`group relative min-w-[280px] w-[280px] md:min-w-[320px] md:w-[320px] aspect-[3/4] rounded-[2.5rem] ${bgColor} overflow-visible snap-start shrink-0 flex items-center justify-center`}
              >
                {/* Product Image */}
                <Link href={`/products/${product.handle}`} className="absolute inset-0 z-10">
                  <Image
                    src={imgUrl}
                    alt={product.title}
                    fill
                    className="object-contain p-8 group-hover:scale-105 transition-transform duration-700 drop-shadow-xl"
                    sizes="(max-width: 600px) 280px, 320px"
                  />
                </Link>

                {/* NEW Badge */}
                <div className="absolute top-6 left-6 z-20 w-12 h-12 bg-white text-[#00A896] rounded-full flex items-center justify-center shadow-lg pointer-events-none transform -rotate-12 border-2 border-dashed border-[#00A896]">
                  <span className="font-bold text-xs uppercase tracking-widest leading-none text-center">NEW</span>
                </div>

                {/* Big 3D Category Text Bottom Left */}
                <div className="absolute bottom-6 left-6 z-20 pointer-events-none">
                  <span 
                    className="font-display-lg text-4xl text-white font-black tracking-widest uppercase"
                    style={{ WebkitTextStroke: '1.5px #005C53', textShadow: '3px 3px 0px rgba(0,0,0,0.15)' }}
                  >
                    {categoryLabel}
                  </span>
                </div>

                {/* Arrow Icon Button Bottom Right */}
                <div className="absolute bottom-6 right-6 z-20 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md group-hover:scale-0 transition-transform duration-300">
                  <span className="material-symbols-outlined text-[#00A896]">north_east</span>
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
                  <a
                    href={`https://wa.me/your-number?text=Hi! I want to buy ${product.title}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-[#25D366] hover:bg-[#1DA851] rounded-full flex items-center justify-center shrink-0 transition-colors"
                  >
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
