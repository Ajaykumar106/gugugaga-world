"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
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
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 2);
  }, []);

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [checkScroll, products.length]);

  if (!products || products.length === 0) return null;

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8">
        <div className="flex justify-between items-end border-b border-gray-100 pb-4">
          <h2 className="font-bubble text-2xl md:text-4xl text-elegant-charcoal font-bold uppercase tracking-wide">
            {title}
          </h2>

          <Link
            href="/collections?sort=newest"
            className="font-bubble text-sm font-semibold text-digital-lavender hover:text-elegant-charcoal uppercase tracking-wider transition-colors flex items-center gap-1"
          >
            VIEW ALL <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
          </Link>
        </div>
      </div>

      <div className="relative w-full group">
        {/* Left Floating Arrow — auto appears/disappears */}
        <button
          type="button"
          onClick={() => scrollBy('left')}
          className={`hidden md:flex absolute left-4 md:left-8 top-1/3 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-[opacity,background-color,color] duration-200 ${
            !canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-label="Scroll left"
        >
          <span className="material-symbols-outlined text-2xl">chevron_left</span>
        </button>

        {/* Right Floating Arrow — auto appears/disappears */}
        <button
          type="button"
          onClick={() => scrollBy('right')}
          className={`hidden md:flex absolute right-4 md:right-8 top-1/3 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-md items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-[opacity,background-color,color] duration-200 ${
            !canScrollRight ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-label="Scroll right"
        >
          <span className="material-symbols-outlined text-2xl">chevron_right</span>
        </button>

        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-4 md:gap-6 overflow-x-auto px-4 md:px-margin-desktop pb-8 hide-scrollbar snap-x scroll-pl-4 md:scroll-pl-margin-desktop"
        >
          {products.map((product, index) => {
            const imgUrl =
              product.featuredImage?.url ||
              product.images?.[0]?.url ||
              '/images/gugugaga-butterfly-logo.png';
            const secondImgUrl = product.images?.[1]?.url;
            const priceNum = parseFloat(product.price?.amount || '0');
            const rawCompareAt = parseFloat(product.compareAtPrice?.amount || '0');
            const hasCompareAt = rawCompareAt > priceNum && priceNum > 0;
            let cappedCompareAt = rawCompareAt;
            if (hasCompareAt && (rawCompareAt - priceNum) / rawCompareAt > 0.6) {
              cappedCompareAt = Math.ceil(priceNum * 1.5 * 100) / 100;
            }

            const bgColors = ['bg-[#A1C9F1]/30', 'bg-[#FCAEAE]/30', 'bg-[#B5EAD7]/30', 'bg-[#FFDAC1]/30'];
            const bgColor = bgColors[index % bgColors.length];

            return (
              <div
                key={product.id}
                className="group/card relative min-w-[148px] w-[148px] md:min-w-[190px] md:w-[190px] lg:min-w-[210px] lg:w-[210px] snap-start shrink-0 flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                <Link
                  href={`/products/${product.handle}`}
                  className={`relative aspect-square rounded-2xl overflow-hidden mb-3 ${bgColor} block shadow-sm group-hover/card:shadow-md transition-shadow`}
                >
                  <Image
                    src={imgUrl}
                    alt={product.title}
                    fill
                    className={`object-cover transition-[transform,opacity] duration-500 ${
                      secondImgUrl ? 'group-hover/card:opacity-0' : 'group-hover/card:scale-105'
                    }`}
                    sizes="(max-width: 600px) 160px, 220px"
                  />
                  {secondImgUrl && (
                    <Image
                      src={secondImgUrl}
                      alt={`${product.title} alternate`}
                      fill
                      className="object-cover opacity-0 group-hover/card:opacity-100 group-hover/card:scale-105 transition-[transform,opacity] duration-500"
                      sizes="(max-width: 600px) 160px, 220px"
                    />
                  )}
                </Link>

                <div className="flex flex-col px-1 flex-grow">
                  <Link href={`/products/${product.handle}`}>
                    <h3 className="font-bold text-xs md:text-sm text-elegant-charcoal line-clamp-2 mb-1 group-hover/card:text-[#00A896] transition-colors">
                      {product.title}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-1.5 mt-auto pt-1">
                    <span className="text-[14px] md:text-lg font-bold text-elegant-charcoal leading-none">
                      {formatPrice(priceNum, product.price?.currencyCode)}
                    </span>
                    {hasCompareAt && (
                      <span className="text-[11px] md:text-xs text-gray-500 line-through">
                        {formatPrice(
                          cappedCompareAt,
                          product.compareAtPrice?.currencyCode || product.price?.currencyCode
                        )}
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
