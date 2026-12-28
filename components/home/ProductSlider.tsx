"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../CartContext';
import { useCurrency } from '../CurrencyContext';
import WishlistButton from '../wishlist/WishlistButton';
import type { ShopifyProduct } from '@/lib/shopify-types';

interface ProductSliderProps {
  title: string;
  products: ShopifyProduct[];
  linkUrl?: string;
}

export function StarRating() {
  return null;
}

export default function ProductSlider({ title, products, linkUrl }: ProductSliderProps) {
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const [addingId, setAddingId] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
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
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop mb-8">
        <div className="flex justify-between items-end border-b border-gray-100 pb-4">
          <h2 className="font-bubble text-2xl md:text-4xl text-elegant-charcoal font-bold tracking-wide uppercase text-left">
            {title}
          </h2>
          <Link
            href={linkUrl || '/collections'}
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
          {products.map((product) => {
            const firstImage = product.images?.[0]?.url || product.featuredImage?.url;
            const secondImage = product.images?.[1]?.url;
            const priceNum = parseFloat(product.price?.amount || '0');
            const rawCompareAt = parseFloat(product.compareAtPrice?.amount || '0');
            const hasCompareAt = rawCompareAt > 0 && rawCompareAt > priceNum;

            let cappedCompareAt = rawCompareAt;
            if (hasCompareAt && priceNum > 0) {
              const disc = (rawCompareAt - priceNum) / rawCompareAt;
              if (disc > 0.6) cappedCompareAt = Math.ceil(priceNum * 1.5 * 100) / 100;
            }

            const variantId = product.variants?.[0]?.id || '';

            const handleQuickAdd = async (e: React.MouseEvent) => {
              e.preventDefault();
              e.stopPropagation();
              if (!variantId || addingId === product.id) return;
              setAddingId(product.id);
              try {
                await addItem(variantId, 1);
                setAddedId(product.id);
                setTimeout(() => setAddedId(null), 1400);
              } finally {
                setAddingId(null);
              }
            };

            return (
              <div
                key={product.id}
                className="flex flex-col min-w-[148px] md:min-w-[190px] lg:min-w-[210px] w-[148px] md:w-[190px] lg:w-[210px] snap-start group/card bg-transparent transition-transform duration-300 hover:-translate-y-1"
              >
                <Link
                  href={`/products/${product.handle}`}
                  className="block relative aspect-square bg-[#F8F7F9] rounded-2xl overflow-hidden mb-3 shadow-sm group-hover/card:shadow-md active:scale-95 transition-[transform,box-shadow] duration-300"
                >
                  {firstImage ? (
                    <>
                      <Image
                        src={firstImage}
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 160px, 220px"
                        className={`object-cover transition-[transform,opacity] duration-500 ${
                          secondImage ? 'group-hover/card:opacity-0' : 'group-hover/card:scale-105'
                        }`}
                      />
                      {secondImage && (
                        <Image
                          src={secondImage}
                          alt={`${product.title} alternate view`}
                          fill
                          sizes="(max-width: 768px) 160px, 220px"
                          className="object-cover opacity-0 group-hover/card:opacity-100 group-hover/card:scale-105 transition-[transform,opacity] duration-500"
                        />
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <span className="material-symbols-outlined text-4xl">image</span>
                    </div>
                  )}

                  {/* Wishlist Button */}
                  <div
                    className="absolute top-2 right-2 md:top-3 md:right-3 z-20"
                    onClick={(e) => e.preventDefault()}
                  >
                    <WishlistButton
                      productId={product.id}
                      className="w-8 h-8 md:w-9 md:h-9 bg-white/95 backdrop-blur text-gray-300 hover:text-red-500 rounded-full shadow-sm flex items-center justify-center transition-colors"
                      iconClassName="text-[16px] md:text-[18px]"
                    />
                  </div>
                </Link>

                <div className="flex flex-col gap-1 px-1 mb-2 flex-grow">
                  <Link
                    href={`/products/${product.handle}`}
                    className="font-bold text-[11px] md:text-sm text-elegant-charcoal line-clamp-2 hover:text-[#00A896] transition-colors leading-tight mt-0.5"
                    title={product.title}
                  >
                    {product.title.length > 44 ? product.title.substring(0, 44) + '...' : product.title}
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

                <button
                  type="button"
                  onClick={handleQuickAdd}
                  disabled={addingId === product.id || !variantId}
                  className={`font-bubble mt-2 md:mt-3 w-full py-2.5 md:py-3 rounded-xl md:rounded-2xl font-semibold text-[11px] md:text-xs uppercase tracking-wider text-center transition-[background-color,transform,box-shadow] active:scale-95 shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 md:gap-2 ${
                    addedId === product.id
                      ? 'bg-[#22c55e] text-white'
                      : 'bg-elegant-charcoal text-white hover:bg-[#00A896]'
                  }`}
                >
                  {addingId === product.id ? (
                    <span className="material-symbols-outlined animate-spin text-sm md:text-lg">
                      progress_activity
                    </span>
                  ) : addedId === product.id ? (
                    <>
                      <span className="material-symbols-outlined text-sm md:text-lg">check</span>
                      Added
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm md:text-lg">
                        shopping_bag
                      </span>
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
