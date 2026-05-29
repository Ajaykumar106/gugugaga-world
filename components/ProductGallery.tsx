'use client';

import { useState } from 'react';
import Image from 'next/image';
import './ProductGallery.css';

interface ProductGalleryProps {
  images: string[];
  altText: string;
}

export default function ProductGallery({ images, altText }: ProductGalleryProps) {
  const [mainImage, setMainImage] = useState(images[0] || '/products/plush.png');

  if (images.length === 0) {
    return (
      <div className="product-gallery">
        <div className="product-gallery__main">
          <Image src="/products/plush.png" alt="Placeholder" fill className="product-gallery__img" />
        </div>
      </div>
    );
  }

  return (
    <div className="product-gallery">
      {/* Main Image */}
      <div className="product-gallery__main">
        <Image 
          src={mainImage} 
          alt={altText} 
          fill 
          priority 
          sizes="(max-width: 768px) 100vw, 50vw"
          className="product-gallery__img" 
        />
      </div>

      {/* Thumbnails row below */}
      {images.length > 1 && (
        <div className="product-gallery__thumbs">
          {images.map((img, i) => (
            <button 
              key={i} 
              className={`product-gallery__thumb-btn ${mainImage === img ? 'active' : ''}`}
              onClick={() => setMainImage(img)}
              aria-label={`View image ${i + 1}`}
            >
              <Image 
                src={img} 
                alt={`${altText} thumbnail ${i + 1}`} 
                fill 
                sizes="100px"
                className="product-gallery__thumb-img" 
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
