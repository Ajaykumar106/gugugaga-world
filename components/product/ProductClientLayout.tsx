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

  return (
    <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-start relative">
      <div className="w-full lg:w-3/5">
        <HeroGallery images={product.images} activeImage={activeImage} />
      </div>
      <div className="w-full lg:w-2/5 lg:sticky lg:top-24">
        <ProductInfo product={product} policies={policies} onVariantChange={handleVariantChange} />
      </div>
    </div>
  );
}
