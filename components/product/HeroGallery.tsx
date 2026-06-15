"use client";

import React, { useState } from 'react';

export default function HeroGallery({ images: propImages, activeImage }: { images?: Array<{ url: string; altText?: string }> | string[], activeImage?: string | null }) {
  const images = React.useMemo(() => {
    return propImages && propImages.length > 0
      ? propImages.map((img) => typeof img === 'string' ? { src: img, alt: "Product Image" } : { src: img.url, alt: img.altText || "Product Image" })
      : [];
  }, [propImages]);

  const [mainImage, setMainImage] = useState(images[0] || null);

  React.useEffect(() => {
    if (activeImage) {
      const match = images.find(img => img.src === activeImage);
      if (match) {
        setMainImage(match);
      } else {
        setMainImage({ src: activeImage, alt: "Variant Image" });
      }
    }
  }, [activeImage, images]);

  React.useEffect(() => {
    if (!mainImage && images.length > 0) {
      setMainImage(images[0]);
    }
  }, [images, mainImage]);

  if (!mainImage) {
    return (
      <div className="rounded-[2rem] overflow-hidden shadow-md aspect-square flex flex-col items-center justify-center bg-surface-variant/30 border border-outline-variant">
        <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">image</span>
        <span className="text-label-lg font-bold text-on-surface-variant uppercase tracking-widest">No Image Provided</span>
      </div>
    );
  }


  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] overflow-hidden glass-effect shadow-md squish-hover aspect-square transition-all duration-300">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          alt={mainImage.alt} 
          className="w-full h-full object-cover" 
          src={mainImage.src} 
        />
      </div>
      <div className="grid grid-cols-4 gap-4">
        {images.map((img, idx) => (
          <div 
            key={idx}
            className={`aspect-square rounded-[1.5rem] overflow-hidden glass-effect cursor-pointer transition-opacity ${mainImage.src === img.src ? 'border-2 border-primary opacity-100' : 'opacity-60 hover:opacity-100'}`}
            onClick={() => setMainImage(img)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={img.alt} className="w-full h-full object-cover" src={img.src} />
          </div>
        ))}
        {/* Video placeholder as per design */}
        <div className="aspect-square rounded-[1.5rem] bg-primary-container flex flex-col items-center justify-center cursor-pointer text-primary hover:bg-digital-lavender transition-colors">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>videocam</span>
          <span className="text-[10px] font-bold uppercase mt-1">Video</span>
        </div>
      </div>
    </div>
  );
}
