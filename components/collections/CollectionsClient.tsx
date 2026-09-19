"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../CartContext';
import { useCurrency } from '../CurrencyContext';
import { truncateTitle } from '@/lib/truncateTitle';

interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: string;
  image: string;
  variantId?: string;
  productType?: string;
}

export default function CollectionsClient({ initialProducts, collectionTitle, collectionDescription, initialCategory = 'All', initialSearchQuery = '', initialSort = 'Featured' }: { initialProducts?: any[], collectionTitle?: string, collectionDescription?: string, initialCategory?: string, initialSearchQuery?: string, initialSort?: string }) {
  const { addItem } = useCart();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [addingId, setAddingId] = useState<string | null>(null);
  
  // Map URL sort params to internal state
  const mapInitialSort = (sort: string) => {
    if (sort === 'newest') return 'Newest';
    if (sort === 'best-selling') return 'Featured';
    return sort;
  };
  
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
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

  const mapShopifyProducts = (items: any[]) => {
    return items.map((p, index) => {
      const variantId = p.variants?.[0]?.id || "";
      const priceNum = parseFloat(p.price?.amount || '0');
      const rawCompareNum = parseFloat(p.compareAtPrice?.amount || '0');
      const hasDiscount = rawCompareNum > priceNum && priceNum > 0;

      // FIX 12: Cap discount at 60% max to avoid scammy appearance
      // If real discount > 60%, show compareAtPrice as 1.5x the sale price instead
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
        price: p.price?.amount ? formatPrice(priceNum) : "Price Unavailable",
        rawPrice: priceNum,
        compareAtPrice: hasDiscount ? formatPrice(cappedCompareNum) : null,
        image: p.image || p.featuredImage?.url || p.images?.[0]?.url || "",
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
  const dynamicCategories = Array.from(new Set(['All', 'Plushies', 'Accessories', activeCategory, ...products.map((p: any) => p.category)])).filter(Boolean);

  let filteredProducts = products.filter((p: any) => {
    const matchesCategory = activeCategory === 'All' || 
      activeCategory.toLowerCase() === 'new' ||
      activeCategory.toLowerCase() === 'new in' ||
      p.category.toLowerCase() === activeCategory.toLowerCase() || 
      p.productType.toLowerCase().includes(activeCategory.toLowerCase()) ||
      (p.tags && p.tags.some((t: string) => t.toLowerCase() === activeCategory.toLowerCase()));
    const matchesSearch = !initialSearchQuery || 
      p.title.toLowerCase().includes(initialSearchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(initialSearchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(initialSearchQuery.toLowerCase()) ||
      p.tags?.some((t: string) => t.toLowerCase().includes(initialSearchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });
  
  filteredProducts = filteredProducts.sort((a: any, b: any) => {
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
    <div className="min-h-screen bg-background font-body-md text-elegant-charcoal">
      {/* Hero Context */}
      <section className="relative pt-12 pb-4 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto text-center">
        <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg leading-tight mb-2 uppercase text-[#00A896]">
          {activeCategory === 'All' 
            ? (sortOption === 'best-selling' || sortOption === 'Featured' && typeof window !== 'undefined' && window.location.search.includes('sort=best-selling') ? 'TRENDING' 
                : sortOption === 'newest' ? 'NEW IN' 
                : (collectionTitle || 'ALL PRODUCTS')) 
            : activeCategory}
        </h1>
        <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">
          {collectionDescription || "Explore our selection of items curated just for you."}
        </p>
      </section>

      {/* Controls Row */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto mb-8">
        <div className="flex justify-between items-center py-4 border-b border-outline-variant/30">
          <div className="relative">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 font-headline-md text-elegant-charcoal hover:text-digital-lavender transition-colors"
            >
              <span className="material-symbols-outlined">tune</span>
              <span>Filter</span>
            </button>
            
            {isFilterOpen && (
              <>
                <div className="fixed inset-0 z-0" onClick={() => setIsFilterOpen(false)} />
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-outline-variant/30 rounded-xl shadow-lg z-10 py-2">
                  {dynamicCategories.map(cat => (
                    <button 
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setIsFilterOpen(false); }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-surface-container-lowest hover:text-digital-lavender ${activeCategory === cat ? 'text-digital-lavender font-bold' : 'text-elegant-charcoal'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          
          <div className="flex items-center gap-4">
              <div className="relative">
                <button 
                  onClick={() => setIsSortOpen(!isSortOpen)}
                  className="flex items-center gap-2 font-headline-md text-elegant-charcoal hover:text-digital-lavender transition-colors"
                >
                  <span>Sort by</span>
                  <span className="material-symbols-outlined">expand_more</span>
                </button>
                {isSortOpen && (
                  <>
                    <div className="fixed inset-0 z-0" onClick={() => setIsSortOpen(false)} />
                    <div className="absolute top-full right-0 mt-2 w-52 bg-white border border-outline-variant/30 rounded-xl shadow-lg z-10 py-2">
                      {['Featured', 'Price: Low to High', 'Price: High to Low', 'Alphabetical A-Z', 'Newest'].map(opt => (
                        <button
                          key={opt}
                          onClick={() => { setSortOption(opt); setIsSortOpen(false); }}
                          className={`block w-full text-left px-4 py-2 text-sm hover:bg-surface-container-lowest hover:text-digital-lavender ${sortOption === opt ? 'text-digital-lavender font-bold' : 'text-elegant-charcoal'}`}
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

      {/* Product Grid / List view */}
      <section className="py-4 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-3 md:gap-5">
            {filteredProducts.length === 0 ? (
              <div className="col-span-full pb-16">
                <div className="py-16 text-center">
                  <p className="font-body-lg text-on-surface-variant text-lg md:text-xl mb-4">
                    {initialSearchQuery 
                      ? `No products found for "${initialSearchQuery}".` 
                      : `No products found in this category.`}
                  </p>
                  <button 
                    onClick={() => setActiveCategory('All')} 
                    className="text-digital-lavender font-bold uppercase underline hover:opacity-80 transition-opacity mb-8"
                  >
                    View All Products
                  </button>
                </div>
                
                {/* Fallback Products */}
                <div className="mt-8">
                  <div className="text-left mb-6">
                    <h2 className="text-2xl md:text-3xl font-display-lg text-elegant-charcoal uppercase tracking-widest font-extrabold">YOU MAY ALSO LIKE</h2>
                    <p className="text-on-surface-variant mt-2">Explore our selection of items curated just for you.</p>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-3 md:gap-5">
                    {products.slice(0, 16).map((product) => (
                      <div key={product.id} className="group bg-white border border-transparent hover:border-gray-100 overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                        <Link href={`/products/${product.handle}`} className="flex flex-col h-full">
                          <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-low">
                            {product.image ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img 
                                alt={product.title} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                                src={product.image} 
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-outline-variant/20">
                                <span className="material-symbols-outlined text-4xl text-on-surface-variant">image</span>
                              </div>
                            )}
                            {(() => {
                              const isTrending = product.tags?.some((t: string) => t.toLowerCase() === 'trending');
                              const isNew = product.tags?.some((t: string) => t.toLowerCase() === 'new');
                              if (isTrending) return <span className="absolute top-2 left-2 bg-red-500 text-white text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-full shadow-xs z-10 tracking-wider">TRENDING</span>;
                              if (isNew) return <span className="absolute top-2 left-2 bg-blue-500 text-white text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded-full shadow-xs z-10 tracking-wider">NEW</span>;
                              return null;
                            })()}
                            <button 
                              onClick={(e) => handleAddToCart(e, product.id)}
                              className="absolute bottom-3 right-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-md text-elegant-charcoal hover:bg-digital-lavender hover:text-white transition-all transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 z-10"
                              aria-label="Add to cart"
                            >
                              <span className="material-symbols-outlined text-xl">shopping_bag</span>
                            </button>
                          </div>
                          <div className="p-3 md:p-4 flex flex-col flex-grow">
                            <h3 className="font-body-md font-semibold text-elegant-charcoal text-sm md:text-base line-clamp-2 mb-1 group-hover:text-digital-lavender transition-colors">
                              {product.title}
                            </h3>
                            <div className="flex flex-col mt-auto pt-1">
                              <div className="flex items-center gap-1.5">
                                {product.compareAtPrice && (
                                  <span className="text-[10px] md:text-xs font-black text-[#CC0C39] bg-[#CC0C39]/10 px-1 py-0.5 rounded">
                                    SALE
                                  </span>
                                )}
                                <span className="text-[13px] md:text-base text-elegant-charcoal font-extrabold leading-none">{product.price}</span>
                              </div>
                              {product.compareAtPrice && (
                                <span className="text-[10px] md:text-xs text-gray-500 line-through mt-0.5 font-medium">M.R.P: {product.compareAtPrice}</span>
                              )}
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white border border-transparent hover:border-gray-100 overflow-hidden rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                  <Link href={`/products/${product.handle}`} className="flex flex-col h-full">
                    <div className="relative aspect-[4/5] overflow-hidden bg-[#F8F7F9]">
                      {product.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img 
                          alt={product.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          src={product.image} 
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100">
                          <span className="material-symbols-outlined text-4xl text-gray-300">image</span>
                        </div>
                      )}
                      {(() => {
                        const isTrending = activeCategory.toLowerCase() === 'trending' || product.tags?.some((t: string) => t.toLowerCase() === 'trending');
                        const isNew = activeCategory.toLowerCase() === 'new' || product.tags?.some((t: string) => t.toLowerCase() === 'new');
                        if (isTrending) return <span className="absolute top-2 left-2 bg-red-500 text-white text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded shadow-xs z-10 tracking-wider">TRENDING</span>;
                        if (isNew) return <span className="absolute top-2 left-2 bg-blue-500 text-white text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded shadow-xs z-10 tracking-wider">NEW</span>;
                        return null;
                      })()}
                      <button 
                        onClick={(e) => handleAddToCart(e, product.id)}
                        className="absolute bottom-2 right-2 w-10 h-10 bg-white/95 backdrop-blur text-gray-900 rounded-full shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 hover:text-[#00A896]"
                      >
                        <span className="material-symbols-outlined text-lg">{addingId === product.id ? 'check' : 'shopping_bag'}</span>
                      </button>
                    </div>
                    <div className="p-2 md:p-3 flex flex-col flex-1">
                      <h4 className="font-bold text-[11px] md:text-sm text-elegant-charcoal mb-1 leading-tight line-clamp-2 hover:text-[#00A896] transition-colors" title={product.title}>{truncateTitle(product.title, 40)}</h4>
                      <div className="flex flex-col mt-auto pt-1">
                        <div className="flex items-center gap-1.5">
                          {product.compareAtPrice && (
                            <span className="text-[10px] md:text-xs font-black text-[#CC0C39] bg-[#CC0C39]/10 px-1 py-0.5 rounded">
                              SALE
                            </span>
                          )}
                          <span className="text-[13px] md:text-base text-elegant-charcoal font-extrabold leading-none">{product.price}</span>
                        </div>
                        {product.compareAtPrice && (
                          <span className="text-[10px] md:text-xs text-gray-500 line-through mt-0.5 font-medium">M.R.P: {product.compareAtPrice}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>
        ) : (
          /* List View */
          <div className="space-y-6">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-body-lg text-on-surface-variant text-xl mb-4">No products found for this category.</p>
                <button onClick={() => setActiveCategory('All')} className="text-digital-lavender font-bold uppercase underline">View All Products</button>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white border border-outline-variant/30 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <Link href={`/products/${product.handle}`} className="flex flex-col md:flex-row items-stretch">
                    <div className="w-full md:w-64 h-64 md:h-auto relative overflow-hidden bg-surface-container-low shrink-0">
                      {product.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img 
                          alt={product.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          src={product.image} 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-outline-variant/20">
                          <span className="material-symbols-outlined text-4xl text-on-surface-variant">image</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                      <div>
                        <h3 className="font-headline-md text-xl md:text-2xl text-elegant-charcoal mb-3">{product.title}</h3>
                        <p className="text-on-surface-variant font-body-md text-base line-clamp-3 mb-6">{product.description}</p>
                      </div>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-3">
                          <span className="font-headline-md text-2xl text-elegant-charcoal font-bold">{product.price}</span>
                          {product.compareAtPrice && (
                            <span className="text-lg text-on-surface-variant line-through">{product.compareAtPrice}</span>
                          )}
                        </div>
                        <button 
                          onClick={(e) => handleAddToCart(e, product.id)}
                          className="px-8 py-3 rounded-full bg-digital-lavender text-white font-headline-md text-sm tracking-wider hover:opacity-90 transition-all shadow-md flex items-center gap-2"
                        >
                          <span className="material-symbols-outlined text-sm">{addingId === product.id ? 'check' : 'shopping_bag'}</span>
                          {addingId === product.id ? 'Added' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>
        )}
      </section>


    </div>
  );
}
