"use client";

import React, { useState } from 'react';

export default function HeroGallery({ images: propImages }: { images?: Array<{ url: string; altText?: string }> | string[] }) {
  const defaultImages = [
    {
      src: "/images/hero.png",
      alt: "Gugugaga Penguin Plushie Hero"
    },
    {
      src: "/images/texture.png",
      alt: "Detail 1"
    },
    {
      src: "/images/lifestyle.png",
      alt: "Detail 2"
    },
    {
      src: "/images/hero.png",
      alt: "Detail 3"
    }
  ];

  const images = propImages && propImages.length > 0
    ? propImages.map((img) => typeof img === 'string' ? { src: img, alt: "Product Image" } : { src: img.url, alt: img.altText || "Product Image" })
    : defaultImages;

  const [mainImage, setMainImage] = useState(images[0]);

  React.useEffect(() => {
    setMainImage(images[0]);
  }, [images[0]?.src]);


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
