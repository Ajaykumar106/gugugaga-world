"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import HeroGallery from './HeroGallery';
import ProductInfo from './ProductInfo';
import type { ShopifyProduct, ShopifyVariant, ShopPolicies } from '@/lib/shopify-types';

export default function ProductClientLayout({
  product,
  policies,
}: {
  product: ShopifyProduct;
  policies: ShopPolicies | null;
}) {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const leftColumnRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState<number>(88);

  const handleVariantChange = (variant: ShopifyVariant) => {
    if (variant?.image?.url) {
      setActiveImage(variant.image.url);
    }
  };

  // Dynamically compute bottom-locked sticky `top` offset for the Left Column on desktop:
  // - When the left column is taller than the viewport, `stickyTop` becomes negative
  //   (`viewportHeight - leftHeight - bottomMargin`), so the left column scrolls normally
  //   until the horizontal `chasing-butterflies` banner reaches the bottom of the screen,
  //   then LOCKS right there with zero blank white space while the right column scrolls
  //   through Product Overview & Specifications, and finally unlocks together into Reviews!
  // - When the left column fits inside the viewport, it locks cleanly at `88px` below the navbar.
  useEffect(() => {
    const el = leftColumnRef.current;
    if (!el || typeof window === 'undefined') return;

    const NAV_OFFSET = 88;
    const BOTTOM_CLEARANCE = 76; // Leaves clean breathing room above the sticky bottom cart bar

    const recomputeStickyOffset = () => {
      if (!leftColumnRef.current) return;
      const vh = window.innerHeight;
      const leftHeight = leftColumnRef.current.offsetHeight;
      const nextTop = Math.min(NAV_OFFSET, Math.round(vh - leftHeight - BOTTOM_CLEARANCE));
      setStickyTop(nextTop);
    };

    recomputeStickyOffset();
    const settleTimer = setTimeout(recomputeStickyOffset, 250);

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(recomputeStickyOffset)
        : null;
    ro?.observe(el);
    window.addEventListener('resize', recomputeStickyOffset);

    return () => {
      clearTimeout(settleTimer);
      ro?.disconnect();
      window.removeEventListener('resize', recomputeStickyOffset);
    };
  }, []);

  const allImages = (product.images || []).map((img) => ({
    url: img.url,
    altText: img.altText ?? undefined,
  }));

  return (
    <div className="flex flex-col lg:flex-row gap-10 xl:gap-14 items-stretch relative">
      {/* Left Column Outer Track (stretches to match Right Column height) */}
      <div className="w-full lg:w-[56%]">
        {/* Inner Sticky Box — locks once chasing-butterflies banner reaches viewport bottom */}
        <div
          ref={leftColumnRef}
          style={{ top: `${stickyTop}px` }}
          className="lg:sticky"
        >
        <HeroGallery images={allImages} activeImage={activeImage} />

        {/* Why Shop Gugu Gaga */}
        <div className="hidden lg:flex flex-col gap-6 mt-10 px-6 py-7 bg-surface-container-lowest rounded-3xl border border-outline-variant/20 shadow-sm">
          <h3 className="font-bubble text-xl font-bold text-elegant-charcoal">
            Why Shop Gugu Gaga?
          </h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="w-10 h-10 rounded-full bg-digital-lavender/10 flex items-center justify-center">
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-digital-lavender">
                  local_shipping
                </span>
              </div>
              <span className="font-bold text-sm text-elegant-charcoal">
                Worldwide Tracked Shipping
              </span>
              <span className="text-xs text-on-surface-variant">
                Free on orders over $50 USD.
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="w-10 h-10 rounded-full bg-[#00A896]/10 flex items-center justify-center">
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[#00A896]">verified</span>
              </div>
              <span className="font-bold text-sm text-elegant-charcoal">Premium Quality</span>
              <span className="text-xs text-on-surface-variant">
                Cloud-touch materials &amp; durable craft.
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="w-10 h-10 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center">
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[#FF6B6B]">favorite</span>
              </div>
              <span className="font-bold text-sm text-elegant-charcoal">100% Satisfaction</span>
              <span className="text-xs text-on-surface-variant">
                Love it or return it within 30 days.
              </span>
            </div>
            <div className="flex flex-col gap-1.5">
              <div className="w-10 h-10 rounded-full bg-[#F59E0B]/10 flex items-center justify-center">
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[#F59E0B]">support_agent</span>
              </div>
              <span className="font-bold text-sm text-elegant-charcoal">24/7 Support</span>
              <span className="text-xs text-on-surface-variant">Always here to help you out.</span>
            </div>
          </div>
        </div>

        {/* Horizontal Chasing-Butterflies Banner (#10) */}
        <div className="hidden lg:flex flex-col gap-4 mt-6">
          <div className="relative w-full h-56 rounded-3xl overflow-hidden group shadow-md">
            <Image
              src="/images/chasing-butterflies.webp"
              alt="Gugu Gaga Chasing Butterflies"
              fill
              sizes="(max-width: 1024px) 100vw, 56vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10 pointer-events-none" />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-end text-white p-6 text-center pointer-events-none">
              <h4 className="font-chibi text-2xl tracking-wide drop-shadow-md">
                CRAFTED FOR CUDDLES
              </h4>
              <p className="font-body-md text-xs sm:text-sm font-medium mt-1 text-white/95 drop-shadow">
                Tracked Worldwide Shipping &amp; 30-Day Returns
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Right Column — Buy Box + Long Product Overview & Specifications */}
      <div className="w-full lg:w-[44%]">
        <ProductInfo
          product={product}
          policies={policies}
          onVariantChange={handleVariantChange}
        />
      </div>
    </div>
  );
}
