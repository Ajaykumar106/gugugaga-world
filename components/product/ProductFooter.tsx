"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import TrustBadges from '../TrustBadges';
import { submitNewsletter } from '@/app/actions/newsletter';

const SHOP_LINKS = [
  { label: 'Shop All', href: '/collections/all' },
  { label: 'New In!', href: '/collections/new' },
];

const MORE_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

const SUPPORT_LINKS = [
  { label: 'Shipping Policy', href: '/policies/shipping' },
  { label: 'Terms of Service', href: '/policies/terms' },
  { label: 'Privacy Policy', href: '/policies/privacy' },
  { label: 'Return & Refund', href: '/policies/refunds' },
];

export default function ProductFooter() {
  const [email, setEmail] = useState('');
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [footerStatus, setFooterStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setFooterStatus('loading');
    try {
      const formData = new FormData();
      formData.append('email', email);
      await submitNewsletter(formData);
      setFooterStatus('success');
      setEmail('');
      setTimeout(() => setFooterStatus('idle'), 4000);
    } catch {
      setFooterStatus('success');
      setEmail('');
      setTimeout(() => setFooterStatus('idle'), 4000);
    }
  };

  return (
    <>
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-8 border-t border-elegant-charcoal/5">
        <TrustBadges />
      </div>
      <footer className="bg-[#FFFDF8] mt-8">
        {/* Main Footer Grid */}
        <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
            {/* Column 1: Logo & Social */}
            <div className="md:col-span-2 lg:col-span-3">
              <Link
                href="/"
                className="flex items-center gap-2.5 group mb-4"
              >
                <div className="relative w-10 h-10 shrink-0 overflow-hidden rounded-full shadow-sm">
                  <Image 
                    src="/images/gugugaga-logo.png" 
                    alt="Gugu Gaga Logo" 
                    fill 
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <span className="text-xl font-bold text-elegant-charcoal whitespace-nowrap group-hover:text-digital-lavender transition-colors" style={{ fontFamily: 'var(--font-fredoka), Fredoka, sans-serif' }}>
                  Gugu Gaga World
                </span>
              </Link>
              <p className="font-body-md text-sm text-elegant-charcoal/70 mb-6 leading-relaxed">
                Premium kawaii plushies, collectibles &amp; gifts. Bringing joy one cuddle at a time.
              </p>
            </div>

            {/* Accordion Columns for Mobile / Grid for Desktop */}
            <div className="md:col-span-2 lg:col-span-9 flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-8 w-full mt-4 md:mt-0">
              
              {/* SHOP Accordion */}
              <div className="md:col-span-3 border-b border-elegant-charcoal/10 md:border-none pb-4 md:pb-0">
                <button 
                  type="button"
                  onClick={() => setOpenSection(openSection === 'shop' ? null : 'shop')}
                  className="w-full flex justify-between items-center md:cursor-default md:pointer-events-none"
                >
                  <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider">
                    Shop
                  </h4>
                  <span className="md:hidden bg-[#E5E9F4] text-digital-lavender rounded-full w-6 h-6 flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm leading-none">
                      {openSection === 'shop' ? 'remove' : 'add'}
                    </span>
                  </span>
                </button>
                <div className={`mt-4 overflow-hidden transition-all duration-300 md:max-h-full md:opacity-100 ${openSection === 'shop' ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <ul className="space-y-3">
                    {SHOP_LINKS.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="font-body-md text-sm text-elegant-charcoal/70 hover:text-digital-lavender transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* MORE Accordion */}
              <div className="md:col-span-3 border-b border-elegant-charcoal/10 md:border-none pb-4 md:pb-0">
                <button 
                  type="button"
                  onClick={() => setOpenSection(openSection === 'more' ? null : 'more')}
                  className="w-full flex justify-between items-center md:cursor-default md:pointer-events-none"
                >
                  <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider">
                    More
                  </h4>
                  <span className="md:hidden bg-[#E5E9F4] text-digital-lavender rounded-full w-6 h-6 flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm leading-none">
                      {openSection === 'more' ? 'remove' : 'add'}
                    </span>
                  </span>
                </button>
                <div className={`mt-4 overflow-hidden transition-all duration-300 md:max-h-full md:opacity-100 ${openSection === 'more' ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <ul className="space-y-3">
                    {MORE_LINKS.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="font-body-md text-sm text-elegant-charcoal/70 hover:text-digital-lavender transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* SUPPORT Accordion */}
              <div className="md:col-span-3 border-b border-elegant-charcoal/10 md:border-none pb-4 md:pb-0">
                <button 
                  type="button"
                  onClick={() => setOpenSection(openSection === 'support' ? null : 'support')}
                  className="w-full flex justify-between items-center md:cursor-default md:pointer-events-none"
                >
                  <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider">
                    Support
                  </h4>
                  <span className="md:hidden bg-[#E5E9F4] text-digital-lavender rounded-full w-6 h-6 flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm leading-none">
                      {openSection === 'support' ? 'remove' : 'add'}
                    </span>
                  </span>
                </button>
                <div className={`mt-4 overflow-hidden transition-all duration-300 md:max-h-full md:opacity-100 ${openSection === 'support' ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                  <ul className="space-y-3">
                    {SUPPORT_LINKS.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="font-body-md text-sm text-elegant-charcoal/70 hover:text-digital-lavender transition-colors">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* NEWSLETTER Section */}
              <div className="md:col-span-3 mt-8 md:mt-0 border-t border-elegant-charcoal/10 md:border-none pt-8 md:pt-0">
                <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider mb-5">
                  Sign Up to Our Newsletter
                </h4>
                <p className="font-body-md text-sm text-elegant-charcoal/60 mb-6 leading-relaxed">
                  Be the first one to know about discounts, offers and events. Unsubscribe whenever you like.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="flex w-full relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Your Email"
                    required
                    className="w-full bg-transparent border-2 border-[#00A896] rounded-full px-5 py-3.5 text-sm font-body-md text-elegant-charcoal placeholder:text-elegant-charcoal/40 outline-none pr-14"
                  />
                  <button
                    type="submit"
                    disabled={footerStatus === 'loading'}
                    className="absolute right-1 top-1 bottom-1 w-11 flex items-center justify-center text-[#00A896] hover:text-[#008f80] transition-colors bg-white rounded-full disabled:opacity-60"
                    aria-label="Subscribe"
                  >
                    {footerStatus === 'loading' ? (
                      <span className="w-4 h-4 border-2 border-[#00A896]/30 border-t-[#00A896] rounded-full animate-spin" />
                    ) : (
                      <span className="material-symbols-outlined text-2xl font-bold">chevron_right</span>
                    )}
                  </button>
                </form>
                {footerStatus === 'success' && (
                  <p role="status" className="mt-3 text-xs font-bold text-[#00A896] animate-fade-in flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    Subscribed! Use code GUGU10 for 10% OFF.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mascot Wrapper */}
        <div className="relative w-full flex justify-center -mb-4 z-10 pointer-events-none">
          <div className="relative w-28 h-20 md:w-32 md:h-24">
            <Image
              src="/images/sleeping_penguin_mascot.png"
              alt="Sleeping Penguin Mascot"
              fill
              unoptimized
              className="object-contain drop-shadow-sm"
              sizes="128px"
            />
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-elegant-charcoal/10 bg-[#FFFDF8] relative z-20">
          <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-6 flex flex-col md:flex-row justify-center items-center gap-3">
            <span className="font-body-md text-xs text-elegant-charcoal/60 text-center">
              © {new Date().getFullYear()} Gugu Gaga World. All rights reserved.
            </span>
          </div>
        </div>
      </footer>

    </>
  );
}
