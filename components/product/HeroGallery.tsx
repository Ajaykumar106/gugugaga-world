"use client";

import React, { useState } from 'react';

export default function HeroGallery({ images: propImages, activeImage }: { images?: Array<{ url: string; altText?: string }> | string[], activeImage?: string | null }) {
  const images = React.useMemo(() => {
    return propImages && propImages.length > 0
      ? propImages.map((img) => typeof img === 'string' ? { src: img, alt: "Product Image" } : { src: img.url, alt: img.altText || "Product Image" })
      : [];
  }, [propImages]);

  const [currentIndex, setCurrentIndex] = useState(0);

  React.useEffect(() => {
    if (activeImage) {
      const matchIdx = images.findIndex(img => img.src === activeImage);
      if (matchIdx >= 0) {
        setCurrentIndex(matchIdx);
        // Scroll to the active image on desktop
        const el = document.getElementById(`gallery-img-${matchIdx}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeImage, images]);

  if (!images || images.length === 0) {
    return (
      <div className="rounded-[2rem] overflow-hidden shadow-md aspect-square flex flex-col items-center justify-center bg-surface-variant/30 border border-outline-variant">
        <span className="material-symbols-outlined text-6xl text-outline-variant mb-4">image</span>
        <span className="text-label-lg font-bold text-on-surface-variant uppercase tracking-widest">No Image Provided</span>
      </div>
    );
  }

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <>
      {/* Desktop View: Stacked vertically like Uniseoul */}
      <div className="hidden lg:flex flex-col gap-6">
        {images.map((img, idx) => (
          <div 
            key={idx}
            id={`gallery-img-${idx}`}
            className="w-full rounded-[2rem] overflow-hidden bg-surface-container-low relative"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              alt={img.alt} 
              className="w-full h-auto object-cover" 
              src={img.src} 
              loading={idx === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>

      {/* Mobile View: Slider */}
      <div className="lg:hidden relative">
        <div className="rounded-[1.5rem] overflow-hidden shadow-sm aspect-square bg-surface-container-low relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            alt={images[currentIndex]?.alt} 
            className="w-full h-full object-cover" 
            src={images[currentIndex]?.src} 
          />
        </div>
        
        {images.length > 1 && (
          <>
            <button 
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all z-10 border border-outline-variant/20"
            >
              <span className="material-symbols-outlined text-elegant-charcoal">chevron_left</span>
            </button>
            <button 
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all z-10 border border-outline-variant/20"
            >
              <span className="material-symbols-outlined text-elegant-charcoal">chevron_right</span>
            </button>
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-digital-lavender w-5' : 'bg-white/60 hover:bg-white/90'}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}
