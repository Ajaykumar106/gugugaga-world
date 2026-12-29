"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCurrency } from '../CurrencyContext';
import { ArrowForwardIcon, ChevronLeftIcon, ChevronRightIcon } from '../Icons';

interface MiniHeroBannerProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  products?: any[]; // Accept real Shopify products
  bgColor?: string;
}

export default function MiniHeroBanner({
  title = "PLUSHIES THAT SPARK JOY, OH-SO-PERFECT!",
  subtitle = "FIND YOUR ULTIMATE COZY COMPANION TODAY",
  ctaText = "EXPLORE COLLECTION",
  ctaLink = "/collections/all",
  products = [],
  bgColor = "#F3EFFB"
}: MiniHeroBannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { formatPrice } = useCurrency();

  // Auto-slide logic
  useEffect(() => {
    if (!products || products.length <= 1) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % products.length);
    }, 4000); // Change product every 4 seconds
    
    return () => clearInterval(interval);
  }, [products]);

  if (!products || products.length === 0) return null;

  const currentProduct = products[currentIndex];
  // Fallback to title from props if product has no title
  const displayTitle = currentProduct?.title || title;
  const productLink = currentProduct?.handle ? `/products/${currentProduct.handle}` : ctaLink;
  const productImage = currentProduct?.featuredImage?.url || currentProduct?.images?.[0]?.url || "/images/penguin_premium_plush_hero.png";
  const displayPrice = currentProduct?.price?.amount ? formatPrice(parseFloat(currentProduct.price.amount), currentProduct.price?.currencyCode) : '';
  const displayCtaText = currentProduct ? `BUY NOW ${displayPrice ? `- ${displayPrice}` : ''}` : ctaText;

  const goNext = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const goPrev = (e: React.MouseEvent) => {
    e.preventDefault();
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  return (
    <section className="py-8 md:py-16">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div 
          className="relative w-full rounded-[2.5rem] overflow-hidden flex flex-col md:flex-row items-center p-8 md:p-14 border border-outline-variant/40 shadow-xl transition-all duration-500 hover:shadow-2xl"
          style={{ 
            background: bgColor.startsWith('#') 
              ? `linear-gradient(135deg, ${bgColor} 0%, #FAF8F5 100%)` 
              : bgColor 
          }}
        >
          {/* Subtle Ambient Decorative Circles */}
          <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-white/40 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-digital-lavender/10 blur-3xl pointer-events-none" />

          {/* Left Text Content */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left z-10 mb-10 md:mb-0">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-outline-variant/50 shadow-sm backdrop-blur-md mb-5">
              <span className="w-2 h-2 rounded-full bg-digital-lavender animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-elegant-charcoal/80">
                {subtitle}
              </span>
            </div>

            {/* Title with animation key to re-trigger animation when product changes */}
            <h2 
              key={displayTitle}
              className="font-display-lg text-3xl md:text-4xl lg:text-5xl text-elegant-charcoal font-black uppercase tracking-tight leading-[1.1] mb-6 animate-fade-in-up"
            >
              {displayTitle}
            </h2>

            <Link 
              href={productLink}
              className="group relative inline-flex items-center gap-3 bg-elegant-charcoal text-white hover:bg-digital-lavender transition-all duration-300 px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs md:text-sm shadow-md hover:shadow-lg hover:scale-[1.02]"
            >
              <span key={displayCtaText} className="animate-fade-in-up">{displayCtaText}</span>
              <ArrowForwardIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          
          {/* Right Hero Image Container (Animated Product Carousel) */}
          <div className="w-full md:w-1/2 relative h-[300px] md:h-[400px] z-10 flex items-center justify-center group">
            <div className="absolute inset-0 bg-white/30 rounded-full blur-2xl transform scale-75" />
            
            {products.map((product, idx) => {
              const imgSrc = product.featuredImage?.url || product.images?.[0]?.url || "/images/penguin_premium_plush_hero.png";
              return (
                <Link
                  key={product.id || idx}
                  href={`/products/${product.handle || ''}`}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out transform ${
                    idx === currentIndex 
                      ? 'opacity-100 translate-y-0 scale-100 z-10' 
                      : 'opacity-0 translate-y-8 scale-95 pointer-events-none z-0'
                  }`}
                >
                  <div className="relative w-[90%] h-[90%] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-lg border border-white/40 transform transition-transform duration-700 hover:scale-105 hover:shadow-2xl bg-white/50 backdrop-blur-sm">
                    <Image 
                      src={imgSrc} 
                      alt={product.title || title} 
                      fill 
                      sizes="(max-width: 768px) 90vw, 50vw"
                      priority={idx === 0}
                      className="object-cover object-center" 
                    />
                  </div>
                </Link>
              );
            })}

            {/* Navigation Arrows */}
            {products.length > 1 && (
              <>
                <button 
                  onClick={goPrev}
                  aria-label="Previous featured product"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg flex items-center justify-center text-elegant-charcoal hover:bg-digital-lavender hover:text-white transition-all z-20 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-2"
                >
                  <ChevronLeftIcon className="w-5 h-5" />
                </button>
                <button 
                  onClick={goNext}
                  aria-label="Next featured product"
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/90 rounded-full shadow-lg flex items-center justify-center text-elegant-charcoal hover:bg-digital-lavender hover:text-white transition-all z-20 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:-translate-x-2"
                >
                  <ChevronRightIcon className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Dot Indicators */}
            {products.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 bg-white/80 px-3 py-1.5 rounded-full backdrop-blur-md shadow-sm border border-white/80">
                {products.slice(0, 6).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to product ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === (currentIndex % Math.min(products.length, 6)) ? 'w-6 bg-elegant-charcoal' : 'w-2 bg-elegant-charcoal/30 hover:bg-elegant-charcoal/60'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
