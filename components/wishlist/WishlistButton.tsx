"use client";

import React, { useEffect, useState } from 'react';
import { useWishlist } from './useWishlist';

interface WishlistButtonProps {
  productId: string;
  className?: string;
  iconClassName?: string;
}

export default function WishlistButton({ productId, className = "", iconClassName = "w-6 h-6" }: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist, isLoaded } = useWishlist();
  const [active, setActive] = useState(false);

  // Sync internal state with cross-component events and initial load
  useEffect(() => {
    setActive(isInWishlist(productId));
    const handleUpdate = () => setActive(isInWishlist(productId));
    window.addEventListener('wishlist-updated', handleUpdate);
    return () => window.removeEventListener('wishlist-updated', handleUpdate);
  }, [productId, isInWishlist]);

  if (!isLoaded) return null;

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(productId);
      }}
      className={`relative flex items-center justify-center rounded-full transition-all duration-300 z-20 ${className} ${active ? 'bg-red-50 text-red-500 shadow-sm' : 'bg-white/80 text-gray-400 hover:text-red-400 hover:bg-white shadow-sm hover:shadow'}`}
      aria-label="Add to wishlist"
    >
      <span className={`material-symbols-outlined transition-transform duration-300 ${iconClassName} ${active ? 'animate-pulse scale-110' : 'scale-100'}`} style={{ fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}>
        favorite
      </span>
    </button>
  );
}
