"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import TrustBadges from '../TrustBadges';
import { submitNewsletter } from '@/app/actions/newsletter';

const SHOP_LINKS = [
  { label: 'Shop All', href: '/collections/all' },
  { label: 'New In!', href: '/collections/all' },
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
            {/* Column 1: Logo & Social */}
            <div className="lg:col-span-1">
              <Link
                href="/"
                className="flex items-center gap-3 group mb-4"
              >
                <div className="relative w-10 h-10 overflow-hidden rounded-full shadow-sm">
                  <Image 
                    src="/images/gugugaga-logo.png" 
                    alt="Gugu Gaga Logo" 
                    fill 
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <span className="text-2xl md:text-3xl font-bold text-elegant-charcoal group-hover:text-digital-lavender transition-colors" style={{ fontFamily: 'var(--font-fredoka), Fredoka, sans-serif' }}>
                  Gugu Gaga World
                </span>
              </Link>
              <p className="font-body-md text-sm text-elegant-charcoal/70 mb-6 leading-relaxed">
                Premium kawaii plushies, collectibles &amp; gifts. Bringing joy one cuddle at a time.
              </p>
              <div className="flex items-center gap-3">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/your-number"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-[#25D366] group transition-all shadow-sm"
                  aria-label="WhatsApp"
                >
                  <svg className="w-4 h-4 text-elegant-charcoal group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Accordion Columns for Mobile / Grid for Desktop */}
            <div className="lg:col-span-4 flex flex-col md:grid md:grid-cols-4 gap-4 md:gap-8 w-full mt-8 md:mt-0">
              
              {/* SHOP Accordion */}
              <div className="border-b border-elegant-charcoal/10 md:border-none pb-4 md:pb-0">
                <button 
                  onClick={() => setOpenSection(openSection === 'shop' ? null : 'shop')}
                  className="w-full flex justify-between items-center md:cursor-default md:pointer-events-none"
                >
                  <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider">
                    Shop
                  </h4>
                  <span className="material-symbols-outlined text-digital-lavender bg-[#E5E9F4] rounded-full w-6 h-6 flex items-center justify-center text-sm md:hidden">
                    {openSection === 'shop' ? 'remove' : 'add'}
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
              <div className="border-b border-elegant-charcoal/10 md:border-none pb-4 md:pb-0">
                <button 
                  onClick={() => setOpenSection(openSection === 'more' ? null : 'more')}
                  className="w-full flex justify-between items-center md:cursor-default md:pointer-events-none"
                >
                  <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider">
                    More
                  </h4>
                  <span className="material-symbols-outlined text-digital-lavender bg-[#E5E9F4] rounded-full w-6 h-6 flex items-center justify-center text-sm md:hidden">
                    {openSection === 'more' ? 'remove' : 'add'}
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
              <div className="border-b border-elegant-charcoal/10 md:border-none pb-4 md:pb-0">
                <button 
                  onClick={() => setOpenSection(openSection === 'support' ? null : 'support')}
                  className="w-full flex justify-between items-center md:cursor-default md:pointer-events-none"
                >
                  <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider">
                    Support
                  </h4>
                  <span className="material-symbols-outlined text-digital-lavender bg-[#E5E9F4] rounded-full w-6 h-6 flex items-center justify-center text-sm md:hidden">
                    {openSection === 'support' ? 'remove' : 'add'}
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
              <div className="col-span-1 md:col-span-1 mt-8 md:mt-0 border-t border-elegant-charcoal/10 md:border-none pt-8 md:pt-0">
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
                    className="absolute right-1 top-1 bottom-1 w-11 flex items-center justify-center text-[#00A896] hover:text-[#008f80] transition-colors bg-white rounded-full"
                    aria-label="Subscribe"
                  >
                    <span className="material-symbols-outlined text-2xl font-bold">chevron_right</span>
                  </button>
                </form>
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

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/your-number"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  );
}
