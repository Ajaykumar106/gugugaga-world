"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../CartContext';
import { useCurrency, CurrencyCode } from '../CurrencyContext';
import { SearchIcon, FavoriteIcon, ShoppingBagIcon, MenuIcon, CloseIcon, ArrowForwardIosIcon } from '../Icons';

export default function ProductNav() {
  const router = useRouter();
  const { openCart, itemCount } = useCart();
  const { currency, setCurrency } = useCurrency();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlistCount, setWishlistCount] = useState(0);

  React.useEffect(() => {
    const count = parseInt(localStorage.getItem('gugugaga_wishlist_count') || '0', 10);
    setWishlistCount(count);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/collections?q=${encodeURIComponent(searchQuery)}`);
      setMobileMenuOpen(false);
    }
  };

  const handleWishlistClick = () => {
    const newCount = wishlistCount + 1;
    setWishlistCount(newCount);
    localStorage.setItem('gugugaga_wishlist_count', newCount.toString());
  };

  return (
    <>
      <header className="docked full-width top-0 sticky z-50 bg-warm-cream/80 backdrop-blur-xl shadow-sm">
        <nav className="flex justify-between items-center w-full px-4 md:px-margin-desktop py-3 md:py-4 max-w-container-max-width mx-auto">
          <div className="flex items-center gap-2 md:gap-12 flex-shrink-0">
            {/* Mobile Hamburger menu (Left Side) */}
            <button 
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden flex items-center justify-center min-w-[44px] min-h-[44px] hover:bg-surface-container-low rounded-full transition-colors"
              aria-label="Open menu"
            >
              <MenuIcon className="w-7 h-7 text-elegant-charcoal" />
            </button>
            <Link className="text-lg md:text-3xl font-display-lg text-elegant-charcoal tracking-tight font-bold whitespace-nowrap px-2" href="/">
              Gugugaga World
            </Link>
            <div className="hidden md:flex gap-8 items-center">
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-black transition-colors duration-300" href="/collections">All Products</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-black transition-colors duration-300" href="/collections?category=Plushies">Plushies</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-black transition-colors duration-300" href="/collections?category=Keychains">Keychains</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-black transition-colors duration-300" href="/collections?category=Apparel">Apparel</Link>
              <Link className="font-label-lg text-label-lg text-elegant-charcoal hover:text-black transition-colors duration-300" href="/about">About</Link>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-6 flex-shrink-0">
            {/* Currency Switcher (Desktop) */}
            <div className="hidden sm:block relative">
              <select 
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="appearance-none bg-surface-container-low border-none rounded-full py-1 pl-3 pr-8 text-label-sm font-label-sm focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer text-elegant-charcoal hover:bg-surface-container-high transition-colors"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
                <option value="CAD">CAD (C$)</option>
                <option value="AUD">AUD (A$)</option>
                <option value="INR">INR (₹)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-elegant-charcoal opacity-50">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>

            <form onSubmit={handleSearch} className="relative hidden sm:block">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-digital-lavender w-48 text-label-lg font-label-lg focus:outline-none" 
                placeholder="Find comfort..." 
                type="text" 
              />
            </form>
            <div className="flex items-center gap-1">
              <button onClick={handleWishlistClick} className="relative min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-primary transition-colors">
                <FavoriteIcon className={`w-6 h-6 transition-colors ${wishlistCount > 0 ? 'text-primary' : 'text-elegant-charcoal'}`} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {wishlistCount}
                  </span>
                )}
              </button>
              <button 
                onClick={openCart}
                className="relative min-w-[44px] min-h-[44px] flex items-center justify-center hover:text-primary transition-colors"
              >
                <ShoppingBagIcon className="w-6 h-6 text-elegant-charcoal" />
                {itemCount > 0 && (
                  <span className="absolute top-1 right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {itemCount}
                  </span>
                )}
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
              <h3 className="font-display-lg text-xl text-elegant-charcoal mb-2">Shop Our Collections</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Premium dropshipping products, carefully curated for you.
              </p>
            </div>

            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="relative px-6 py-4">
              <SearchIcon className="absolute left-9 top-1/2 -translate-y-1/2 w-5 h-5 text-outline" />
              <input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-full py-3 pl-12 pr-4 focus:ring-2 focus:ring-digital-lavender text-label-lg font-label-lg focus:outline-none shadow-inner" 
                placeholder="Search products..." 
                type="text" 
              />
            </form>

            {/* Mobile links */}
            <div className="flex flex-col px-4 pb-8 gap-1">
              <span className="text-xs font-bold uppercase tracking-widest text-outline px-4 mt-4 mb-2">Shop Categories</span>
              
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections"
              >
                <div className="flex items-center gap-3">
                  <span>All Products</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections?category=Plushies"
              >
                <div className="flex items-center gap-3">
                  <span>Plushies</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>
              
              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections?category=Keychains"
              >
                <div className="flex items-center gap-3">
                  <span>Keychains</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/collections?category=Apparel"
              >
                <div className="flex items-center gap-3">
                  <span>Apparel</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>

              <span className="text-xs font-bold uppercase tracking-widest text-outline px-4 mt-6 mb-2">About Us</span>

              <Link 
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between hover:bg-surface-container transition-colors py-4 px-4 rounded-xl font-label-lg text-lg text-elegant-charcoal group" 
                href="/about"
              >
                <div className="flex items-center gap-3">
                  <span>About Us</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 opacity-50 group-hover:translate-x-1 transition-transform" />
              </Link>
              <span className="text-xs font-bold uppercase tracking-widest text-outline px-4 mt-6 mb-2">Preferences</span>
              
              <div className="px-4 mb-4">
                <select 
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="w-full appearance-none bg-surface-container border border-outline-variant/30 rounded-xl py-3 pl-4 pr-8 text-label-lg font-label-lg focus:outline-none focus:ring-2 focus:ring-primary text-elegant-charcoal"
                >
                  <option value="USD">🇺🇸 USD ($)</option>
                  <option value="EUR">🇪🇺 EUR (€)</option>
                  <option value="GBP">🇬🇧 GBP (£)</option>
                  <option value="CAD">🇨🇦 CAD (C$)</option>
                  <option value="AUD">🇦🇺 AUD (A$)</option>
                  <option value="INR">🇮🇳 INR (₹)</option>
                </select>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
