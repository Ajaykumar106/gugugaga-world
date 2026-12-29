"use client";

import React, { useState } from 'react';

export default function HeroGallery({ images: propImages, activeImage }: { images?: Array<{ url: string; altText?: string }> | string[], activeImage?: string | null }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const images = React.useMemo(() => {
    let baseImages = propImages && propImages.length > 0
      ? propImages.map((img) => typeof img === 'string' ? { src: img, alt: "Product Image" } : { src: img.url, alt: img.altText || "Product Image" })
      : [];

    // If there's an active variant image, ensure it's in the list
    if (activeImage) {
      const getBase = (url: string) => url.split('?')[0];
      const activeBase = getBase(activeImage);
      const exists = baseImages.some(img => getBase(img.src) === activeBase);
      if (!exists) {
        baseImages = [{ src: activeImage, alt: "Selected Variant Image" }, ...baseImages];
      }
    }

    return baseImages;
  }, [propImages, activeImage]);

  const [currentIndex, setCurrentIndex] = useState(0);

  React.useEffect(() => {
    if (activeImage) {
      const getBase = (url: string) => url.split('?')[0];
      const activeBase = getBase(activeImage);
      const matchIdx = images.findIndex(img => getBase(img.src) === activeBase);
      if (matchIdx >= 0) {
        setCurrentIndex(matchIdx);
      }
    }
  }, [activeImage, images]);

  // UseEffect handles the syncing above

  const mainImage = images[currentIndex] || null;

  if (!mainImage) {
    return (
      <div className="rounded-[2rem] overflow-hidden shadow-md aspect-square flex flex-col items-center justify-center bg-surface-variant/30 border border-outline-variant">
        <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-6xl text-outline-variant mb-4">image</span>
        <span className="text-label-lg font-bold text-on-surface-variant uppercase tracking-widest">No Image Provided</span>
      </div>
    );
  }

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % images.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <>
      <div className="relative flex flex-col gap-4">
        {/* Mobile Main Image Slider (Hidden on Desktop) */}
        <div className="md:hidden relative group">
          <div 
            className="rounded-[1.5rem] overflow-hidden shadow-md aspect-square transition-all duration-300 cursor-pointer relative bg-surface-container-low w-full"
            onClick={() => setIsLightboxOpen(true)}
            onTouchStart={(e) => setTouchStart(e.targetTouches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchStart === null) return;
              const touchEnd = e.changedTouches[0].clientX;
              if (touchStart - touchEnd > 50) {
                e.stopPropagation();
                goNext();
              }
              if (touchEnd - touchStart > 50) {
                e.stopPropagation();
                goPrev();
              }
              setTouchStart(null);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              alt={mainImage.alt} 
              className="w-full h-full object-cover pointer-events-none" 
              src={mainImage.src} 
            />
          </div>
          
          {/* Mobile Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button 
                onClick={(e) => { e.stopPropagation(); goPrev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all z-10 border border-outline-variant/20"
                aria-label="Previous image"
              >
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-elegant-charcoal">chevron_left</span>
              </button>
              <button 
                onClick={(e) => { e.stopPropagation(); goNext(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all z-10 border border-outline-variant/20"
                aria-label="Next image"
              >
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-elegant-charcoal">chevron_right</span>
              </button>
            </>
          )}

          {/* Mobile Dot indicators */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10 flex-wrap justify-center w-[90%]">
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
        </div>

        {/* Desktop Standard Ecommerce Layout (Main Image + Thumbnails) */}
        <div className="hidden md:flex flex-col gap-4 w-full">
          {/* Main Image */}
          <div 
            className="rounded-[2rem] overflow-hidden shadow-sm bg-surface-container-low w-full relative cursor-zoom-in group border border-outline-variant/30 aspect-square"
            onClick={() => setIsLightboxOpen(true)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={mainImage.src} 
              alt={mainImage.alt} 
              className="w-full h-full object-cover pointer-events-none transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <div className="bg-white/80 p-3 rounded-full backdrop-blur-sm shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-elegant-charcoal">zoom_in</span>
              </div>
            </div>
          </div>

          {/* Thumbnails Row */}
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 pt-1 px-1">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-20 h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all ${
                    currentIndex === idx ? 'border-digital-lavender shadow-md scale-105' : 'border-transparent hover:border-outline-variant/50'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={img.src} 
                    alt={img.alt} 
                    className="w-full h-full object-cover pointer-events-none"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center backdrop-blur-md">
          {/* Close button */}
          <button 
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 md:top-10 md:right-10 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-50"
          >
            <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-3xl">close</span>
          </button>

          {/* Prev / Next in lightbox */}
          {images.length > 1 && (
            <>
              <button 
                onClick={goPrev}
                className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-50"
              >
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-white text-3xl">chevron_left</span>
              </button>
              <button 
                onClick={goNext}
                className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-50"
              >
                <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-white text-3xl">chevron_right</span>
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
