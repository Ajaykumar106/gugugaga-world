"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../CartContext';
import { SearchIcon, FavoriteIcon, ShoppingBagIcon, MenuIcon, CloseIcon, ArrowForwardIosIcon } from '../Icons';

export default function ProductNav() {
  const { openCart, itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="docked full-width top-0 sticky z-50 bg-warm-cream/80 backdrop-blur-xl shadow-sm">
        <nav className="flex justify-between items-center w-full px-4 md:px-margin-desktop py-3 md:py-4 max-w-container-max-width mx-auto">
          <div className="flex items-center gap-2 md:gap-12 flex-shrink-0">
            <Link className="text-lg md:text-3xl font-display-lg text-primary tracking-tight whitespace-nowrap" href="/">
              Gugugaga World
            </Link>
            <div className="hidden md:flex gap-8 items-center">
              <Link className="font-label-lg text-label-lg text-primary border-b-2 border-primary pb-1 hover:text-primary transition-colors duration-300" href="/collections">Plushies</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/collections">Apparel</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/collections">Accessories</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="/#vibe">Our Vibe</Link>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-6 flex-shrink-0">
            <div className="relative hidden sm:block">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-digital-lavender w-48 text-label-lg font-label-lg focus:outline-none" placeholder="Find comfort..." type="text" />
            </div>
            <div className="flex items-center gap-3">
              <button className="scale-105 transition-transform duration-200 hover:text-primary">
                <FavoriteIcon className="w-6 h-6 text-elegant-charcoal" />
              </button>
              <button 
                onClick={openCart}
                className="relative scale-105 transition-transform duration-200 hover:text-primary"
              >
                <ShoppingBagIcon className="w-6 h-6 text-elegant-charcoal" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-digital-lavender text-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {itemCount}
                  </span>
                )}
              </button>
              {/* Mobile Hamburger menu */}
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden flex items-center justify-center p-1 hover:bg-surface-container-low rounded-full transition-colors"
              >
                <MenuIcon className="w-7 h-7 text-elegant-charcoal" />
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
          <div className="relative flex w-[85vw] max-w-[400px] flex-col bg-warm-cream shadow-2xl transition-transform duration-300 ease-in-out h-full border-r border-primary/10 overflow-y-auto">
            
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-primary/10 bg-surface-container-low">
              <span className="text-xl font-display-lg text-primary">Menu</span>
              <button 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-sm hover:shadow-md hover:scale-105 transition-all text-elegant-charcoal"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Value Proposition */}
            <div className="p-6 bg-gradient-to-b from-surface-container-low to-transparent border-b border-surface-container">
              <h3 className="font-display-lg text-xl text-elegant-charcoal mb-2">Premium Plushies & Decor</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Your digital sanctuary of softness. We craft high-fidelity, ultra-soft emotional assets for intentional living.
              </p>
            </div>

            {/* Mobile Search */}
            <div className="relative px-6 py-4">
              <SearchIcon className="absolute left-9 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input className="w-full bg-surface-container-low border border-outline-variant/30 rounded-full py-3 pl-12 pr-4 focus:ring-2 focus:ring-digital-lavender text-label-lg font-label-lg focus:outline-none shadow-inner" placeholder="Search products..." type="text" />
            </div>

            {/* Mobile links */}
            <div className="flex flex-col px-4 pb-8 gap-1">
              <span className="text-xs font-bold uppercase tracking-widest text-outline px-4 mt-4 mb-2">Shop Categories</span>
              
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-soft-sage/20 flex items-center justify-center text-soft-sage">🧸</span>
                  <span>Signature Plushies</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-digital-lavender/40 flex items-center justify-center text-primary">👕</span>
                  <span>Apparel & Wearables</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-primary">✨</span>
                  <span>Accessories</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>

              <span className="text-xs font-bold uppercase tracking-widest text-outline px-4 mt-6 mb-2">About Us</span>

              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/#vibe"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-tertiary-container flex items-center justify-center text-tertiary">☁️</span>
                  <span>Our Vibe & Quality</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
