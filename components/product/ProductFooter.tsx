import React from 'react';
import Link from 'next/link';

export default function ProductFooter() {
  return (
    <footer className="full-width rounded-t-lg bg-surface-container-low mt-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-section-gap max-w-container-max-width mx-auto max-md:px-margin-mobile max-md:py-16">
        <div className="md:col-span-1">
          <Link className="font-display-lg text-headline-md text-primary block mb-6" href="/">
            Gugugaga World
          </Link>
          <p className="font-body-md text-on-surface-variant mb-6">Premium penguin plushies, collectibles, and gifts.</p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-warm-cream flex items-center justify-center hover:bg-digital-lavender transition-all" href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <span className="material-symbols-outlined text-elegant-charcoal">photo_camera</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-warm-cream flex items-center justify-center hover:bg-digital-lavender transition-all" href="mailto:support@gugugagaworld.com" aria-label="Email Us">
              <span className="material-symbols-outlined text-elegant-charcoal">mail</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-elegant-charcoal mb-6">Collections</h4>
          <ul className="space-y-4">
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections">Signature Plushies</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections">Limited Drops</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections">Apparel &amp; Wearables</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections">Gift Cards</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-elegant-charcoal mb-6">Support</h4>
          <ul className="space-y-4">
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/track-order">Track Order</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/policies/shipping">Shipping &amp; Returns</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections">Softness Guide</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/collections">Care Instructions</Link></li>
            <li><Link className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-elegant-charcoal mb-6">Policies</h4>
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
