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
      <div className="w-full lg:w-3/5 lg:sticky lg:top-24">
        <HeroGallery images={allImages} activeImage={activeImage} />
      </div>
      <div className="w-full lg:w-2/5">
        <ProductInfo product={cleanProduct} policies={policies} onVariantChange={handleVariantChange} />
      </div>
    </div>
  );
}
