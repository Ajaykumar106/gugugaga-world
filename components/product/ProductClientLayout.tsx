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

  // Extract images from descriptionHtml and remove them from the HTML
  const extractedImages: Array<{url: string, altText?: string}> = [];
  let cleanDescriptionHtml = product.descriptionHtml || "";

  if (cleanDescriptionHtml) {
    // Regex to match img tags and extract their src
    const imgRegex = /<img[^>]+src="([^">]+)"[^>]*>/gi;
    let match;
    while ((match = imgRegex.exec(cleanDescriptionHtml)) !== null) {
      // Ensure we don't add empty srcs or base64 tiny placeholders
      if (match[1] && !match[1].startsWith('data:')) {
        extractedImages.push({ url: match[1], altText: 'Description Image' });
      }
    }
    // Remove all img tags from the description
    cleanDescriptionHtml = cleanDescriptionHtml.replace(/<img[^>]*>/gi, "");
  }

  const existingUrls = new Set((product.images || []).map((img: any) => img?.url || img?.src));
  const uniqueExtracted = extractedImages.filter(img => !existingUrls.has(img.url));

  // Combine product.images with extracted images
  const allImages = [...(product.images || []), ...uniqueExtracted];

  // Update product object with cleaned description
  const cleanProduct = {
    ...product,
    descriptionHtml: cleanDescriptionHtml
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
      </div>
      <div className="w-full lg:w-2/5">
        <ProductInfo product={cleanProduct} policies={policies} onVariantChange={handleVariantChange} />
      </div>
    </div>
  );
}
