"use client";

import React from 'react';
import Link from 'next/link';

export default function ProductFooter() {
  return (
    <footer className="full-width rounded-t-3xl bg-warm-cream mt-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-section-gap max-w-container-max-width mx-auto max-md:px-margin-mobile max-md:py-16">
        <div className="md:col-span-1">
          <Link className="font-display-lg text-4xl text-primary block mb-6 font-bold" href="/">
            Gugugaga World
          </Link>
          <p className="font-body-lg text-lg text-on-surface-variant mb-8">Premium penguin plushies, collectibles, and gifts.</p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-digital-lavender transition-all" href="https://instagram.com/gugugagaworld" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <span className="material-symbols-outlined text-elegant-charcoal hover:text-white">photo_camera</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-white flex items-center justify-center hover:bg-digital-lavender transition-all" href="mailto:support@gugugagaworld.com" aria-label="Email Us">
              <span className="material-symbols-outlined text-elegant-charcoal hover:text-white">mail</span>
            </a>
            <button 
              onClick={(e) => {
                e.preventDefault();
                if (navigator.share) {
                  navigator.share({ title: 'Gugugaga World', url: window.location.origin });
                } else {
                  navigator.clipboard.writeText(window.location.origin);
                  alert('Website link copied to clipboard!');
                }
              }}
              className="w-10 h-10 rounded-full bg-warm-cream flex items-center justify-center hover:bg-digital-lavender transition-all" 
              aria-label="Share Website"
            >
              <span className="material-symbols-outlined text-elegant-charcoal">share</span>
            </button>
          </div>
        </div>
        <div>
          <h4 className="font-headline-md text-lg text-elegant-charcoal mb-6">Collections</h4>
          <ul className="space-y-4">
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections">All Products</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections?category=Plushies">Plushies</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections?category=Apparel">Apparel</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline-md text-lg text-elegant-charcoal mb-6">Support</h4>
          <ul className="space-y-4">
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/track-order">Track Order</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/policies/shipping">Shipping &amp; Returns</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/about">About Us</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline-md text-lg text-elegant-charcoal mb-6">Policies</h4>
          <ul className="space-y-4">
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/policies/privacy">Privacy Policy</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/policies/terms">Terms of Service</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/policies/refunds">Refund Policy</Link></li>
          </ul>
          <div className="mt-8 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-soft-sage"></span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Systems Operational</span>
          </div>
        </div>
      </div>
      <div className="px-margin-desktop py-8 border-t border-elegant-charcoal/5 max-w-container-max-width mx-auto flex flex-col md:flex-row justify-between items-center gap-4 max-md:px-margin-mobile">
        <span className="font-label-sm text-label-sm text-on-surface-variant opacity-80">© 2026 Gugugaga World. Crafted for Comfort.</span>
        <div className="flex gap-6">
          <span className="font-label-sm text-label-sm text-on-surface-variant">Global Shipping</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">Ethically Sourced</span>
        </div>
      </div>
    </footer>
  );
}
