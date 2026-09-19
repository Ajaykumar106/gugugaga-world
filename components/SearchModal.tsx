"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { fetchAllProducts, searchProducts } from '@/app/actions/products';
import { StarRating } from '@/components/home/ProductSlider';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<any[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch trending products on open
  useEffect(() => {
    if (isOpen && trendingProducts.length === 0) {
      setIsLoading(true);
      fetchAllProducts().then((res) => {
        if (res.success) {
          setTrendingProducts(res.products.slice(0, 12));
          setProducts(res.products.slice(0, 12));
        }
        setIsLoading(false);
      });
    }
    
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      setQuery('');
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, trendingProducts.length]);

  // Debounced real-time Shopify Search
  useEffect(() => {
    if (!isOpen) return;
    const trimmedQuery = query.trim();
    if (trimmedQuery === '') {
      setProducts(trendingProducts);
      return;
    }

    const timer = setTimeout(() => {
      setIsLoading(true);
      searchProducts(trimmedQuery).then((res) => {
        if (res.success) {
          setProducts(res.products);
        }
        setIsLoading(false);
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [query, isOpen, trendingProducts]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex flex-col animate-fade-in">
      <div className="absolute inset-0 bg-elegant-charcoal/80 backdrop-blur-md" onClick={onClose} />
      
      <div className="relative w-full max-w-4xl mx-auto mt-20 md:mt-32 p-4 flex flex-col z-10 h-full max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="relative bg-white rounded-2xl shadow-2xl flex items-center p-2 mb-6">
          <span className="material-symbols-outlined text-outline-variant ml-4 text-2xl">search</span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for cute plushies, pins, apparel..."
            className="flex-1 bg-transparent border-none outline-none px-4 py-4 text-xl font-bold text-elegant-charcoal placeholder:text-outline-variant/50 placeholder:font-medium"
          />
          <button 
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center bg-surface-container-low rounded-full hover:bg-outline-variant/20 mr-2 transition-colors"
          >
            <span className="material-symbols-outlined text-elegant-charcoal">close</span>
          </button>
        </div>

        {/* Search Results */}
        <div className={`bg-white rounded-3xl p-6 shadow-2xl overflow-y-auto custom-scrollbar flex-1 animate-fade-in-up transition-all duration-300 ${(query.trim() === '' && trendingProducts.length === 0 && isLoading) ? 'opacity-0' : 'opacity-100'}`}>
            {isLoading && products.length === 0 ? (
              <div className="flex justify-center py-12">
                <div className="w-8 h-8 border-4 border-digital-lavender border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : products.length > 0 ? (
              <>
                {query.trim() === '' && (
                  <h3 className="text-xl font-bold text-elegant-charcoal mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-digital-lavender">trending_up</span>
                    Trending Now
                  </h3>
                )}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 pb-12">
                  {products.map((product) => {
                    const imageSrc = product.featuredImage?.url || product.images?.[0]?.url || '/images/penguin_premium_plush_hero.png';
                    return (
                      <Link 
                        key={product.id} 
                        href={`/products/${product.handle}`}
                        onClick={onClose}
                        className="group flex flex-col snap-start bg-transparent transition-all duration-300"
                      >
                        <div className="block relative aspect-square bg-[#F8F7F9] rounded-2xl overflow-hidden mb-3 shadow-sm group-hover:shadow-md active:scale-95 transition-all duration-300">
                          {imageSrc ? (
                            <Image src={imageSrc} alt={product.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-gray-300">
                              <span className="material-symbols-outlined text-4xl">image</span>
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col gap-1 px-1 flex-grow">
                          <StarRating />
                          <p className="font-bold text-[12px] md:text-sm text-elegant-charcoal line-clamp-2 min-h-[34px] md:min-h-[40px] leading-tight">
                            {product.title}
                          </p>
                          <div className="flex items-center gap-1.5 mt-auto pt-1">
                            <span className="text-[14px] md:text-lg font-bold text-elegant-charcoal leading-none">
                              ${parseFloat(product.price?.amount || '0').toFixed(2)}
                            </span>
                            {product.compareAtPrice && parseFloat(product.compareAtPrice.amount) > parseFloat(product.price?.amount || '0') && (
                              <span className="text-[11px] md:text-xs text-gray-500 line-through">
                                ${parseFloat(product.compareAtPrice.amount).toFixed(2)}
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
                <span className="material-symbols-outlined text-4xl text-outline-variant/50 mb-2">search_off</span>
                <p className="font-bold text-lg text-elegant-charcoal mb-1">No cute finds for "{query}"</p>
                <p className="text-on-surface-variant font-medium text-sm mb-8">But here are some trending products you might like!</p>
                
                <div className="w-full text-left">
                  <h3 className="text-xl font-bold text-elegant-charcoal mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-digital-lavender">trending_up</span>
                    Trending Now
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4 pb-12">
                    {trendingProducts.map((product) => {
                      const imageSrc = product.featuredImage?.url || product.images?.[0]?.url || '/images/penguin_premium_plush_hero.png';
                      return (
                        <Link 
                          key={`trending-empty-${product.id}`} 
                          href={`/products/${product.handle}`}
                          onClick={onClose}
                          className="group flex flex-col snap-start bg-transparent transition-all duration-300"
                        >
                          <div className="block relative aspect-square bg-[#F8F7F9] rounded-2xl overflow-hidden mb-3 shadow-sm group-hover:shadow-md active:scale-95 transition-all duration-300">
                            {imageSrc ? (
                              <Image src={imageSrc} alt={product.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-gray-300">
                                <span className="material-symbols-outlined text-4xl">image</span>
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col gap-1 px-1 flex-grow">
                            <StarRating />
                            <p className="font-bold text-[12px] md:text-sm text-elegant-charcoal line-clamp-2 min-h-[34px] md:min-h-[40px] leading-tight">
                              {product.title}
                            </p>
                            <div className="flex items-center gap-1.5 mt-auto pt-1">
                              <span className="text-[14px] md:text-lg font-bold text-elegant-charcoal leading-none">
                                ${parseFloat(product.price?.amount || '0').toFixed(2)}
                              </span>
                              {product.compareAtPrice && parseFloat(product.compareAtPrice.amount) > parseFloat(product.price?.amount || '0') && (
                                <span className="text-[11px] md:text-xs text-gray-500 line-through">
                                  ${parseFloat(product.compareAtPrice.amount).toFixed(2)}
                                </span>
                              )}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
      </div>
    </div>
  );
}
