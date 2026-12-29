'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from './CartContext';
import { useCurrency } from './CurrencyContext';
import WishlistButton from './wishlist/WishlistButton';
import type { ShopifyProduct } from '@/lib/shopify-types';

const QUICK_KEYWORDS = [
  'Plushie',
  'Keychain',
  'Desk Mat',
  'Blanket',
  'Towel',
  'Sticker',
  'Figure',
];

export default function SearchPageClient({
  initialProducts,
  initialQuery = '',
}: {
  initialProducts: ShopifyProduct[];
  initialQuery?: string;
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const [query, setQuery] = useState(initialQuery);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const trimmed = query.trim();

  const filteredProducts = useMemo(() => {
    if (!trimmed) return initialProducts;
    const terms = trimmed
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    return initialProducts.filter((p) => {
      const haystack = [
        p.title,
        p.description,
        p.productType,
        ...(p.tags || []),
      ]
        .join(' ')
        .toLowerCase();

      return terms.every((term) => haystack.includes(term));
    });
  }, [initialProducts, trimmed]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextUrl = trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search';
    router.replace(nextUrl, { scroll: false });
  };

  const applyQuickKeyword = (kw: string) => {
    const next = query.toLowerCase() === kw.toLowerCase() ? '' : kw;
    setQuery(next);
    router.replace(next ? `/search?q=${encodeURIComponent(next)}` : '/search', {
      scroll: false,
    });
  };

  const handleQuickAdd = async (
    e: React.MouseEvent,
    product: ShopifyProduct
  ) => {
    e.preventDefault();
    e.stopPropagation();
    const variantId = product.variants?.[0]?.id || '';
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
    <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-10 md:py-14">
      {/* Search Hero Box */}
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="font-chibi text-3xl md:text-5xl text-elegant-charcoal mb-3">
          Search Gugu Gaga World
        </h1>
        <p className="text-sm md:text-base text-elegant-charcoal/70 mb-6">
          Find your favorite kawaii plushies, keychains, desk mats, blankets &amp; collectibles.
        </p>

        <form onSubmit={handleFormSubmit} className="relative flex items-center">
          <span className="material-symbols-outlined absolute left-5 text-gray-400 text-2xl pointer-events-none">
            search
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plushies, keychains, desk mats, stickers..."
            autoFocus
            className="w-full pl-14 pr-32 py-4 md:py-4.5 rounded-full border-2 border-gray-200 focus:border-[#00A896] bg-white shadow-sm outline-none text-sm md:text-lg font-medium text-elegant-charcoal transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                router.replace('/search', { scroll: false });
              }}
              aria-label="Clear search"
              className="absolute right-28 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          )}
          <button
            type="submit"
            className="absolute right-2 top-2 bottom-2 px-5 md:px-6 rounded-full bg-[#00A896] hover:bg-[#008f80] text-white font-bubble text-xs md:text-sm uppercase tracking-wider shadow-sm transition-colors"
          >
            Search
          </button>
        </form>

        {/* Quick Filter Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-400 mr-1">
            Popular:
          </span>
          {QUICK_KEYWORDS.map((kw) => {
            const active = trimmed.toLowerCase() === kw.toLowerCase();
            return (
              <button
                key={kw}
                type="button"
                onClick={() => applyQuickKeyword(kw)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bubble uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-[#00A896] text-white shadow-sm'
                    : 'bg-gray-100 hover:bg-[#00A896]/10 text-gray-700 hover:text-[#00A896]'
                }`}
              >
                {kw}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-6">
        <h2 className="font-bubble text-base md:text-xl text-elegant-charcoal uppercase tracking-wide">
          {trimmed
            ? `Results for "${trimmed}" (${filteredProducts.length})`
            : `All Gugu Gaga Favorites (${filteredProducts.length})`}
        </h2>
        <Link
          href="/collections"
          className="font-bubble text-xs md:text-sm text-[#00A896] hover:text-elegant-charcoal uppercase tracking-wider flex items-center gap-1"
        >
          Browse Collections
          <span className="material-symbols-outlined text-sm">arrow_forward_ios</span>
        </Link>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-[#FAFDFC] rounded-3xl border border-gray-100 px-4">
          <span className="material-symbols-outlined text-5xl text-gray-300 mb-3 block">
            search_off
          </span>
          <h3 className="font-bubble text-xl text-elegant-charcoal mb-2">
            No matches for &ldquo;{trimmed}&rdquo;
          </h3>
          <p className="text-sm text-gray-500 mb-6 max-w-md mx-auto">
            Try searching for plushies, keychains, blankets, desk mats, towels, or stickers — or explore all products below.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              router.replace('/search', { scroll: false });
            }}
            className="font-bubble px-6 py-3 rounded-full bg-elegant-charcoal hover:bg-[#00A896] text-white text-xs uppercase tracking-wider transition-colors"
          >
            Show All Products
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {filteredProducts.map((product) => {
            const firstImage =
              product.images?.[0]?.url ||
              product.featuredImage?.url ||
              '/images/gugugaga-butterfly-logo.png';
            const secondImage = product.images?.[1]?.url;
            const priceNum = parseFloat(product.price?.amount || '0');
            const rawCompareAt = parseFloat(product.compareAtPrice?.amount || '0');
            const hasCompareAt = rawCompareAt > priceNum && priceNum > 0;
            let cappedCompareAt = rawCompareAt;
            if (hasCompareAt && (rawCompareAt - priceNum) / rawCompareAt > 0.6) {
              cappedCompareAt = Math.ceil(priceNum * 1.5 * 100) / 100;
            }
            const variantId = product.variants?.[0]?.id || '';

            return (
              <div
                key={product.id}
                className="flex flex-col group/card bg-white rounded-2xl border border-gray-100 hover:shadow-lg transition-[transform,box-shadow] duration-300 hover:-translate-y-1 p-2.5"
              >
                <Link
                  href={`/products/${product.handle}`}
                  className="block relative aspect-square bg-[#F8F7F9] rounded-xl overflow-hidden mb-3"
                >
                  <Image
                    src={firstImage}
                    alt={product.title}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className={`object-cover transition-[transform,opacity] duration-500 ${
                      secondImage ? 'group-hover/card:opacity-0' : 'group-hover/card:scale-105'
                    }`}
                  />
                  {secondImage && (
                    <Image
                      src={secondImage}
                      alt={`${product.title} alternate view`}
                      fill
                      sizes="(max-width: 768px) 50vw, 20vw"
                      className="object-cover opacity-0 group-hover/card:opacity-100 group-hover/card:scale-105 transition-[transform,opacity] duration-500"
                    />
                  )}
                  <div
                    className="absolute top-2 right-2 z-20"
                    onClick={(e) => e.preventDefault()}
                  >
                    <WishlistButton
                      productId={product.id}
                      className="w-8 h-8 bg-white/95 backdrop-blur text-gray-300 hover:text-red-500 rounded-full shadow-sm flex items-center justify-center"
                      iconClassName="text-[16px] leading-none"
                    />
                  </div>
                </Link>

                <div className="flex flex-col flex-grow px-0.5">
                  <Link
                    href={`/products/${product.handle}`}
                    className="font-bold text-xs md:text-sm text-elegant-charcoal line-clamp-2 hover:text-[#00A896] transition-colors leading-snug mb-2"
                    title={product.title}
                  >
                    {product.title}
                  </Link>

                  <div className="flex items-center gap-1.5 mt-auto">
                    <span className="text-sm md:text-base font-extrabold text-elegant-charcoal">
                      {formatPrice(priceNum, product.price?.currencyCode)}
                    </span>
                    {hasCompareAt && (
                      <span className="text-[11px] text-gray-400 line-through">
                        {formatPrice(
                          cappedCompareAt,
                          product.compareAtPrice?.currencyCode || product.price?.currencyCode
                        )}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleQuickAdd(e, product)}
                    disabled={addingId === product.id || !variantId}
                    className={`font-bubble mt-3 w-full py-2.5 rounded-xl text-[11px] md:text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-1.5 ${
                      addedId === product.id
                        ? 'bg-[#22c55e] text-white'
                        : 'bg-elegant-charcoal text-white hover:bg-[#00A896]'
                    }`}
                  >
                    {addingId === product.id ? (
                      <span className="material-symbols-outlined animate-spin text-sm">
                        progress_activity
                      </span>
                    ) : addedId === product.id ? (
                      <>
                        <span className="material-symbols-outlined text-sm">check</span>
                        Added
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-sm">shopping_bag</span>
                        Quick Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
