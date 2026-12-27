"use client";

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCurrency } from '../CurrencyContext';
import type { ShopifyProduct } from '@/lib/shopify-types';

interface LifestyleProductSliderProps {
  title: string;
  products: ShopifyProduct[];
}

export default function LifestyleProductSlider({ title, products }: LifestyleProductSliderProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { formatPrice } = useCurrency();

  if (!products || products.length === 0) return null;

  if (!products || products.length === 0) return null;

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -350 : 350,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-10 md:py-16 bg-white overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8 md:mb-12 flex justify-between items-end">
        <h2 className="font-display-lg text-2xl md:text-3xl lg:text-4xl text-elegant-charcoal font-bold uppercase tracking-wide">
          {title}
        </h2>

        <div className="flex items-center gap-4">
          <Link
            href="/collections?sort=newest"
            className="text-sm font-bold text-[#00A896] hover:text-elegant-charcoal uppercase tracking-widest transition-colors flex items-center gap-1 mr-2"
          >
            VIEW ALL <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
          </Link>
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scrollBy('left')}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-colors"
              aria-label="Scroll left"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
            </button>
            <button
              onClick={() => scrollBy('right')}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-colors"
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
            const imgUrl =
              product.featuredImage?.url ||
              product.images?.[0]?.url ||
              '/images/gugugaga-logo.png';
            const secondImgUrl = product.images?.[1]?.url;
            const priceNum = parseFloat(product.price?.amount || '0');
            const compareAtNum = parseFloat(product.compareAtPrice?.amount || '0');
            const bgColors = ['bg-[#A1C9F1]', 'bg-[#FCAEAE]', 'bg-[#B5EAD7]', 'bg-[#FFDAC1]'];
            const bgColor = bgColors[index % bgColors.length];

            let displayBadge = 'NEW';
            if (product.tags?.some((t) => t.toLowerCase() === 'trending')) {
              displayBadge = 'TRENDING';
            }

            return (
              <div
                key={product.id}
                className="group relative min-w-[140px] w-[140px] md:min-w-[188px] md:w-[188px] snap-start shrink-0 flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                <Link
                  href={`/products/${product.handle}`}
                  className={`relative aspect-square rounded-2xl overflow-hidden mb-3 ${bgColor} block shadow-sm group-hover:shadow-md transition-shadow`}
                >
                  <Image
                    src={imgUrl}
                    alt={product.title}
                    fill
                    className={`object-cover transition-[transform,opacity] duration-500 ${
                      secondImgUrl ? 'group-hover:opacity-0' : 'group-hover:scale-105'
                    }`}
                    sizes="(max-width: 600px) 150px, 200px"
                  />
                  {secondImgUrl && (
                    <Image
                      src={secondImgUrl}
                      alt={`${product.title} alternate`}
                      fill
                      className="object-cover opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-[transform,opacity] duration-500"
                      sizes="(max-width: 600px) 150px, 200px"
                    />
                  )}
                  <div className="absolute top-2 left-2 z-10 bg-elegant-charcoal text-white text-[8px] md:text-[9px] font-extrabold px-1.5 py-0.5 rounded shadow-sm uppercase tracking-wider">
                    {displayBadge}
                  </div>
                </Link>

                <div className="flex flex-col px-1">
                  <Link href={`/products/${product.handle}`}>
                    <h3 className="font-bold text-xs md:text-sm text-elegant-charcoal line-clamp-2 mb-1 group-hover:text-[#00A896] transition-colors">
                      {product.title}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-1.5 mt-auto pt-1">
                    <span className="text-[14px] md:text-lg font-bold text-elegant-charcoal leading-none">
                      {formatPrice(priceNum, product.price?.currencyCode)}
                    </span>
                    {compareAtNum > priceNum && (
                      <span className="text-[11px] md:text-xs text-gray-500 line-through">
                        {formatPrice(compareAtNum, product.compareAtPrice?.currencyCode || product.price?.currencyCode)}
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
