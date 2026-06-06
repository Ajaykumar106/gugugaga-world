import React from 'react';

export default function ProductFooter() {
  return (
    <footer className="full-width rounded-t-lg bg-surface-container-low mt-section-gap">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-section-gap max-w-container-max-width mx-auto max-md:px-margin-mobile max-md:py-16">
        <div className="md:col-span-1">
          <a className="font-display-lg text-headline-md text-primary block mb-6" href="/">Gugugaga</a>
          <p className="font-body-md text-on-surface-variant mb-6">Crafting high-fidelity emotional assets for your premium living spaces.</p>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full bg-warm-cream flex items-center justify-center hover:bg-digital-lavender transition-all" href="#">
              <span className="material-symbols-outlined text-elegant-charcoal">share</span>
            </a>
            <a className="w-10 h-10 rounded-full bg-warm-cream flex items-center justify-center hover:bg-digital-lavender transition-all" href="#">
              <span className="material-symbols-outlined text-elegant-charcoal">mail</span>
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-elegant-charcoal mb-6">Collections</h4>
          <ul className="space-y-4">
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Signature Plushies</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Limited Drops</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Sanctuary Apparel</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Gift Cards</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-elegant-charcoal mb-6">Support</h4>
          <ul className="space-y-4">
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Shipping &amp; Returns</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Softness Guide</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Care Instructions</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/contact">Contact Us</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-label-lg text-label-lg text-elegant-charcoal mb-6">Policies</h4>
          <ul className="space-y-4">
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/policies/privacy">Privacy Policy</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="/policies/terms">Terms of Service</a></li>
            <li><a className="font-label-sm text-label-sm text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Sustainability</a></li>
          </ul>
          <div className="mt-8 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-soft-sage"></span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Systems Operational</span>
          </div>
        </div>
      </div>
      <div className="px-margin-desktop py-8 border-t border-elegant-charcoal/5 max-w-container-max-width mx-auto flex flex-col md:flex-row justify-between items-center gap-4 max-md:px-margin-mobile">
        <span className="font-label-sm text-label-sm text-on-surface-variant opacity-80">© 2024 Gugugaga Sanctuary. Crafted for Comfort.</span>
        <div className="flex gap-6">
          <span className="font-label-sm text-label-sm text-on-surface-variant">Global Shipping</span>
          <span className="font-label-sm text-label-sm text-on-surface-variant">Ethically Sourced</span>
        </div>
      </div>
    </footer>
  );
}
