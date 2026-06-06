import React from 'react';

export default function ProductFooter() {
  return (
    <footer className="full-width rounded-t-lg bg-surface-container-low dark:bg-elegant-charcoal border-t border-outline-variant/30 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter px-margin-desktop py-section-gap max-w-container-max-width mx-auto max-md:px-margin-mobile">
        <div className="space-y-6">
          <div className="font-display-lg text-headline-md text-primary">Gugugaga</div>
          <p className="text-body-md text-tertiary">Crafting high-end emotional sanctuaries for the modern home. Not just plushies, but lifestyle companions.</p>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-label-lg text-label-lg uppercase tracking-widest">Shop</h4>
          <nav className="flex flex-col gap-2">
            <a className="text-on-surface-variant hover:text-digital-lavender transition-all" href="#">All Collections</a>
            <a className="text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Limited Drops</a>
            <a className="text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Gift Cards</a>
          </nav>
        </div>
        
        <div className="space-y-4">
          <h4 className="font-label-lg text-label-lg uppercase tracking-widest">Support</h4>
          <nav className="flex flex-col gap-2">
            <a className="text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Shipping &amp; Returns</a>
            <a className="text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Softness Guide</a>
            <a className="text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Privacy</a>
            <a className="text-on-surface-variant hover:text-digital-lavender transition-all" href="#">Care Instructions</a>
          </nav>
        </div>
        
        <div className="space-y-6">
          <h4 className="font-label-lg text-label-lg uppercase tracking-widest">Vibe Check</h4>
          <div className="flex gap-4">
            <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-warm-cream transition-all" href="#">
              <span className="material-symbols-outlined text-sm">share</span>
            </a>
            <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-warm-cream transition-all" href="#">
              <span className="material-symbols-outlined text-sm">photo_camera</span>
            </a>
            <a className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-warm-cream transition-all" href="#">
              <span className="material-symbols-outlined text-sm">play_arrow</span>
            </a>
          </div>
          <div className="text-label-sm text-tertiary">© 2024 Gugugaga Sanctuary. Crafted for Comfort.</div>
        </div>
      </div>
    </footer>
  );
}
