"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '../CartContext';
import { useCurrency } from '../CurrencyContext';
import { truncateTitle } from '@/lib/truncateTitle';
import type { ShopifyProduct } from '@/lib/shopify-types';

export default function CollectionsClient({ initialProducts, initialCategory = 'All', initialSearchQuery = '', initialSort = 'Featured' }: { initialProducts?: ShopifyProduct[], collectionTitle?: string, collectionDescription?: string, initialCategory?: string, initialSearchQuery?: string, initialSort?: string }) {
  const { addItem } = useCart();
  const [addingId, setAddingId] = useState<string | null>(null);
  
  // Map URL sort params to internal state
  const mapInitialSort = (sort: string) => {
    if (sort === 'newest') return 'Newest';
    if (sort === 'best-selling') return 'Featured';
    return sort;
  };
  
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [sortOption, setSortOption] = useState(mapInitialSort(initialSort));
  const [isSortOpen, setIsSortOpen] = useState(false);

  const getProductCategory = (title: string, type: string, tags: string[] = []) => {
    const t = title.toLowerCase();
    const pType = type.toLowerCase();
    const tagStr = tags.join(' ').toLowerCase();
    
    if (tagStr.includes('stationery') || t.includes('pen ') || t.includes('notebook') || t.includes('pencil') || t.includes('sticker')) return 'Stationery';
    if (tagStr.includes('accessories') || t.includes('case') || t.includes('bag') || t.includes('phone') || t.includes('airpods')) return 'Accessories';
    if (t.includes('keychain') || pType.includes('keychain') || t.includes('ring')) return 'Keychains';
    if (t.includes('plush') || pType.includes('plush') || t.includes('toy') || t.includes('doll') || t.includes('bear')) return 'Plushies';
    if (t.includes('hoodie') || t.includes('shirt') || t.includes('scarf') || t.includes('apparel') || t.includes('cloth') || t.includes('wear')) return 'Apparel';
    if (t.includes('cute') || t.includes('kawaii') || t.includes('duck') || t.includes('bunny') || t.includes('panda') || t.includes('cat')) return 'Kawaii';
    
    return 'Lifestyle';
  };

  const { formatPrice } = useCurrency();

  const mapShopifyProducts = (items: ShopifyProduct[]) => {
    return items.map((p) => {
      const variantId = p.variants?.[0]?.id || "";
      const priceNum = parseFloat(p.price?.amount || '0');
      const rawCompareNum = parseFloat(p.compareAtPrice?.amount || '0');
      const hasDiscount = rawCompareNum > priceNum && priceNum > 0;

      // Cap discount at 60% max to avoid scammy appearance
      let cappedCompareNum = rawCompareNum;
      if (hasDiscount && priceNum > 0) {
        const discountPct = (rawCompareNum - priceNum) / rawCompareNum;
        if (discountPct > 0.60) {
          cappedCompareNum = Math.ceil(priceNum * 1.5 * 100) / 100;
        }
      }

      return {
        id: p.id,
        handle: p.handle,
        title: p.title,
        description: p.description || "",
        price: p.price?.amount ? formatPrice(priceNum, p.price?.currencyCode) : "Price Unavailable",
        rawPrice: priceNum,
        compareAtPrice: hasDiscount ? formatPrice(cappedCompareNum, p.compareAtPrice?.currencyCode || p.price?.currencyCode) : null,
        image: p.featuredImage?.url || p.images?.[0]?.url || "",
        variantId,
        productType: p.productType || "",
        category: getProductCategory(p.title, p.productType || "", p.tags || []),
        tags: p.tags || [],
        createdAt: p.createdAt || '',
      };
    });
  };

  const products = initialProducts && initialProducts.length > 0 ? mapShopifyProducts(initialProducts) : [];
  
  // Extract unique categories from products, plus the requested one
  const dynamicCategories = Array.from(new Set(['All', 'Plushies', 'Accessories', activeCategory, ...products.map((p) => p.category)])).filter(Boolean);

  let filteredProducts = products.filter((p) => {
    const catLower = activeCategory.toLowerCase();
    const matchesCategory = activeCategory === 'All' || 
      catLower === 'new' ||
      catLower === 'new in' ||
      (catLower === 'sale' && Boolean(p.compareAtPrice)) ||
      p.category.toLowerCase() === catLower || 
      p.productType.toLowerCase().includes(catLower) ||
      (p.tags && p.tags.some((t: string) => t.toLowerCase() === catLower));
    const matchesSearch = !initialSearchQuery || 
      p.title.toLowerCase().includes(initialSearchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(initialSearchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(initialSearchQuery.toLowerCase()) ||
      p.tags?.some((t: string) => t.toLowerCase().includes(initialSearchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });
  
  filteredProducts = filteredProducts.sort((a, b) => {
    switch (sortOption) {
      case 'Price: Low to High': return a.rawPrice - b.rawPrice;
      case 'Price: High to Low': return b.rawPrice - a.rawPrice;
      case 'Alphabetical A-Z': return a.title.localeCompare(b.title);
      case 'Newest': return (b.createdAt || '').localeCompare(a.createdAt || '');
      default: return 0;
    }
  });

  const handleAddToCart = async (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    const product = products.find(p => p.id === productId);
    const variantId = product?.variantId || "";
    
    if (!variantId) return;

    setAddingId(productId);
    try {
      await addItem(variantId, 1);
    } catch (err) {
      console.error(err);
    } finally {
      // Keep added state for 1 second
      setTimeout(() => {
        setAddingId(null);
      }, 1000);
    }
  };



  return (
    <div className="min-h-screen bg-white font-body-md text-elegant-charcoal">

      {/* ── Sticky Category Chips Bar ── */}
      <section className="sticky top-[72px] z-30 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex items-center gap-3 py-3">
            {/* Scrollable Category Chips */}
            <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar flex-1 min-w-0 pr-2">
              {dynamicCategories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    activeCategory === cat
                      ? 'bg-elegant-charcoal text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort — pinned outside scroll container so it is always visible and dropdown never clips */}
            <div className="shrink-0 relative pl-2 border-l border-gray-200">
              <button
                onClick={() => setIsSortOpen(!isSortOpen)}
                className="flex items-center gap-1 text-xs font-bold text-gray-700 hover:text-[#00A896] uppercase tracking-wider whitespace-nowrap py-1.5 px-2 rounded-lg hover:bg-gray-50 transition-colors"
                aria-label="Sort products"
                aria-expanded={isSortOpen}
              >
                <span className="material-symbols-outlined text-base">sort</span>
                <span className="hidden sm:inline">{sortOption}</span>
                <span className="material-symbols-outlined text-sm">expand_more</span>
              </button>
              {isSortOpen && (
                <>
                  <div className="fixed inset-0 z-20" onClick={() => setIsSortOpen(false)} />
                  <div className="absolute top-full right-0 mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-xl z-30 py-2">
                    {['Featured', 'Price: Low to High', 'Price: High to Low', 'Alphabetical A-Z', 'Newest'].map(opt => (
                      <button
                        key={opt}
                        onClick={() => { setSortOption(opt); setIsSortOpen(false); }}
                        className={`block w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${sortOption === opt ? 'text-[#00A896] font-bold' : 'text-elegant-charcoal'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Product Count Row ── */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto pt-4 pb-2">
        <p className="text-xs text-gray-400 font-medium">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}{activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
        </p>
      </section>

      {/* ── Product Grid ── */}
      <section className="py-4 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-5">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full pb-16">
              <div className="py-16 text-center">
                <span className="material-symbols-outlined text-5xl text-gray-300 mb-4 block">
                  {products.length === 0 ? 'inventory_2' : 'search_off'}
                </span>
                <p className="font-body-lg text-on-surface-variant text-lg md:text-xl mb-4">
                  {products.length === 0
                    ? 'Fresh kawaii products are dropping soon! Check back shortly.'
                    : initialSearchQuery
                    ? `No products found for "${initialSearchQuery}".`
                    : `No products in ${activeCategory} yet.`}
                </p>
                {products.length > 0 && activeCategory !== 'All' && (
                  <button
                    onClick={() => setActiveCategory('All')}
                    className="text-[#00A896] font-bold uppercase underline hover:opacity-80 transition-opacity"
                  >
                    View All Products
                  </button>
                )}
              </div>

              {/* Fallback Products — only show when store actually has products */}
              {products.length > 0 && (
                <div className="mt-4">
                  <h2 className="text-xl md:text-2xl font-extrabold text-elegant-charcoal uppercase tracking-widest mb-4">YOU MAY ALSO LIKE</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5">
                    {products.slice(0, 12).map((product) => (
                      <div key={product.id} className="group bg-white border border-gray-100 overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-[transform,box-shadow] duration-300 hover:-translate-y-1 flex flex-col">
                        <Link href={`/products/${product.handle}`} className="flex flex-col h-full">
                          <div className="relative aspect-square overflow-hidden bg-[#F8F7F9]">
                            {product.image ? (
                              <Image alt={product.title} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover transition-transform duration-500 group-hover:scale-105" src={product.image} />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-gray-100">
                                <span className="material-symbols-outlined text-4xl text-gray-300">image</span>
                              </div>
                            )}
                          </div>
                          <div className="p-2.5 md:p-3 flex flex-col flex-grow">
                            <h3 className="font-bold text-[11px] md:text-xs text-elegant-charcoal mb-1.5 leading-tight line-clamp-2">{truncateTitle(product.title, 40)}</h3>
                            <div className="flex items-center gap-1.5 mt-auto">
                              <span className="text-sm md:text-base font-bold text-elegant-charcoal">{product.price}</span>
                              {product.compareAtPrice && <span className="text-[10px] text-gray-400 line-through">{product.compareAtPrice}</span>}
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            filteredProducts.map((product) => (
              <div key={product.id} className="group bg-white border border-transparent hover:border-gray-100 overflow-hidden rounded-2xl shadow-sm hover:shadow-lg transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 flex flex-col">
                <Link href={`/products/${product.handle}`} className="flex flex-col h-full">
                  <div className="relative aspect-square overflow-hidden bg-[#F8F7F9]">
                    {product.image ? (
                      <Image
                        alt={product.title}
                        fill
                        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 17vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        src={product.image}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <span className="material-symbols-outlined text-4xl text-gray-300">image</span>
                      </div>
                    )}
                    {(() => {
                      let displayBadge = '';
                      if (activeCategory.toLowerCase() === 'trending' || product.tags?.some((t: string) => t.toLowerCase() === 'trending')) displayBadge = 'TRENDING';
                      else if (activeCategory.toLowerCase() === 'new' || product.tags?.some((t: string) => t.toLowerCase() === 'new')) displayBadge = 'NEW';
                      if (!displayBadge) return null;
                      return (
                        <span className="absolute top-2 left-2 bg-elegant-charcoal text-white text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded shadow-sm z-10 tracking-wider">
                          {displayBadge}
                        </span>
                      );
                    })()}
                    <button
                      onClick={(e) => handleAddToCart(e, product.id)}
                      className="absolute bottom-2 right-2 w-9 h-9 bg-white/95 backdrop-blur text-gray-900 rounded-full shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 hover:text-[#00A896]"
                    >
                      <span className="material-symbols-outlined text-base">{addingId === product.id ? 'check' : 'shopping_bag'}</span>
                    </button>
                  </div>
                  <div className="p-2.5 md:p-3 flex flex-col flex-1">
                    <h4 className="font-bold text-[11px] md:text-xs text-elegant-charcoal mb-1.5 leading-tight line-clamp-2" title={product.title}>
                      {truncateTitle(product.title, 40)}
                    </h4>
                    <div className="flex items-center gap-1.5 mt-auto">
                      <span className="text-sm md:text-base font-bold text-elegant-charcoal">{product.price}</span>
                      {product.compareAtPrice && (
                        <span className="text-[10px] text-gray-400 line-through">{product.compareAtPrice}</span>
                      )}
                    </div>
                  </div>
                </Link>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
