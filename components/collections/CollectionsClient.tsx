"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../CartContext';

interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: string;
  vibe: string;
  image: string;
  isSignature?: boolean;
  softness?: number;
  variantId?: string;
}

export default function CollectionsClient({ initialProducts }: { initialProducts?: any[] }) {
  const { addItem } = useCart();
  const [activeMood, setActiveMood] = useState<string>('All Moods');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [addingId, setAddingId] = useState<string | null>(null);



  const mapShopifyProducts = (items: any[]) => {
    return items.map((p, idx) => {
      const vibes = ['Sleepy', 'Energetic', 'Comforting', 'Study Buddy'];
      const vibe = p.productType && vibes.includes(p.productType)
        ? p.productType
        : vibes[idx % vibes.length];

      const isSignature = idx === 0;
      const softness = (idx % 3) + 3;
      const variantId = p.variants?.[0]?.id || "";

      return {
        id: p.id,
        handle: p.handle,
        title: p.title,
        description: p.description || "",
        price: p.price?.amount ? `$${parseFloat(p.price.amount).toFixed(2)}` : "Price Unavailable",
        vibe,
        image: p.image || p.featuredImage?.url || "",
        isSignature,
        softness,
        variantId,
      };
    });
  };

  const products = initialProducts && initialProducts.length > 0
    ? mapShopifyProducts(initialProducts)
    : [];

  const handleAddToCart = async (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    const product = products.find(p => p.id === productId);
    let variantId = product?.variantId || "";
    
    if (!variantId) return;
    
    if (!variantId) return;

    setAddingId(productId);
    try {
      await addItem(variantId, 1);
    } catch (err) {
      console.error(err);
    } finally {
      // Keep added state for 1 second
      setTimeout(() => {
        setAddingId(null);
      }, 1000);
    }
  };

  const filteredProducts = activeMood === 'All Moods'
    ? products
    : products.filter(p => p.vibe.toLowerCase() === activeMood.toLowerCase());

  const moods = ['All Moods', 'Sleepy', 'Energetic', 'Comforting', 'Study Buddy'];

  const moodColors: Record<string, string> = {
    'Sleepy': 'bg-soft-sage',
    'Energetic': 'bg-digital-lavender',
    'Comforting': 'bg-primary',
    'Study Buddy': 'bg-tertiary'
  };

  const moodBadgeColors: Record<string, string> = {
    'Sleepy': 'bg-soft-sage/10 text-soft-sage',
    'Energetic': 'bg-digital-lavender/30 text-primary',
    'Comforting': 'bg-tertiary-container text-tertiary',
    'Study Buddy': 'bg-primary-container text-primary'
  };

  return (
    <div className="min-h-screen bg-background font-body-md text-elegant-charcoal">
      {/* Hero Context */}
      <section className="relative pt-12 pb-8 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1 rounded-full bg-digital-lavender text-primary font-label-lg text-label-lg mb-4">
              New Arrivals
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg leading-tight mb-4">
              Premium Plushies <br />
              <span className="text-soft-sage italic">&amp; Collectibles</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Discover our exclusive collection of the softest, highest-quality penguin companions and gifts.
            </p>
          </div>
          <div className="flex gap-4 pb-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${viewMode === 'grid' ? 'bg-elegant-charcoal text-warm-cream border-elegant-charcoal' : 'border-outline-variant hover:bg-surface-container-highest'}`}
            >
              <span className="material-symbols-outlined">grid_view</span>
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${viewMode === 'list' ? 'bg-elegant-charcoal text-warm-cream border-elegant-charcoal' : 'border-outline-variant hover:bg-surface-container-highest'}`}
            >
              <span className="material-symbols-outlined">filter_list</span>
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Filtering */}
      <section className="sticky top-[72px] z-40 bg-background/90 backdrop-blur-md py-6 border-y border-surface-variant/30 px-margin-mobile md:px-margin-desktop">
        <div className="max-w-container-max-width mx-auto flex items-center gap-4 overflow-x-auto hide-scrollbar pb-2 md:pb-0">
          <span className="font-label-lg text-label-lg text-on-surface-variant whitespace-nowrap">Filter by Vibe:</span>
          {moods.map((mood) => (
            <button
              key={mood}
              onClick={() => setActiveMood(mood)}
              className={`px-6 py-2 rounded-full font-label-lg text-label-lg transition-all whitespace-nowrap flex items-center gap-2 border ${
                activeMood === mood
                  ? 'bg-elegant-charcoal text-warm-cream border-elegant-charcoal'
                  : 'border-outline-variant hover:bg-soft-sage/10'
              }`}
            >
              {mood !== 'All Moods' && (
                <span className={`w-2 h-2 rounded-full ${moodColors[mood] || 'bg-primary'}`}></span>
              )}
              {mood}
            </button>
          ))}
        </div>
      </section>

      {/* Product Grid / List view */}
      <section className="py-12 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            {/* Signature Feature Card (only shown when filtered products includes it or filtering All) */}
            {filteredProducts.some(p => p.isSignature) && (
              (() => {
                const signatureProd = products.find(p => p.isSignature)!;
                if (activeMood !== 'All Moods' && signatureProd.vibe !== activeMood) return null;
                return (
                  <div className="md:col-span-8 group relative overflow-hidden rounded-lg bg-surface-container-low plush-shadow hover:scale-[1.01] hover:-translate-y-1 transition-all duration-500">
                    <Link href={`/products/${signatureProd.handle}`} className="flex flex-col md:flex-row h-full">
                      <div className="flex-1 relative overflow-hidden h-[300px] md:h-auto">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          alt={signatureProd.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          src={signatureProd.image}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-elegant-charcoal/20 to-transparent"></div>
                      </div>
                      <div className="w-full md:w-1/3 p-8 flex flex-col justify-between glass-card border-t md:border-t-0 md:border-l border-white/20">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="material-symbols-outlined text-soft-sage text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                            <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Signature Series</span>
                          </div>
                          <h3 className="font-headline-lg text-headline-lg mb-4 text-elegant-charcoal">{signatureProd.title}</h3>
                          <p className="text-on-surface-variant mb-6 font-body-md text-body-md">{signatureProd.description}</p>
                          <div className="mb-8">
                            <p className="font-label-sm text-label-sm text-on-surface-variant mb-3 uppercase">Softness Scale</p>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((lvl) => (
                                <div key={lvl} className="w-8 h-8 rounded-full bg-digital-lavender flex items-center justify-center plush-shadow">
                                  <span className={`w-4 h-4 rounded-full bg-primary ${lvl <= (signatureProd.softness || 5) ? 'opacity-100' : 'opacity-10'}`}></span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div>
                          <span className="font-headline-md text-headline-md block mb-4">{signatureProd.price}</span>
                          <button 
                            onClick={(e) => handleAddToCart(e, signatureProd.id)}
                            className="w-full py-4 rounded-full bg-digital-lavender text-elegant-charcoal font-label-lg text-label-lg hover:scale-105 transition-all plush-shadow flex items-center justify-center gap-2"
                          >
                            <span className="material-symbols-outlined">shopping_bag</span> 
                            {addingId === signatureProd.id ? 'Adding...' : 'Add to Cart'}
                          </button>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })()
            )}

            {/* Grid for other secondary products */}
            {filteredProducts.length === 0 ? (
              <div className="md:col-span-12 py-20 text-center">
                <p className="font-body-lg text-on-surface-variant text-xl">No products found. Please check your Shopify connection or add products.</p>
              </div>
            ) : (
              <div className={`${filteredProducts.some(p => p.isSignature) && (activeMood === 'All Moods' || activeMood === 'Study Buddy') ? 'md:col-span-4 grid grid-cols-1' : 'md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'} gap-gutter`}>
                {filteredProducts.filter(p => !p.isSignature).map((product) => (
                  <div key={product.id} className="group bg-surface-container overflow-hidden rounded-lg plush-shadow hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500">
                    <Link href={`/products/${product.handle}`}>
                      <div className="relative h-64 overflow-hidden bg-surface-container-high">
                        {product.image ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img 
                            alt={product.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                            src={product.image} 
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-outline-variant/20">
                            <span className="material-symbols-outlined text-4xl text-on-surface-variant">image</span>
                          </div>
                        )}
                        <button 
                          onClick={(e) => handleAddToCart(e, product.id)}
                          className="absolute top-4 right-4 w-10 h-10 rounded-full glass-card flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-115"
                        >
                          <span className="material-symbols-outlined text-primary">shopping_bag</span>
                        </button>
                      </div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-headline-md text-headline-md text-base text-elegant-charcoal">{product.title}</h4>
                          <span className="font-label-lg text-label-lg text-primary">{product.price}</span>
                        </div>
                        <span className={`px-3 py-1 rounded-full font-label-sm text-label-sm inline-block ${moodBadgeColors[product.vibe] || 'bg-soft-sage/10 text-soft-sage'}`}>
                          {product.vibe}
                        </span>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* List View */
          <div className="space-y-8">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-body-lg text-on-surface-variant text-xl">No products found. Please check your Shopify connection or add products.</p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div key={product.id} className="group bg-surface-container-low rounded-lg overflow-hidden plush-shadow hover:-translate-y-1 transition-all duration-300">
                  <Link href={`/products/${product.handle}`} className="flex flex-col md:flex-row items-center">
                    <div className="w-full md:w-64 h-48 relative overflow-hidden bg-surface-container-high">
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
                    </div>
                    <div className="flex-1 p-8 flex flex-col md:flex-row justify-between items-start md:items-center w-full gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-headline-md text-headline-md text-lg text-elegant-charcoal">{product.title}</h3>
                          <span className={`px-3 py-0.5 rounded-full font-label-sm text-label-sm ${moodBadgeColors[product.vibe] || 'bg-soft-sage/10 text-soft-sage'}`}>
                            {product.vibe}
                          </span>
                        </div>
                        <p className="text-on-surface-variant font-body-md text-sm max-w-xl">{product.description}</p>
                      </div>
                      <div className="flex items-center gap-6 self-end md:self-center">
                        <span className="font-headline-md text-headline-md text-primary">{product.price}</span>
                        <button 
                          onClick={(e) => handleAddToCart(e, product.id)}
                          className="px-6 py-3 rounded-full bg-elegant-charcoal text-warm-cream font-label-lg text-label-lg hover:scale-105 transition-all shadow-md"
                        >
                          {addingId === product.id ? 'Adding...' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>
        )}
      </section>


    </div>
  );
}
