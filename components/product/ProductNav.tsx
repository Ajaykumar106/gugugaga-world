"use client";

import React from 'react';
import Link from 'next/link';
import { useCart } from '../CartContext';

export default function ProductNav() {
  const { openCart, itemCount } = useCart();
  return (
    <header className="docked full-width top-0 sticky z-50 bg-warm-cream/80 backdrop-blur-xl shadow-sm">
      <nav className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max-width mx-auto max-md:px-margin-mobile">
        <div className="flex items-center gap-12">
          <Link className="text-headline-lg font-display-lg text-primary" href="/">Gugugaga</Link>
          <div className="hidden md:flex gap-8 items-center">
            <Link className="font-label-lg text-label-lg text-primary border-b-2 border-primary pb-1 hover:text-primary transition-colors duration-300" href="/collections">Plushies</Link>
            <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/collections">Apparel</Link>
            <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/collections">Accessories</Link>
            <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/#vibe">Our Vibe</Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="relative hidden sm:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-digital-lavender w-48 text-label-lg font-label-lg focus:outline-none" placeholder="Find comfort..." type="text" />
          </div>
          <div className="flex gap-4">
            <button className="scale-105 transition-transform duration-200 hover:text-primary">
              <span className="material-symbols-outlined text-elegant-charcoal">favorite</span>
            </button>
            <button 
              onClick={openCart}
              className="relative scale-105 transition-transform duration-200 hover:text-primary"
            >
              <span className="material-symbols-outlined text-elegant-charcoal">shopping_bag</span>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-digital-lavender text-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
