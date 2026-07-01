"use client";

import React, { useRef, useState, useEffect } from 'react';

interface ProductSliderProps {
  title: string;
  products: any[];
  badgeText?: string;
  linkUrl?: string;
}

function formatPrice(amount: string | number): string {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '$0.00';
  return `$${num.toFixed(2)}`;
}

function StarRating() {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function ProductSlider({ title, products, badgeText, linkUrl }: ProductSliderProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  if (!products || products.length === 0) return null;

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = 320;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8">
        <div className="flex justify-between items-end border-b border-gray-100 pb-4">
          <h2 className="font-headline-md text-2xl md:text-4xl text-elegant-charcoal font-bold tracking-tight uppercase text-left">
            {title}
          </h2>
          <a href={linkUrl || "/collections"} className="text-sm font-bold text-digital-lavender hover:text-elegant-charcoal uppercase tracking-widest transition-colors flex items-center gap-1">
            VIEW ALL <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
          </a>
        </div>
      </div>

      <div className="relative w-full group">
        {/* Left Arrow - desktop only */}
        <button
          onClick={() => scrollBy('left')}
          className={`hidden md:flex absolute left-4 md:left-8 top-1/3 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-all ${
            !canScrollLeft ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-label="Scroll left"
        >
          <span className="material-symbols-outlined text-2xl">chevron_left</span>
        </button>

        {/* Right Arrow - desktop only */}
        <button
          onClick={() => scrollBy('right')}
          className={`hidden md:flex absolute right-4 md:right-8 top-1/3 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white border border-gray-200 shadow-sm items-center justify-center text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white transition-all ${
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
          {products.map((product) => {
            const firstImage = product.images?.[0]?.url;
            const priceAmount = product.price?.amount;
            const compareAtAmount = product.compareAtPrice?.amount;
            const compareAtNum = parseFloat(compareAtAmount || '0');
            const hasCompareAt = compareAtAmount && compareAtNum > 0 && compareAtNum > parseFloat(priceAmount || '0');

            return (
              <a
                key={product.id}
                href={`/products/${product.handle}`}
                className="flex flex-col min-w-[160px] md:min-w-[260px] w-[160px] md:w-[260px] snap-start group"
              >
                <div className="aspect-[4/5] bg-gray-50 border border-gray-100 rounded-t-[2.5rem] rounded-b-xl overflow-hidden mb-4 relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:shadow-md">
                  {firstImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={firstImage}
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
                      {badgeText ? badgeText.split(' ').map((word, i) => <React.Fragment key={i}>{word}<br/></React.Fragment>) : <>NEW<br/>TRENDING</>}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 px-1 mb-4 flex-grow">
                  <h3 className="font-medium text-[11px] md:text-[13px] text-elegant-charcoal uppercase tracking-widest line-clamp-2 min-h-[32px]">
                    {product.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-[13px] md:text-[15px] text-elegant-charcoal">
                      {priceAmount ? formatPrice(priceAmount) : 'Price Unavailable'}
                    </span>
                    {hasCompareAt && (
                      <span className="text-[11px] md:text-[13px] text-gray-400 line-through">
                        {formatPrice(compareAtAmount)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Full Width Teal View Product Button */}
                <span className="block w-full bg-[#00A896] text-white py-2.5 md:py-3 rounded-full font-bold text-[11px] md:text-[13px] uppercase tracking-widest text-center group-hover:bg-[#008f80] transition-colors mt-auto">
                  VIEW PRODUCT
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
