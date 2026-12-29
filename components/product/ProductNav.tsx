"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useCart } from '../CartContext';
import { useCurrency, CurrencyCode } from '../CurrencyContext';
import {
  SearchIcon,
  ShoppingBagIcon,
  MenuIcon,
  CloseIcon,
  ArrowForwardIosIcon,
  FavoriteIcon,
  YouTubeIcon,
  DiscordIcon,
  CoffeeIcon,
} from '../Icons';

const UserIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
  </svg>
);

const NAV_LINKS = [
  { label: 'PLUSHIES', href: '/collections?category=Plushies' },
  { label: 'TRENDING', href: '/collections?sort=best-selling' },
  { label: 'KAWAII', href: '/collections?category=Kawaii' },
  { label: 'NEW IN', href: '/collections?sort=newest' },
  { label: 'TRACK ORDER', href: '/track-order' },
  { label: 'ABOUT', href: '/about' },
];

export default function ProductNav() {
  const storeDomain =
    process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
    'hnx15w-m0.myshopify.com';
  const accountUrl = `https://${storeDomain}/account/login`;

  const router = useRouter();
  const { openCart, itemCount } = useCart();
  const { currency, setCurrency } = useCurrency();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [drawerSearch, setDrawerSearch] = useState('');

  const handleDrawerSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = drawerSearch.trim();
    setMobileMenuOpen(false);
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : '/search');
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all">
        {/* Desktop Navigation (Unchanged Layout, Search Opens /search Page) */}
        <nav className="hidden lg:flex max-w-[1600px] mx-auto h-[72px] items-center justify-between gap-4 xl:gap-8 px-4 xl:px-10">
          {/* Left — Logo */}
          <div className="shrink-0 flex items-center">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-10 h-10 shrink-0 overflow-hidden rounded-full border-2 border-[#00A896]/25 group-hover:border-[#00A896] transition-colors shadow-sm">
                <Image
                  src="/images/gugugaga-butterfly-logo.png"
                  alt="Gugu Gaga World Logo"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                  sizes="40px"
                />
              </div>
              <span className="font-chibi text-xl xl:text-[26px] text-elegant-charcoal tracking-normal whitespace-nowrap group-hover:text-[#00A896] transition-colors leading-none pt-0.5">
                Gugu Gaga World
              </span>
            </Link>
          </div>

          {/* Center — Nav Links */}
          <div className="flex-1 min-w-0 flex justify-center items-center gap-4 xl:gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative font-bubble text-[13px] xl:text-[14px] font-semibold tracking-[0.06em] text-gray-800 hover:text-[#00A896] transition-colors duration-200 uppercase py-1 group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00A896] transition-[width] duration-300 group-hover:w-full rounded-full" />
              </Link>
            ))}
          </div>

          {/* Right — Search Page Link, Currency & Icons */}
          <div className="shrink-0 flex items-center gap-2 xl:gap-3">
            <Link
              href="/search"
              className="flex items-center gap-1.5 px-3.5 xl:px-4 py-2 rounded-full bg-gray-100 hover:bg-[#00A896]/10 text-gray-700 hover:text-[#00A896] transition-colors font-bubble font-semibold text-xs tracking-wider uppercase"
              aria-label="Search products"
            >
              <SearchIcon className="w-4 h-4 xl:w-5 xl:h-5" />
              <span className="hidden xl:inline">SEARCH</span>
            </Link>

            <select
              aria-label="Select currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-gray-100 hover:bg-[#00A896]/10 text-gray-800 font-bubble text-xs font-semibold rounded-full px-2.5 py-2 outline-none cursor-pointer transition-colors"
            >
              <option value="USD">USD $</option>
              <option value="EUR">EUR €</option>
              <option value="GBP">GBP £</option>
              <option value="CAD">CAD C$</option>
              <option value="AUD">AUD A$</option>
              <option value="INR">INR ₹</option>
              <option value="IDR">IDR Rp</option>
              <option value="BRL">BRL R$</option>
            </select>

            <Link
              href="/wishlist"
              className="relative w-9 h-9 xl:w-10 xl:h-10 flex items-center justify-center rounded-full hover:bg-red-50 text-gray-700 hover:text-red-500 transition-colors"
              aria-label="Wishlist"
            >
              <FavoriteIcon className="w-5 h-5" />
            </Link>

            <Link
              href={accountUrl}
              className="relative w-9 h-9 xl:w-10 xl:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-700 hover:text-[#00A896] transition-colors"
              aria-label="Account"
            >
              <UserIcon className="w-5 h-5" />
            </Link>

            <button
              onClick={openCart}
              className="relative w-9 h-9 xl:w-10 xl:h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-700 hover:text-[#00A896] transition-colors"
              aria-label="Cart"
            >
              <ShoppingBagIcon className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 bg-[#00A896] text-white text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center font-extrabold shadow-sm animate-pop-in">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation — Full "Gugu Gaga World" Title (No Truncation, Search Lives Inside Menu) */}
        <nav className="flex lg:hidden items-center justify-between w-full px-3 py-2.5 gap-1">
          {/* Left — Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="shrink-0 flex items-center justify-center w-9 h-9 -ml-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Open menu"
          >
            <MenuIcon className="w-6 h-6 text-elegant-charcoal" />
          </button>

          {/* Center — Full Brand Logo + Full Name (No "..." Ellipsis) */}
          <Link
            href="/"
            className="flex items-center justify-center gap-1.5 sm:gap-2 flex-1 min-w-0"
          >
            <div className="relative w-7 h-7 sm:w-8 sm:h-8 shrink-0 overflow-hidden rounded-full border border-[#00A896]/30 shadow-sm">
              <Image
                src="/images/gugugaga-butterfly-logo.png"
                alt="Gugu Gaga World Logo"
                fill
                className="object-cover"
                sizes="32px"
              />
            </div>
            <span className="font-chibi text-[16.5px] min-[375px]:text-[18px] sm:text-xl text-elegant-charcoal tracking-normal whitespace-nowrap leading-none pt-0.5">
              Gugu Gaga World
            </span>
          </Link>

          {/* Right — Wishlist & Cart */}
          <div className="shrink-0 flex items-center gap-0.5">
            <Link
              href="/wishlist"
              className="flex items-center justify-center w-9 h-9 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Wishlist"
            >
              <FavoriteIcon className="w-5 h-5 text-elegant-charcoal" />
            </Link>
            <button
              onClick={openCart}
              className="relative flex items-center justify-center w-9 h-9 -mr-1 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Cart"
            >
              <ShoppingBagIcon className="w-5 h-5 text-elegant-charcoal" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 bg-digital-lavender text-white text-[10px] min-w-[17px] h-[17px] rounded-full flex items-center justify-center font-bold leading-none">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer — slides from left */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative flex flex-col w-[85vw] max-w-[380px] bg-white h-full shadow-2xl overflow-y-auto animate-slide-in-left">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2.5 font-chibi text-xl text-elegant-charcoal"
              >
                <div className="relative w-8 h-8 shrink-0 overflow-hidden rounded-full border border-[#00A896]/30">
                  <Image
                    src="/images/gugugaga-butterfly-logo.png"
                    alt="Gugu Gaga World Logo"
                    fill
                    className="object-cover"
                    sizes="32px"
                  />
                </div>
                <span className="pt-0.5 whitespace-nowrap">Gugu Gaga World</span>
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="Close menu"
              >
                <CloseIcon className="w-5 h-5 text-elegant-charcoal" />
              </button>
            </div>

            {/* Working Search Input Form inside Mobile Menu */}
            <div className="px-5 py-4">
              <form onSubmit={handleDrawerSearchSubmit} className="relative flex items-center">
                <SearchIcon className="absolute left-3.5 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  type="search"
                  value={drawerSearch}
                  onChange={(e) => setDrawerSearch(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-gray-50 border border-gray-200 focus:border-[#00A896] rounded-full py-3 pl-11 pr-16 text-sm text-elegant-charcoal outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 px-3 py-1.5 rounded-full bg-[#00A896] text-white font-bubble text-[11px] uppercase tracking-wider"
                >
                  Go
                </button>
              </form>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col px-3 pb-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 px-3 mb-2">
                Shop
              </span>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  onClick={() => setMobileMenuOpen(false)}
                  href={link.href}
                  className="flex items-center justify-between py-3.5 px-3 rounded-xl text-elegant-charcoal hover:bg-gray-50 transition-colors group"
                >
                  <span className="font-bubble text-[15px] font-semibold tracking-wide">
                    {link.label}
                  </span>
                  <ArrowForwardIosIcon className="w-4 h-4 text-gray-300 group-hover:text-digital-lavender group-hover:translate-x-0.5 transition-all" />
                </Link>
              ))}
              <Link
                onClick={() => setMobileMenuOpen(false)}
                href="/search"
                className="flex items-center justify-between py-3.5 px-3 rounded-xl text-elegant-charcoal hover:bg-gray-50 transition-colors group"
              >
                <span className="font-bubble text-[15px] font-semibold tracking-wide">
                  SEARCH PRODUCTS
                </span>
                <ArrowForwardIosIcon className="w-4 h-4 text-gray-300 group-hover:text-digital-lavender group-hover:translate-x-0.5 transition-all" />
              </Link>
            </div>

            <div className="mx-5 border-t border-gray-100" />

            {/* Extra Links */}
            <div className="flex flex-col px-3 py-4">
              <Link
                onClick={() => setMobileMenuOpen(false)}
                href={accountUrl}
                className="flex items-center justify-between py-3.5 px-3 rounded-xl text-elegant-charcoal hover:bg-gray-50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <UserIcon className="w-5 h-5 text-gray-500" />
                  <span className="text-[15px] font-semibold tracking-wide">Account</span>
                </div>
                <ArrowForwardIosIcon className="w-4 h-4 text-gray-300 group-hover:text-digital-lavender group-hover:translate-x-0.5 transition-all" />
              </Link>

              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator
                      .share({ title: 'Gugu Gaga World', url: window.location.origin })
                      .catch(() => {});
                  } else {
                    navigator.clipboard?.writeText(window.location.origin).catch(() => {});
                  }
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between py-3.5 px-3 rounded-xl text-elegant-charcoal hover:bg-gray-50 transition-colors group w-full text-left"
              >
                <span className="text-[15px] font-semibold tracking-wide">Share Website</span>
                <span className="text-gray-400 text-lg">↗</span>
              </button>
            </div>

            <div className="mx-5 border-t border-gray-100" />

            {/* Official Community Links */}
            <div className="px-5 py-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2.5 block">
                Gugu Gaga Community
              </span>
              <div className="flex flex-col gap-2">
                <a
                  href="https://www.youtube.com/@GuguGagaCN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-red-50/70 hover:bg-red-50 text-elegant-charcoal text-xs font-bold transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4 text-red-600 shrink-0" />
                  <span>YouTube @GuguGagaCN</span>
                </a>
                <a
                  href="https://discord.gg/aWvTmu3hyW"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#5865F2]/10 hover:bg-[#5865F2]/15 text-elegant-charcoal text-xs font-bold transition-colors"
                >
                  <DiscordIcon className="w-4 h-4 text-[#5865F2] shrink-0" />
                  <span>Official Discord Server</span>
                </a>
                <a
                  href="https://buymeacoffee.com/gugugagacn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#FFDD00]/30 hover:bg-[#FFDD00]/50 text-elegant-charcoal text-xs font-bold transition-colors"
                >
                  <CoffeeIcon className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Buy Me a Coffee</span>
                </a>
              </div>
            </div>

            <div className="mx-5 border-t border-gray-100" />

            {/* Currency Selector */}
            <div className="px-5 py-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-2 block">
                Currency
              </span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="w-full appearance-none bg-gray-50 border border-gray-200 rounded-xl py-3 pl-4 pr-8 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-digital-lavender text-elegant-charcoal"
              >
                <option value="USD">🇺🇸 USD ($)</option>
                <option value="EUR">🇪🇺 EUR (€)</option>
                <option value="GBP">🇬🇧 GBP (£)</option>
                <option value="CAD">🇨🇦 CAD (C$)</option>
                <option value="AUD">🇦🇺 AUD (A$)</option>
                <option value="INR">🇮🇳 INR (₹)</option>
                <option value="IDR">🇮🇩 IDR (Rp)</option>
                <option value="BRL">🇧🇷 BRL (R$)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideInLeft {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in-left {
          animation: slideInLeft 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
