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
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative">
      <div className="lg:sticky lg:top-24">
        <HeroGallery images={product.images} activeImage={activeImage} />
      </div>
      <ProductInfo product={product} policies={policies} onVariantChange={handleVariantChange} />
    </div>
  );
}
