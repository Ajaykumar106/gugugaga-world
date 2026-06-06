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

  const staticProducts: Product[] = [
    {
      id: "gid://shopify/Product/2",
      handle: "gugu-penguin-noir",
      title: "Gugu Penguin Noir",
      description: "Our flagship emotional companion. Crafted with high-density plush fiber for ultimate squishiness.",
      price: "$85.00",
      vibe: "Study Buddy",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZO7WbAke_3V_j9pyyrXHaMZF8etAgUHTbeU6mkmRcJY7nUYJJZ4-_xjo8AnSafbQM--zZ17PwGA6kMIlFQBfYGVy9B0Kp4xW5WK1W5-eJQl2Aq5oPTWoV5DTt8YtgKA0kNQsgTGefm1wK1BXgNCP2TB49yRTds37gESMwjwwX9ZXgHtZKa2sFAurfVaGXndxnkSy0h_mM6UYSt_3bpFQbgimzX4DOMZStMOnpmdDqNrhja9a9l3i7zA6GDWcX1P3OniXZXFRT9OuY",
      isSignature: true,
      softness: 5,
      variantId: "gid://shopify/ProductVariant/201"
    },
    {
      id: "gid://shopify/Product/3",
      handle: "momo-cloud",
      title: "Momo Cloud",
      description: "A soft, peach-toned plushie character sitting gracefully.",
      price: "$62.00",
      vibe: "Sleepy",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnjupEEVaB6dNb2kMXTTZan4Myp0RRwLra_hsd0Is5qKrMuvm96FKiYOYFGTwEA0rq5ke_X8UHWFwwAQ0mP8AN5KjjicgtVXnxHjznrxDk1w6WaJ5hPzFWKExOIC4POFoRBnUxJJtQP5aSdJ7mWJ0RWNnuRqS7biPoFKNr0U3HdpI7SFCc-LykOlDm2SAoylN45QR3hDSdnEJ2e4PFXr07NRMCySmiTMzKQi130iy06MwiIUB4ggxxKH_iAH7eRMsFIn2R1GwVUUU",
      softness: 4,
      variantId: "gid://shopify/ProductVariant/301"
    },
    {
      id: "gid://shopify/Product/4",
      handle: "key-bundle-xl",
      title: "Key Bundle XL",
      description: "A collection of miniature accessory plushies displayed beautifully.",
      price: "$34.00",
      vibe: "Energetic",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUJDLYbWZ6NAVMkJ2S8BUbdtyRREdLKwpDD87YJEV8Jx8rlsqFe3lWlxHXCKHGJGraTt3o0IHf2hDWTv5Y_Rc8erAY1Z5Qg02EMAgrQlO_nhIftLyXuUh3rwBP8l_3u_qInCm6Lw8zlX3drUrr51ZmPlsrcmruciMk8CwVRI6LEwTQl7t3KrhGBL8mfb9Chq0mu48Okt7szzgLNDunzRGXbGUOYutlU4_sEhsbXhmcrzBAhzPM7j7d87bSox4-JKUNNCLx5Wt6-1k",
      softness: 3,
      variantId: "gid://shopify/ProductVariant/401"
    },
    {
      id: "gid://shopify/Product/5",
      handle: "sage-forest-friend",
      title: "Sage Forest Friend",
      description: "A lifestyle product companion. Comforting presence in soft sage.",
      price: "$74.00",
      vibe: "Comforting",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_NVcAx9fVjJJGIeNI4PzNcdiHvBj6bOrc00DOMnfsewH_w9NFJLtg3H4gJfJdI5gW_q9k--TmA15J0_BdWEiSkj8x3ujbXb-NrCMo9oF0ABIqSbLiiqC7w1-0eNxUC4G-4CmYRJdJSvs-1n93ShRuJYjQW7Ki0LQB07FZjD88p5kScWwDyYNNnRdYX42sWKiMomJr-bjVN8XhLQrLO-Ho5BHVlVllzhwSnkN8RH3xfbudFf5rDKKSWUq9D1vPh-ZqAV5KUZ1WlxQ",
      softness: 4,
      variantId: "gid://shopify/ProductVariant/501"
    }
  ];

  const mapShopifyProducts = (items: any[]) => {
    return items.map((p, idx) => {
      const vibes = ['Sleepy', 'Energetic', 'Comforting', 'Study Buddy'];
      const vibe = p.productType && vibes.includes(p.productType)
        ? p.productType
        : vibes[idx % vibes.length];

      const isSignature = idx === 0;
      const softness = (idx % 3) + 3;
      const priceText = p.price?.amount 
        ? `$${parseFloat(p.price.amount).toFixed(2)}` 
        : "$89.00";
      const variantId = p.variants?.[0]?.id || "";

      return {
        id: p.id,
        handle: p.handle,
        title: p.title,
        description: p.description || "",
        price: priceText,
        vibe,
        image: p.featuredImage?.url || "https://lh3.googleusercontent.com/aida-public/AB6AXuDRKmzH5YZ1Z0b-JUfsWqjmhxmB_VgAsLVpBNYmr-lCXf-yONDmN7xZxusOlsWwu0BjMJe48e_r9s9CiEbrV77U5sV6maRwNXfGWhbn-caMC--MxAOM3r6EjIfeSx-GFEOBTh4WH_IILRcuRL4_hiycosk-m8zP1hWHyOjqOKEaORg3DkW4MvkqrTqKH_R6jTIPqcDXMO3blkokPo5qWkfnG9op4OLF8Sj7TJ0TJ6mr_GYJcqneifC-7L651KeTGoJWNMHZsIey1PU",
        isSignature,
        softness,
        variantId,
      };
    });
  };

  const products = initialProducts && initialProducts.length > 0
    ? mapShopifyProducts(initialProducts)
    : staticProducts;

  const handleAddToCart = async (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    const product = products.find(p => p.id === productId);
    let variantId = product?.variantId || "";
    
    if (!variantId) {
      if (productId === "gid://shopify/Product/2") variantId = "gid://shopify/ProductVariant/201";
      else if (productId === "gid://shopify/Product/3") variantId = "gid://shopify/ProductVariant/301";
      else if (productId === "gid://shopify/Product/4") variantId = "gid://shopify/ProductVariant/401";
      else if (productId === "gid://shopify/Product/5") variantId = "gid://shopify/ProductVariant/501";
    }
    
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
              Curated Comfort for <br />
              <span className="text-soft-sage italic">Intentional Living</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Emotional assets designed as premium home decor. Find the &quot;vibe&quot; that resonates with your sanctuary today.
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
                            {addingId === signatureProd.id ? 'Adding...' : 'Add to Sanctuary'}
                          </button>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })()
            )}

            {/* Grid for other secondary products */}
            <div className={`${filteredProducts.some(p => p.isSignature) && (activeMood === 'All Moods' || activeMood === 'Study Buddy') ? 'md:col-span-4 grid grid-cols-1' : 'md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'} gap-gutter`}>
              {filteredProducts.filter(p => !p.isSignature).map((product) => (
                <div key={product.id} className="group bg-surface-container overflow-hidden rounded-lg plush-shadow hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500">
                  <Link href={`/products/${product.handle}`}>
                    <div className="relative h-64 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        alt={product.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        src={product.image} 
                      />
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

            {/* Row 2 lifestyle grid item - matches zip design */}
            {activeMood === 'All Moods' && (
              <>
                <div className="md:col-span-4 group bg-surface-container overflow-hidden rounded-lg plush-shadow hover:scale-[1.02] hover:-translate-y-1 transition-all duration-500">
                  <div className="relative h-96 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      alt="Lifestyle Friends" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_NVcAx9fVjJJGIeNI4PzNcdiHvBj6bOrc00DOMnfsewH_w9NFJLtg3H4gJfJdI5gW_q9k--TmA15J0_BdWEiSkj8x3ujbXb-NrCMo9oF0ABIqSbLiiqC7w1-0eNxUC4G-4CmYRJdJSvs-1n93ShRuJYjQW7Ki0LQB07FZjD88p5kScWwDyYNNnRdYX42sWKiMomJr-bjVN8XhLQrLO-Ho5BHVlVllzhwSnkN8RH3xfbudFf5rDKKSWUq9D1vPh-ZqAV5KUZ1WlxQ" 
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="font-headline-md text-headline-md text-base mb-1 text-elegant-charcoal">Sage Forest Friend</h4>
                    <div className="flex justify-between items-center">
                      <span className="font-label-lg text-label-lg text-primary">$74.00</span>
                      <span className="px-3 py-1 rounded-full bg-tertiary-container text-tertiary font-label-sm text-label-sm">Comforting</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-8 group bg-surface-container overflow-hidden rounded-lg plush-shadow transition-all duration-500 relative">
                  <div className="relative h-96 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      alt="Tactile Zoom texture" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5PRK6UfykH2TWEfBSyHhF1RzLo7nfmbpmscfPKSu5bnmLLfk89FBwW_a3tUAyBnP8CaXQfaoV9dHLZ6wCrMDVsgbftlTGGccwrKtGff7nXi2FWZfpbfG4nU5WJ9k79qDmxNwcBPTEkd9YafkgBu3onKhL--1F3HzntcLVhQKbW5k56rQjVZ8m0Cgx7PxvUs66HzZbrRczYcyEWYlr8yPKHGVGPg9H8jDNqZBCIOdFmwTZpjSqQWEz-rSaBgVZ3gXJYjC7g-5RLeE" 
                    />
                    <div className="absolute inset-0 bg-elegant-charcoal/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-sm">
                      <div className="text-center text-warm-cream">
                        <span className="material-symbols-outlined text-4xl mb-2">zoom_in</span>
                        <p className="font-display-lg text-headline-lg">Tactile Texture</p>
                        <p className="font-body-md">Zero-shed high-density plush</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          /* List View */
          <div className="space-y-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group bg-surface-container-low rounded-lg overflow-hidden plush-shadow hover:-translate-y-1 transition-all duration-300">
                <Link href={`/products/${product.handle}`} className="flex flex-col md:flex-row items-center">
                  <div className="w-full md:w-64 h-48 relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      alt={product.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      src={product.image} 
                    />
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
                        {addingId === product.id ? 'Adding...' : 'Add to Sanctuary'}
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* The Softness Scale Informational Section */}
      <section className="bg-surface-container-low py-section-gap max-md:py-12">
        <div className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-display-lg text-display-lg mb-6 max-md:text-display-lg-mobile">The Science of <br /><span className="className-primary text-primary">Emotional Comfort</span></h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">Every Gugugaga companion is graded on our proprietary Softness Scale. From &apos;Firm Support&apos; to &apos;Cloud Squish&apos;, find the exact density your sanctuary needs.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-6 p-6 rounded-lg glass-card border border-white/50">
                <span className="w-12 h-12 rounded-full bg-soft-sage flex items-center justify-center text-warm-cream font-bold">1</span>
                <div>
                  <h4 className="font-headline-md text-base mb-1">Architectural Form</h4>
                  <p className="font-body-md text-sm text-on-surface-variant">Sturdy and defined, perfect for shelf display and decorative presence.</p>
                </div>
              </div>
              <div className="flex items-center gap-6 p-6 rounded-lg glass-card border border-white/50">
                <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-warm-cream font-bold">5</span>
                <div>
                  <h4 className="font-headline-md text-base mb-1">Zero-Gravity Squish</h4>
                  <p className="font-body-md text-sm text-on-surface-variant">Our softest fill ever. Designed for maximum emotional decompression.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 relative">
            <div className="aspect-square rounded-full bg-digital-lavender/30 absolute -top-12 -right-12 w-full h-full -z-10 animate-pulse"></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              alt="Softness scales designer workbench" 
              className="rounded-lg plush-shadow object-cover w-full h-full relative z-10" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDt2ZIxhORoIbwLenBom-2lO6aN89mW4SX-36nQdGoHSVHyqFGXjhZ9oHro20mNHqMOexTL_dBEc7a8gQ2qX4Kg1c9sUAUidodEuCDT_oxw8eSNlk1xKV1mh4NJGzhOr58WeZvs8PZDLiJy_tor4eniLeOTfKMNX0zd2Dn8HPTzlPVw96e94-jBA6qJRJEoS3Ofm05U4hijXZn1YXT1cd3zJrgRCoeX3jaExh5ZX7Liwt8odlBVTpEO4QRRwT76Hr1Rrlk-8s7lfGM"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
