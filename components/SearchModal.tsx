"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchAllProducts, searchProducts } from '@/app/actions/products';
import { StarRating } from '@/components/home/ProductSlider';
import { useCurrency } from './CurrencyContext';
import type { ShopifyProduct } from '@/lib/shopify-types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { formatPrice } = useCurrency();
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<ShopifyProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch trending products on open
  useEffect(() => {
    let active = true;
    if (isOpen && trendingProducts.length === 0) {
      const load = async () => {
        setIsLoading(true);
        const res = await fetchAllProducts();
        if (active && res.success) {
          setTrendingProducts(res.products.slice(0, 12));
          setProducts(res.products.slice(0, 12));
        }
        if (active) setIsLoading(false);
      };
      load();
    }
    
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      active = false;
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, trendingProducts.length]);

  // Debounced real-time Shopify Search
  useEffect(() => {
    if (!isOpen) return;
    const trimmedQuery = query.trim();
    if (trimmedQuery === '') {
      const id = requestAnimationFrame(() => setProducts(trendingProducts));
      return () => cancelAnimationFrame(id);
    }

    const timer = setTimeout(() => {
      setIsLoading(true);
      searchProducts(trimmedQuery).then((res) => {
        if (res.success) {
          setProducts(res.products);
        }
        setIsLoading(false);
      });
    }, 350);

    return () => clearTimeout(timer);
  }, [query, isOpen, trendingProducts]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex flex-col md:p-8 animate-fade-in bg-white md:bg-elegant-charcoal/80 md:backdrop-blur-md">
      {/* Desktop Background Click handler */}
      <div className="hidden md:block absolute inset-0 cursor-pointer" onClick={onClose} />
      
      <div className="relative w-full h-full md:h-auto md:max-w-5xl mx-auto flex flex-col bg-white md:rounded-3xl md:shadow-2xl overflow-hidden flex-1 md:max-h-[85vh]">
        
        {/* Search Input Bar */}
        <div className="flex items-center p-3 md:p-6 border-b border-gray-100 shrink-0">
          <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-outline-variant ml-2 text-2xl hidden md:block">search</span>
          <button onClick={onClose} className="md:hidden p-2 mr-2">
             <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-elegant-charcoal">arrow_back</span>
          </button>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for cute plushies..."
            className="flex-1 bg-transparent border-none outline-none px-2 py-2 text-lg md:text-2xl font-bold text-elegant-charcoal placeholder:text-outline-variant/60"
          />
          <button 
            onClick={onClose}
            className="hidden md:flex w-10 h-10 items-center justify-center bg-gray-100 rounded-full hover:bg-gray-200 transition-colors ml-4"
          >
            <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-elegant-charcoal text-lg">close</span>
          </button>
        </div>

        {/* Search Results Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-6 bg-white">
          {isLoading && products.length === 0 ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-4 border-digital-lavender border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : products.length > 0 ? (
            <>
              {query.trim() === '' && (
                <h3 className="text-base md:text-xl font-bold text-elegant-charcoal mb-4 flex items-center gap-2">
                  <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-digital-lavender">trending_up</span>
                  Trending Now
                </h3>
              )}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5 pb-20">
                {products.map((product) => {
                  const imageSrc = product.featuredImage?.url || product.images?.[0]?.url || '/images/penguin_premium_plush_hero.png';
                  return (
                    <Link 
                      key={product.id} 
                      href={`/products/${product.handle}`}
                      onClick={onClose}
                      className="group flex flex-col bg-transparent transition-all duration-300"
                    >
                      <div className="block relative aspect-square bg-[#F8F7F9] rounded-2xl overflow-hidden mb-2 md:mb-3 shadow-sm group-hover:shadow-md active:scale-95 transition-all duration-300">
                        {imageSrc ? (
                          <Image src={imageSrc} alt={product.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-300">
                            <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-4xl">image</span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col gap-0.5 px-1 flex-grow">
                        <div className="hidden md:block"><StarRating /></div>
                        <p className="font-bold text-[12px] md:text-sm text-elegant-charcoal line-clamp-2 min-h-[34px] leading-tight">
                          {product.title}
                        </p>
                        <div className="flex items-center gap-1.5 mt-auto pt-1">
                          <span className="text-[13px] md:text-lg font-bold text-elegant-charcoal leading-none">
                            {formatPrice(parseFloat(product.price?.amount || '0'), product.price?.currencyCode)}
                          </span>
                          {product.compareAtPrice && parseFloat(product.compareAtPrice.amount) > parseFloat(product.price?.amount || '0') && (
                            <span className="text-[10px] md:text-xs text-gray-500 line-through">
                              {formatPrice(parseFloat(product.compareAtPrice.amount), product.compareAtPrice?.currencyCode || product.price?.currencyCode)}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
              </>
            ) : (
              <div className="flex flex-col items-center py-8">
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-4xl text-outline-variant/50 mb-2">search_off</span>
                <p className="font-bold text-lg text-elegant-charcoal mb-1">
                  {query.trim() ? `No cute finds for "${query}"` : 'Fresh products arriving soon!'}
                </p>
                {trendingProducts.length > 0 && (
                  <>
                    <p className="text-on-surface-variant font-medium text-sm mb-8">But here are some trending products you might like!</p>
                    
                    <div className="w-full text-left">
                      <h3 className="text-xl font-bold text-elegant-charcoal mb-4 flex items-center gap-2">
                        <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-digital-lavender">trending_up</span>
                        Trending Now
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-5 pb-20">
                        {trendingProducts.map((product) => {
                          const imageSrc = product.featuredImage?.url || product.images?.[0]?.url || '/images/gugugaga-logo.png';
                          return (
                            <Link 
                              key={product.id} 
                              href={`/products/${product.handle}`}
                              onClick={onClose}
                              className="group flex flex-col bg-transparent transition-all duration-300"
                            >
                              <div className="block relative aspect-square bg-[#F8F7F9] rounded-2xl overflow-hidden mb-2 md:mb-3 shadow-sm group-hover:shadow-md active:scale-95 transition-all duration-300">
                                {imageSrc ? (
                                  <Image src={imageSrc} alt={product.title} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                                    <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-4xl">image</span>
                                  </div>
                                )}
                              </div>
                              <div className="flex flex-col gap-0.5 px-1 flex-grow">
                                <div className="hidden md:block"><StarRating /></div>
                                <p className="font-bold text-[12px] md:text-sm text-elegant-charcoal line-clamp-2 min-h-[34px] leading-tight">
                                  {product.title}
                                </p>
                                <div className="flex items-center gap-1.5 mt-auto pt-1">
                                  <span className="text-[13px] md:text-lg font-bold text-elegant-charcoal leading-none">
                                    {formatPrice(parseFloat(product.price?.amount || '0'))}
                                  </span>
                                  {product.compareAtPrice && parseFloat(product.compareAtPrice.amount) > parseFloat(product.price?.amount || '0') && (
                                    <span className="text-[10px] md:text-xs text-gray-500 line-through">
                                      {formatPrice(parseFloat(product.compareAtPrice.amount))}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
      </div>
    </div>
  );
}
