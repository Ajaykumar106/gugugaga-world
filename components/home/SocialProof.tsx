"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../CartContext';
import { useCurrency } from '../CurrencyContext';

export default function SocialProof({ products }: { products?: any[] }) {
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const [addingId, setAddingId] = useState<string | null>(null);

  if (!products || products.length === 0) return null;

  const mapShopifyProducts = (items: any[]) => {
    return items.map((p) => {
      const variantId = p.variants?.edges?.[0]?.node?.id || p.variants?.[0]?.id || "";
      return {
        id: p.id,
        handle: p.handle,
        title: p.title,
        price: p.price?.amount ? formatPrice(parseFloat(p.price.amount)) : "Price Unavailable",
        compareAtPrice: p.compareAtPrice?.amount ? formatPrice(parseFloat(p.compareAtPrice.amount)) : null,
        image: p.image || p.featuredImage?.url || "",
        variantId,
      };
    });
  };

  const mappedProducts = mapShopifyProducts(products);

  const handleAddToCart = async (e: React.MouseEvent, productId: string, variantId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!variantId) return;

    setAddingId(productId);
    try {
      await addItem(variantId, 1);
    } catch (err) {
      console.error(err);
    } finally {
      setTimeout(() => {
        setAddingId(null);
      }, 1000);
    }
  };

  return (
    <section className="py-24 bg-white/50 border-y border-elegant-charcoal/5">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-12">
          <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal mb-4">Shop The Collection</h2>
          <p className="font-body-lg text-elegant-charcoal/80 max-w-2xl mx-auto">Discover our most loved cute Gugu Gaga penguin items, curated just for you to shop!</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-gutter">
          {mappedProducts.map((product) => (
            <div key={product.id} className="group bg-white border border-outline-variant/30 overflow-hidden rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
              <Link href={`/products/${product.handle}`} className="flex flex-col h-full">
                <div className="relative aspect-square overflow-hidden bg-surface-container-low">
                  {product.image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img 
                      alt={product.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      src={product.image} 
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-outline-variant/20">
                      <span className="material-symbols-outlined text-4xl text-on-surface-variant">image</span>
                    </div>
                  )}
                  <button 
                    onClick={(e) => handleAddToCart(e, product.id, product.variantId)}
                    className="absolute bottom-4 right-4 w-12 h-12 bg-digital-lavender text-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110"
                  >
                    <span className="material-symbols-outlined">{addingId === product.id ? 'check' : 'shopping_bag'}</span>
                  </button>
                </div>
                <div className="p-3 md:p-5 flex flex-col flex-1">
                  <h4 className="font-headline-md text-sm md:text-base text-elegant-charcoal mb-1 md:mb-2 line-clamp-2">{product.title}</h4>
                  <div className="mt-auto pt-1 md:pt-2 flex items-center gap-2">
                    <span className="font-headline-md text-base md:text-lg text-elegant-charcoal font-bold">{product.price}</span>
                    {product.compareAtPrice && (
                      <span className="text-sm text-on-surface-variant line-through">{product.compareAtPrice}</span>
                    )}
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
