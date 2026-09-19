"use client";

import { useState, useEffect } from 'react';

export interface ViewedProduct {
  id: string;
  title: string;
  handle: string;
  image: string;
  price: string;
  compareAtPrice?: string;
  currencyCode: string;
}

export function useRecentlyViewed() {
  const [viewedItems, setViewedItems] = useState<ViewedProduct[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const items = localStorage.getItem('gugugaga_recently_viewed');
      if (items) {
        setViewedItems(JSON.parse(items));
      }
    } catch (e) {
      console.warn("Failed to load recently viewed items");
    }
    setIsLoaded(true);
  }, []);

  const addViewedItem = (product: ViewedProduct) => {
    setViewedItems((prev) => {
      // Remove if already exists so it can be moved to front
      const filtered = prev.filter(item => item.id !== product.id);
      // Add to front, keep max 12
      const newItems = [product, ...filtered].slice(0, 12);
      
      localStorage.setItem('gugugaga_recently_viewed', JSON.stringify(newItems));
      return newItems;
    });
  };

  return { viewedItems, addViewedItem, isLoaded };
}
