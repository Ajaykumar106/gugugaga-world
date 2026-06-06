import React from 'react';

export default function ProductNav() {
  return (
    <nav className="docked full-width top-0 sticky z-50 bg-warm-cream/80 backdrop-blur-xl shadow-sm">
      <div className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-container-max-width mx-auto max-md:px-margin-mobile">
        <div className="text-headline-lg font-display-lg text-primary">Gugugaga</div>
        <div className="hidden md:flex gap-8 items-center">
          <a className="font-label-lg text-label-lg text-primary border-b-2 border-primary pb-1 hover:text-primary transition-colors duration-300" href="#">Plushies</a>
          <a className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="#">Apparel</a>
          <a className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="#">Accessories</a>
          <a className="font-label-lg text-label-lg text-elegant-charcoal hover:text-primary transition-colors duration-300" href="#">Our Vibe</a>
        </div>
        <div className="flex gap-6 items-center">
          <button className="material-symbols-outlined text-elegant-charcoal scale-105 transition-transform duration-200 hover:text-primary">favorite</button>
          <div className="relative scale-105 transition-transform duration-200">
            <button className="material-symbols-outlined text-elegant-charcoal hover:text-primary">shopping_bag</button>
            <span className="absolute -top-2 -right-2 bg-primary text-warm-cream text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">1</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
