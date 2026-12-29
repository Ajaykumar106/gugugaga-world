"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import TrustBadges from '../TrustBadges';
import { submitNewsletter } from '@/app/actions/newsletter';
import {
  ChevronRightIcon,
  CheckIcon,
  YouTubeIcon,
  DiscordIcon,
  CoffeeIcon,
} from '../Icons';

const SHOP_LINKS = [
  { label: 'Shop All', href: '/collections/all' },
  { label: 'Plushies', href: '/collections?category=Plushies' },
  { label: 'New In!', href: '/collections/new' },
  { label: 'Search Store', href: '/search' },
];

const MORE_LINKS = [
  { label: 'About Gugu Gaga', href: '/about' },
  { label: 'Blog & Care Guides', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Track Order', href: '/track-order' },
  { label: 'Contact', href: '/contact' },
];

const SUPPORT_LINKS = [
  { label: 'Shipping Policy', href: '/policies/shipping' },
  { label: 'Return & Refund', href: '/policies/refunds' },
  { label: 'Privacy Policy', href: '/policies/privacy' },
  { label: 'Terms of Service', href: '/policies/terms' },
];

export default function ProductFooter() {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [footerStatus, setFooterStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [footerMsg, setFooterMsg] = useState('');

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setFooterStatus('loading');
    setFooterMsg('');
    try {
      const formData = new FormData();
      formData.append('email', email.trim());
      formData.append('website', honeypot);
      const result = await submitNewsletter(formData);
      if (result.error) {
        setFooterStatus('error');
        setFooterMsg(result.error);
        return;
      }
      setFooterStatus('success');
      setEmail('');
      if (result.firstTime && result.couponCode) {
        setFooterMsg(`Welcome! Your one-time 10% code: ${result.couponCode}`);
      } else {
        setFooterMsg(
          result.message || 'Already subscribed! Your one-time 10% code was sent on first signup.'
        );
      }
    } catch {
      setFooterStatus('error');
      setFooterMsg('Could not subscribe right now. Please try again.');
    }
  };

  return (
    <>
      <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-8 border-t border-elegant-charcoal/5">
        <TrustBadges />
      </div>
      <footer className="bg-[#FFFDF8] mt-8">
        <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
            {/* Column 1: Logo & Official Community Channels */}
            <div className="md:col-span-2 lg:col-span-3">
              <Link href="/" className="flex items-center gap-2.5 group mb-4">
                <div className="relative w-10 h-10 shrink-0 overflow-hidden rounded-full shadow-sm">
                  <Image
                    src="/images/gugugaga-butterfly-logo.png"
                    alt="Gugu Gaga World Logo"
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <span className="font-chibi text-xl text-elegant-charcoal whitespace-nowrap group-hover:text-digital-lavender transition-colors pt-0.5">
                  Gugu Gaga World
                </span>
              </Link>
              <p className="font-body-md text-sm text-elegant-charcoal/70 mb-5 leading-relaxed">
                Official Gugu Gaga penguin plushies, collectibles &amp; kawaii gifts. Tracked delivery worldwide in 7–15 business days.
              </p>

              {/* Official YouTube, Discord & Buy Me a Coffee Links */}
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.youtube.com/@GuguGagaCN"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gugu Gaga Official YouTube Channel"
                  title="YouTube @GuguGagaCN"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:border-red-400 text-xs font-bold text-elegant-charcoal hover:text-red-600 transition-colors shadow-sm"
                >
                  <YouTubeIcon className="w-4 h-4 text-red-600" />
                  <span>YouTube</span>
                </a>
                <a
                  href="https://discord.gg/aWvTmu3hyW"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Gugu Gaga Official Discord"
                  title="Join Gugu Gaga Discord"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:border-[#5865F2] text-xs font-bold text-elegant-charcoal hover:text-[#5865F2] transition-colors shadow-sm"
                >
                  <DiscordIcon className="w-4 h-4 text-[#5865F2]" />
                  <span>Discord</span>
                </a>
                <a
                  href="https://buymeacoffee.com/gugugagacn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Support Gugu Gaga on Buy Me a Coffee"
                  title="Buy Me a Coffee"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFDD00]/30 border border-amber-300 hover:bg-[#FFDD00] text-xs font-bold text-elegant-charcoal transition-colors shadow-sm"
                >
                  <CoffeeIcon className="w-4 h-4 text-amber-700" />
                  <span>Buy Me a Coffee</span>
                </a>
              </div>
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
                  <span
                    aria-hidden="true"
                    className="md:hidden bg-[#E5E9F4] text-digital-lavender rounded-full w-6 h-6 flex items-center justify-center font-bold text-base leading-none"
                  >
                    {openSection === 'shop' ? '−' : '+'}
                  </span>
                </button>
                <div
                  className={`mt-4 overflow-hidden transition-all duration-300 md:max-h-full md:opacity-100 ${
                    openSection === 'shop' ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="space-y-3">
                    {SHOP_LINKS.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="font-body-md text-sm text-elegant-charcoal/70 hover:text-digital-lavender transition-colors"
                        >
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
                    Explore
                  </h4>
                  <span
                    aria-hidden="true"
                    className="md:hidden bg-[#E5E9F4] text-digital-lavender rounded-full w-6 h-6 flex items-center justify-center font-bold text-base leading-none"
                  >
                    {openSection === 'more' ? '−' : '+'}
                  </span>
                </button>
                <div
                  className={`mt-4 overflow-hidden transition-all duration-300 md:max-h-full md:opacity-100 ${
                    openSection === 'more' ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="space-y-3">
                    {MORE_LINKS.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="font-body-md text-sm text-elegant-charcoal/70 hover:text-digital-lavender transition-colors"
                        >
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
                    Policies
                  </h4>
                  <span
                    aria-hidden="true"
                    className="md:hidden bg-[#E5E9F4] text-digital-lavender rounded-full w-6 h-6 flex items-center justify-center font-bold text-base leading-none"
                  >
                    {openSection === 'support' ? '−' : '+'}
                  </span>
                </button>
                <div
                  className={`mt-4 overflow-hidden transition-all duration-300 md:max-h-full md:opacity-100 ${
                    openSection === 'support' ? 'max-h-56 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <ul className="space-y-3">
                    {SUPPORT_LINKS.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="font-body-md text-sm text-elegant-charcoal/70 hover:text-digital-lavender transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* NEWSLETTER Section */}
              <div className="md:col-span-3 mt-8 md:mt-0 border-t border-elegant-charcoal/10 md:border-none pt-8 md:pt-0">
                <h4 className="font-bold text-sm text-elegant-charcoal uppercase tracking-wider mb-4">
                  First-Order 10% Welcome Gift
                </h4>
                <p className="font-body-md text-sm text-elegant-charcoal/60 mb-5 leading-relaxed">
                  First-time email subscribers unlock a single-use 10% OFF code for their first order.
                </p>
                <form onSubmit={handleNewsletterSubmit} className="flex w-full relative">
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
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
                      <ChevronRightIcon className="w-5 h-5" />
                    )}
                  </button>
                </form>
                {footerStatus === 'success' && footerMsg && (
                  <p
                    role="status"
                    className="mt-3 text-xs font-bold text-[#00A896] animate-fade-in flex items-start gap-1.5"
                  >
                    <CheckIcon className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{footerMsg}</span>
                  </p>
                )}
                {footerStatus === 'error' && footerMsg && (
                  <p role="alert" className="mt-3 text-xs font-bold text-red-600">
                    {footerMsg}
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
              alt="Sleeping Gugu Gaga Penguin Mascot"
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
