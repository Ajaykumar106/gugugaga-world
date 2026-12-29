"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useWishlist } from './useWishlist';
import { fetchAllProducts } from '@/app/actions/products';
import { useCart } from '../CartContext';
import WishlistButton from './WishlistButton';

export default function WishlistGrid() {
  const { wishlistItems, isLoaded } = useWishlist();
  const [products, setProducts] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addItem } = useCart();

  useEffect(() => {
    if (isLoaded) {
      if (wishlistItems.length === 0) {
        setIsLoading(false);
        return;
      }
      setIsLoading(true);
      fetchAllProducts().then((res) => {
        if (res.success) {
          const matched = res.products.filter((p: any) => wishlistItems.includes(p.id));
          setProducts(matched);
        }
        setIsLoading(false);
      });
    }
  }, [wishlistItems, isLoaded]);

  if (!isLoaded || isLoading) {
    return (
      <div className="flex justify-center py-20">
        <div className="w-12 h-12 border-4 border-red-200 border-t-red-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-outline-variant/20">
        <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-6xl text-gray-300 mb-4 block">heart_broken</span>
        <h2 className="font-display-lg text-2xl font-bold mb-2">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8">It looks like you haven't added any adorable plushies yet!</p>
        <Link href="/collections" className="inline-block bg-digital-lavender text-white font-bold py-3 px-8 rounded-full shadow-md hover:scale-105 transition-transform">
          EXPLORE SHOP
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {products.map((product) => {
        const imageSrc = product.featuredImage?.url || product.images?.[0]?.url || '/images/penguin_premium_plush_hero.png';
        const price = parseFloat(product.price?.amount || '0').toFixed(2);
        const variantId = product.variants?.[0]?.id || product.variantId || "";

        return (
          <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group relative flex flex-col">
            <div className="absolute top-3 right-3 z-10">
              <WishlistButton productId={product.id} className="w-10 h-10 border border-gray-100" />
            </div>
            
            <Link href={`/products/${product.handle}`} className="block relative aspect-square bg-[#F9F7FB] overflow-hidden">
              <Image 
                src={imageSrc}
                alt={product.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </Link>
            
            <div className="p-4 flex flex-col flex-grow">
              <Link href={`/products/${product.handle}`} className="block">
                <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 group-hover:text-digital-lavender transition-colors">{product.title}</h3>
                <p className="text-lg font-black text-gray-900 mb-4">${price}</p>
              </Link>
              <div className="mt-auto">
                <button 
                  onClick={async (e) => {
                    e.preventDefault();
                    if(variantId) await addItem(variantId, 1);
                  }}
                  className="w-full py-2.5 bg-gray-900 text-white rounded-xl font-bold text-sm uppercase hover:bg-digital-lavender transition-colors"
                >
                  ADD TO CART
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
