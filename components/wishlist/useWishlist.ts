"use client";

import { useState, useEffect } from 'react';

export function useWishlist() {
  const [wishlistItems, setWishlistItems] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const items = localStorage.getItem('gugugaga_wishlist');
        if (items) {
          setWishlistItems(JSON.parse(items));
        }
      } catch {
        console.warn("Failed to load wishlist");
      }
      setIsLoaded(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const toggleWishlist = (productId: string) => {
    const newItems = wishlistItems.includes(productId)
      ? wishlistItems.filter((id) => id !== productId)
      : [...wishlistItems, productId];

    setWishlistItems(newItems);
    localStorage.setItem('gugugaga_wishlist', JSON.stringify(newItems));

    // Dispatch custom event for cross-component sync
    window.dispatchEvent(new Event('wishlist-updated'));
  };

  const isInWishlist = (productId: string) => wishlistItems.includes(productId);

  return { wishlistItems, toggleWishlist, isInWishlist, isLoaded, setWishlistItems };
}
