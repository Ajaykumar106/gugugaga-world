"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../CartContext';

export default function ProductNav() {
  const { openCart, itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="docked full-width top-0 sticky z-50 bg-warm-cream/80 backdrop-blur-xl shadow-sm">
        <nav className="flex justify-between items-center w-full px-4 md:px-margin-desktop py-3 md:py-4 max-w-container-max-width mx-auto">
          <div className="flex items-center gap-12">
            <Link className="text-xl md:text-headline-lg font-display-lg text-primary tracking-tight whitespace-nowrap" href="/">
              Gugugaga World
            </Link>
            <div className="hidden md:flex gap-8 items-center">
              <Link className="font-label-lg text-label-lg text-primary border-b-2 border-primary pb-1 hover:text-primary transition-colors duration-300" href="/collections">Plushies</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/collections">Apparel</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/collections">Accessories</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/#vibe">Our Vibe</Link>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-6">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-digital-lavender w-48 text-label-lg font-label-lg focus:outline-none" placeholder="Find comfort..." type="text" />
            </div>
            <div className="flex items-center gap-4">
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
              {/* Mobile Hamburger menu */}
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden flex items-center justify-center p-1"
              >
                <span className="material-symbols-outlined text-elegant-charcoal text-2xl">menu</span>
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Slide-over Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-elegant-charcoal/40 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative flex w-full max-w-xs flex-col bg-warm-cream p-6 shadow-xl transition-transform duration-300 ease-in-out h-full border-r border-primary/10">
            <div className="flex items-center justify-between pb-6 border-b border-primary/10">
              <span className="text-2xl font-display-lg text-primary">Menu</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low hover:bg-surface-container-high text-elegant-charcoal"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>

            {/* Mobile Search */}
            <div className="relative my-6">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input className="w-full bg-surface-container-low border-none rounded-full py-3 pl-10 pr-4 focus:ring-2 focus:ring-digital-lavender text-label-lg font-label-lg focus:outline-none" placeholder="Find comfort..." type="text" />
            </div>

            {/* Mobile links */}
            <div className="flex flex-col mt-4">
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container-low transition-colors py-4 px-2 border-b border-surface-container/50 font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections"
              >
                <span>Plushies</span>
                <span className="material-symbols-outlined text-sm opacity-50 group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
              </Link>
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container-low transition-colors py-4 px-2 border-b border-surface-container/50 font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections"
              >
                <span>Apparel</span>
                <span className="material-symbols-outlined text-sm opacity-50 group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
              </Link>
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container-low transition-colors py-4 px-2 border-b border-surface-container/50 font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections"
              >
                <span>Accessories</span>
                <span className="material-symbols-outlined text-sm opacity-50 group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
              </Link>
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container-low transition-colors py-4 px-2 font-label-lg text-lg text-elegant-charcoal group" 
                href="/#vibe"
              >
                <span>Our Vibe</span>
                <span className="material-symbols-outlined text-sm opacity-50 group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
