"use client";

import React, { useEffect, useState } from 'react';
import { useWishlist } from './useWishlist';
import { FavoriteIcon } from '../Icons';

interface WishlistButtonProps {
  productId: string;
  className?: string;
  iconClassName?: string;
}

export default function WishlistButton({
  productId,
  className = '',
}: WishlistButtonProps) {
  const { isInWishlist, toggleWishlist, isLoaded } = useWishlist();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isInWishlist(productId));
    const handleUpdate = () => setActive(isInWishlist(productId));
    window.addEventListener('wishlist-updated', handleUpdate);
    return () => window.removeEventListener('wishlist-updated', handleUpdate);
  }, [productId, isInWishlist]);

  if (!isLoaded) return null;

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWishlist(productId);
      }}
      className={`relative flex items-center justify-center rounded-full transition-all duration-300 z-20 ${className} ${
        active
          ? 'bg-red-50 text-red-500 shadow-sm'
          : 'bg-white/80 text-gray-400 hover:text-red-400 hover:bg-white shadow-sm hover:shadow'
      }`}
      aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      <FavoriteIcon
        filled={active}
        className={`w-[18px] h-[18px] transition-transform duration-300 ${
          active ? 'scale-110' : 'scale-100'
        }`}
      />
    </button>
  );
}
