"use client";

import React, { useState } from 'react';
import HeroGallery from './HeroGallery';
import ProductInfo from './ProductInfo';

export default function ProductClientLayout({ product, policies }: { product: any, policies: any }) {
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const handleVariantChange = (variant: any) => {
    if (variant?.image?.url) {
      setActiveImage(variant.image.url);
    }
  };

  const allImages = [...(product.images || [])];

  // Update product object with cleaned description (skip modifying description to keep original images intact inside HTML, just don't add to gallery)
  const cleanProduct = {
    ...product
  };

  return (
    <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-start relative">
      <div className="w-full lg:w-3/5 lg:sticky lg:top-24 self-start">
        <HeroGallery images={allImages} activeImage={activeImage} />
        
        {/* Left Side Content to fill blank space */}
        <div className="hidden lg:flex flex-col gap-6 mt-12 px-4 py-8 bg-surface-container-lowest rounded-3xl border border-outline-variant/20">
          <h3 className="font-headline-md text-xl font-bold text-elegant-charcoal">Why Shop Gugu Gaga?</h3>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-digital-lavender/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-digital-lavender">local_shipping</span>
              </div>
              <span className="font-bold text-sm">Free Worldwide Shipping</span>
              <span className="text-xs text-on-surface-variant">On all orders, no minimums.</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-[#00A896]/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#00A896]">verified</span>
              </div>
              <span className="font-bold text-sm">Premium Quality</span>
              <span className="text-xs text-on-surface-variant">Cloud-touch velvet & durable stitching.</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-[#FF6B6B]/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#FF6B6B]">favorite</span>
              </div>
              <span className="font-bold text-sm">100% Satisfaction</span>
              <span className="text-xs text-on-surface-variant">Love it or return it within 30 days.</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="w-10 h-10 rounded-full bg-[#F59E0B]/10 flex items-center justify-center">
                <span className="material-symbols-outlined text-[#F59E0B]">support_agent</span>
              </div>
              <span className="font-bold text-sm">24/7 Support</span>
              <span className="text-xs text-on-surface-variant">Always here to help you out.</span>
            </div>
          </div>
        </div>

        {/* Dynamic Social Proof / Visuals to fill left space */}
        <div className="hidden lg:flex flex-col gap-4 mt-8">
          <div className="relative w-full h-48 rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-digital-lavender/20 group-hover:bg-digital-lavender/30 transition-colors z-10 mix-blend-multiply" />
            <img src="/images/penguin_lifestyle_hero.png" alt="Lifestyle" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-white p-6 text-center bg-black/20">
              <span className="material-symbols-outlined text-4xl mb-2 text-white/90">volunteer_activism</span>
              <h4 className="font-display-lg text-2xl font-bold tracking-wider">CRAFTED FOR CUDDLES</h4>
              <p className="font-body-md text-sm font-medium mt-1">Tracked Worldwide Shipping &amp; 30-Day Returns</p>
            </div>
          </div>
        </div>

      </div>
      <div className="w-full lg:w-2/5">
        <ProductInfo product={cleanProduct} policies={policies} onVariantChange={handleVariantChange} />
      </div>
    </div>
  );
}
