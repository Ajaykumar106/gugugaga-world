"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import ProductNav from "@/components/product/ProductNav";
import ProductFooter from "@/components/product/ProductFooter";

interface WishlistItem {
  handle: string;
  title: string;
  image: string;
  price: string;
}

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
      const stored = localStorage.getItem("gugugaga_wishlist_items");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setWishlistItems(parsed);
          }
        } catch (e) {
          console.error("Failed to parse wishlist items", e);
        }
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const removeFromWishlist = (handle: string) => {
    const newItems = wishlistItems.filter((item) => item.handle !== handle);
    setWishlistItems(newItems);
    localStorage.setItem("gugugaga_wishlist_items", JSON.stringify(newItems));
    // Dispatch an event so other components (like ProductNav) can update their count
    window.dispatchEvent(new Event("wishlistUpdated"));
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FAF9F6]">
        <ProductNav />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-pulse w-32 h-32 bg-stone-200 rounded-full"></div>
        </main>
        <ProductFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-stone-800">
      <ProductNav />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight mb-8 text-center">
          Your Wishlist
        </h1>

        {wishlistItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-6xl mb-6">🐧</div>
            <h2 className="text-2xl font-serif mb-4">Your wishlist is feeling a bit lonely...</h2>
            <p className="text-stone-500 mb-8 max-w-md">
              Start exploring our collections and save your favorite Gugu Gaga items for later!
            </p>
            <Link
              href="/collections"
              className="bg-stone-900 text-white px-8 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-stone-800 transition-colors"
            >
              Explore Collections
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {wishlistItems.map((item) => (
              <div key={item.handle} className="group flex flex-col relative">
                <button
                  onClick={() => removeFromWishlist(item.handle)}
                  className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full text-stone-900 hover:bg-white hover:scale-110 transition-all"
                  aria-label="Remove from wishlist"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
                  </svg>
                </button>
                <Link href={`/products/${item.handle}`} className="block relative aspect-square bg-stone-100 rounded-2xl overflow-hidden mb-4">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-stone-200">
                      <span className="text-stone-400">No Image</span>
                    </div>
                  )}
                </Link>
                <div className="flex flex-col gap-1">
                  <Link href={`/products/${item.handle}`} className="hover:underline">
                    <h3 className="font-serif text-lg leading-tight line-clamp-2">{item.title}</h3>
                  </Link>
                  <p className="text-stone-500 font-medium">
                    ${item.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <ProductFooter />
    </div>
  );
}
