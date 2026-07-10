"use client";

import React, { useState } from 'react';

export default function HeroGallery({ images: propImages, activeImage }: { images?: Array<{ url: string; altText?: string }> | string[], activeImage?: string | null }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const images = React.useMemo(() => {
    return propImages && propImages.length > 0
      ? propImages.map((img) => typeof img === 'string' ? { src: img, alt: "Product Image" } : { src: img.url, alt: img.altText || "Product Image" })
      : [];
  }, [propImages]);

  const [currentIndex, setCurrentIndex] = useState(0);

  // Sync with activeImage from variant change
  React.useEffect(() => {
    if (activeImage) {
      const matchIdx = images.findIndex(img => img.src === activeImage);
      if (matchIdx >= 0) {
        setCurrentIndex(matchIdx);
      }
    }
  }, [activeImage, images]);

  const mainImage = images[currentIndex] || null;

  if (!mainImage) {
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
      <div className="relative flex flex-col md:flex-row-reverse gap-4">
        {/* Main Image Slider */}
        <div 
          className="rounded-[1.5rem] md:rounded-[2rem] overflow-hidden shadow-md aspect-square transition-all duration-300 cursor-pointer relative group bg-surface-container-low flex-1 w-full"
          onClick={() => setIsLightboxOpen(true)}
          onTouchStart={(e) => {
            const touch = e.touches[0];
            (e.target as any).dataset.startX = touch.clientX;
          }}
          onTouchEnd={(e) => {
            const startX = parseFloat((e.target as any).dataset.startX);
            if (!startX) return;
            const touch = e.changedTouches[0];
            const endX = touch.clientX;
            if (startX - endX > 50) goNext(); // Swiped left
            if (endX - startX > 50) goPrev(); // Swiped right
            (e.target as any).dataset.startX = '';
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            alt={mainImage.alt} 
            className="w-full h-full object-cover pointer-events-none" 
            src={mainImage.src} 
          />
          <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
            <div className="bg-white/80 p-3 rounded-full backdrop-blur-sm">
              <span className="material-symbols-outlined text-elegant-charcoal">zoom_in</span>
            </div>
          </div>
        </div>
        
        {/* Navigation Arrows for Mobile Main Image (hidden on desktop if we use side thumbs) */}
        {images.length > 1 && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="md:hidden absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all z-10 border border-outline-variant/20"
              aria-label="Previous image"
            >
              <span className="material-symbols-outlined text-elegant-charcoal">chevron_left</span>
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="md:hidden absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all z-10 border border-outline-variant/20"
              aria-label="Next image"
            >
              <span className="material-symbols-outlined text-elegant-charcoal">chevron_right</span>
            </button>
          </>
        )}

        {/* Dot indicators for Mobile */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 flex-wrap justify-center w-[90%] md:hidden">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setCurrentIndex(idx); }}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === idx ? 'bg-digital-lavender w-5' : 'bg-white/60 hover:bg-white/90'}`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Thumbnails Column (Desktop) / Row (Mobile) */}
        {images.length > 1 && (
          <div className="mt-4 md:mt-0 flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto hide-scrollbar pb-2 md:pb-0 md:h-auto md:max-h-[600px] md:w-[100px] lg:w-[120px] flex-shrink-0">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`relative w-20 h-20 md:w-full md:h-[100px] lg:h-[120px] rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all bg-gray-50 ${
                  currentIndex === idx ? 'border-digital-lavender' : 'border-transparent hover:border-outline-variant/30 opacity-70 hover:opacity-100'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-contain p-1"
                />
              </button>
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

          {/* Prev / Next in lightbox */}
          {images.length > 1 && (
            <>
              <button 
                onClick={goPrev}
                className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-50"
              >
                <span className="material-symbols-outlined text-white text-3xl">chevron_left</span>
              </button>
              <button 
                onClick={goNext}
                className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-50"
              >
                <span className="material-symbols-outlined text-white text-3xl">chevron_right</span>
              </button>
            </>
          )}

          {/* Main Lightbox Image */}
          <div className="w-full max-w-[90vw] h-[75vh] flex items-center justify-center relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={mainImage.src} 
              alt={mainImage.alt}
              className="max-w-full max-h-full object-contain drop-shadow-2xl"
            />
          </div>

          {/* Lightbox dots */}
          <div className="absolute bottom-6 md:bottom-10 w-full flex justify-center gap-3 flex-wrap px-4">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all ${currentIndex === idx ? 'bg-white scale-125' : 'bg-white/30 hover:bg-white/60'}`}
                aria-label={`Go to image ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
