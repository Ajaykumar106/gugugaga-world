"use client";

import React, { useState } from 'react';

export default function HeroGallery({ images: propImages, activeImage }: { images?: Array<{ url: string; altText?: string }> | string[], activeImage?: string | null }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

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

  const handleThumbnailClick = (img: any) => {
    setMainImage(img);
  };

  return (
    <>
      <div className="space-y-4 md:space-y-6">
        <div 
          className="rounded-[1.5rem] md:rounded-[2rem] overflow-hidden glass-effect shadow-md squish-hover aspect-square transition-all duration-300 cursor-pointer relative group"
          onClick={() => setIsLightboxOpen(true)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            alt={mainImage.alt} 
            className="w-full h-full object-cover" 
            src={mainImage.src} 
          />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="bg-white/80 p-3 rounded-full backdrop-blur-sm">
              <span className="material-symbols-outlined text-elegant-charcoal">zoom_in</span>
            </div>
          </div>
        </div>
        
        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="grid grid-cols-4 md:grid-cols-5 gap-3 md:gap-4">
            {images.map((img, idx) => (
              <div 
                key={idx}
                className={`aspect-square rounded-[1rem] overflow-hidden glass-effect cursor-pointer transition-all duration-300 ${mainImage.src === img.src ? 'border-[3px] border-elegant-charcoal opacity-100 scale-105 shadow-sm' : 'border border-outline-variant/30 opacity-60 hover:opacity-100 hover:scale-105'}`}
                onClick={() => handleThumbnailClick(img)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img alt={img.alt} className="w-full h-full object-cover" src={img.src} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center backdrop-blur-md">
          {/* Close button */}
          <button 
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>

          {/* Main Lightbox Image */}
          <div className="w-full max-w-[90vw] h-[75vh] flex items-center justify-center relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={mainImage.src} 
              alt={mainImage.alt}
              className="max-w-full max-h-full object-contain drop-shadow-2xl"
            />
          </div>

          {/* Lightbox Thumbnails */}
          <div className="absolute bottom-6 md:bottom-10 w-full flex justify-center gap-3 px-4 overflow-x-auto">
            {images.map((img, idx) => (
              <div 
                key={idx}
                onClick={() => handleThumbnailClick(img)}
                className={`w-16 h-16 md:w-20 md:h-20 shrink-0 rounded-xl overflow-hidden cursor-pointer transition-all ${mainImage.src === img.src ? 'border-2 border-white scale-110 shadow-lg' : 'opacity-40 hover:opacity-80 border border-white/20'}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
