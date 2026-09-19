"use client";

import React, { useRef, useState } from 'react';

import { useCart } from '../CartContext';
import WishlistButton from '../wishlist/WishlistButton';
import Link from 'next/link';

import { formatPrice } from '@/lib/shopify';

interface ProductSliderProps {
  title: string;
  products: any[];
  badgeText?: string;
  linkUrl?: string;
}

export function StarRating() {
  return (
    <div className="flex items-center gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-[10px] text-gray-500 font-bold ml-1">5.0</span>
    </div>
  );
}

export default function ProductSlider({ title, products, badgeText, linkUrl }: ProductSliderProps) {
  const { addItem } = useCart();
  const [addingId, setAddingId] = useState<string | null>(null);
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
            const rawCompareAt = parseFloat(product.compareAtPrice?.amount || '0');
            const priceNum = parseFloat(priceAmount || '0');
            const hasCompareAt = rawCompareAt > 0 && rawCompareAt > priceNum;

            // Cap discount at 60% max — avoids "82% off" scammy look
            let cappedCompareAt = rawCompareAt;
            if (hasCompareAt && priceNum > 0) {
              const disc = (rawCompareAt - priceNum) / rawCompareAt;
              if (disc > 0.60) cappedCompareAt = Math.ceil(priceNum * 1.5 * 100) / 100;
            }

            const variantId = product.variants?.[0]?.id || product.variantId || "";

            const handleQuickAdd = async (e: React.MouseEvent) => {
              e.preventDefault();
              e.stopPropagation();
              if (!variantId) return;
              setAddingId(product.id);
              try {
                await addItem(variantId, 1);
              } finally {
                setTimeout(() => setAddingId(null), 1000);
              }
            };

            return (
              <div 
                key={product.id}
                className="flex flex-col min-w-[130px] md:min-w-[180px] lg:min-w-[200px] w-[130px] md:w-[180px] lg:w-[200px] snap-start group bg-transparent transition-all duration-500"
              >
                <Link href={`/products/${product.handle}`} className="block relative aspect-square bg-[#F8F7F9] rounded-2xl overflow-hidden mb-3 shadow-sm group-hover:shadow-md active:scale-95 transition-all duration-300">
                  {firstImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={firstImage}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <span className="material-symbols-outlined text-4xl">image</span>
                    </div>
                  )}
                  
                  
                  {(() => {
                    let displayBadge = badgeText;
                    if (!displayBadge && product.tags) {
                      if (product.tags.some((t: string) => t.toLowerCase() === 'trending')) displayBadge = 'TRENDING';
                      else if (product.tags.some((t: string) => t.toLowerCase() === 'new')) displayBadge = 'NEW';
                    }
                    if (!displayBadge) return null;
                    return (
                      <div className="absolute top-2 left-2 md:top-3 md:left-3 z-10 flex flex-col gap-1">
                        <span className="bg-elegant-charcoal text-white text-[8px] md:text-[9px] font-extrabold px-1.5 py-0.5 rounded shadow-sm uppercase tracking-wider leading-none">
                          {displayBadge}
                        </span>
                      </div>
                    );
                  })()}

                  {/* Wishlist Button */}
                  <div className="absolute top-2 right-2 md:top-3 md:right-3 z-20" onClick={(e) => e.preventDefault()}>
                    <WishlistButton productId={product.id} className="w-8 h-8 md:w-9 md:h-9 bg-white/95 backdrop-blur text-gray-300 hover:text-red-500 rounded-full shadow-sm flex items-center justify-center transition-colors" iconClassName="text-[16px] md:text-[18px]" />
                  </div>
                </Link>

                <div className="flex flex-col gap-1 px-1 mb-2 flex-grow">
                  <StarRating />
                  <Link href={`/products/${product.handle}`} className="font-bold text-[11px] md:text-sm text-elegant-charcoal line-clamp-2 hover:text-[#00A896] transition-colors leading-tight mt-1" title={product.title}>
                    {product.title.length > 40 ? product.title.substring(0, 40) + '...' : product.title}
                  </Link>
                  
                  <div className="flex items-center gap-1.5 mt-auto pt-1">
                    <span className="text-[14px] md:text-lg font-bold text-elegant-charcoal leading-none">
                      {product.price ? formatPrice(product.price.amount, product.price.currencyCode) : '$0.00'}
                    </span>
                    {hasCompareAt && (
                      <span className="text-[11px] md:text-xs text-gray-500 line-through">
                        {formatPrice(cappedCompareAt.toString(), product.price?.currencyCode || 'USD')}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  onClick={handleQuickAdd}
                  disabled={addingId === product.id}
                  className="mt-2 md:mt-3 w-full bg-elegant-charcoal text-white hover:bg-[#00A896] py-2.5 md:py-3.5 rounded-xl md:rounded-2xl font-bold text-[10px] md:text-sm uppercase tracking-widest text-center transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 md:gap-2"
                >
                  {addingId === product.id ? (
                    <span className="material-symbols-outlined animate-spin text-sm md:text-lg">progress_activity</span>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm md:text-lg">shopping_bag</span>
                      Quick Add
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
