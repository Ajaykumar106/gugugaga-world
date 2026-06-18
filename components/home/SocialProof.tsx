"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function SocialProof({ products }: { products?: any[] }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-24 bg-white/50 border-y border-elegant-charcoal/5">
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
        <div className="text-center mb-12">
          <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal mb-4">Our Best Penguin Products</h2>
          <p className="font-body-lg text-elegant-charcoal/80 max-w-2xl mx-auto">Discover our most loved cute Gugugaga penguin items, curated just for you to shop!</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 4).map((p: any, i: number) => {
            const image = p.image || p.featuredImage?.url;
            return (
              <Link 
                key={i} 
                href={`/products/${p.handle}`}
                className="aspect-square bg-surface-container-low rounded-[2rem] overflow-hidden group relative flex items-center justify-center hover:shadow-md transition-all border border-outline-variant/20"
              >
                {image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <span className="text-5xl group-hover:scale-110 transition-transform">🐧</span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 px-2 text-center">
                  <span className="text-sm font-bold text-white line-clamp-2">{p.title}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link 
            href="/collections" 
            className="inline-flex items-center gap-2 text-digital-lavender font-headline-md text-lg hover:opacity-80 transition-opacity"
          >
            Shop All Products
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
