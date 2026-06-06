import React from 'react';

export default function UpsellGrid() {
  return (
    <section className="mt-section-gap mb-section-gap">
      <h2 className="font-display-lg text-headline-lg text-center mb-12">Complete the Vibe</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter h-auto md:h-[600px]">
        {/* Main Feature Upsell */}
        <div className="md:col-span-2 md:row-span-2 bg-primary-container rounded-xl p-10 flex flex-col justify-between relative overflow-hidden group cursor-pointer">
          <div className="z-10 relative">
            <h3 className="font-display-lg text-headline-lg text-primary">Matching Hoodie</h3>
            <p className="text-body-md mt-2 max-w-xs text-on-primary-container">Wear the comfort. Same cloud-touch velvet in human sizes.</p>
            <button className="mt-6 font-bold text-primary underline underline-offset-4">Explore Apparel</button>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            alt="Matching Hoodie" 
            className="absolute bottom-[-10%] right-[-10%] w-2/3 object-contain group-hover:scale-110 transition-transform duration-700" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv6XhvryDIzOErwTxbkVM00pRKgeYAwOGjdrDfJxWveJ-zr6-0I3JP94nwoo_zmfI-BcjIIV05K1hCaj49TtVa9Ff151EJti3QymerKzlTlI66jyO6ywzw0WzyISvVC9ZWzl2O8G2wVQPlzFwi0la86NNvOlEDVJLWwM1RUw8Gw0aVuNWvSrVAt4ifn9g9ndabS2l18gm0Qcn0XLbqHEvevfxMKAo3bVqsnLo9C8rsppdqcOFB1tPmXkqyV3_7ep30TbpUlKiB9X8"
          />
        </div>

        {/* Small Feature 1 */}
        <div className="bg-secondary-container rounded-xl p-8 flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-[#e2d8ab] transition-colors">
          <span className="material-symbols-outlined text-4xl mb-4 text-secondary group-hover:scale-125 transition-transform">bedtime</span>
          <h4 className="font-bold text-headline-md text-secondary">Sleep Spray</h4>
          <p className="text-label-sm text-on-secondary-container/80 mt-2">Lavender &amp; Sage infusion</p>
          <span className="mt-4 font-bold text-secondary">$24.00</span>
        </div>

        {/* Small Feature 2 */}
        <div className="bg-surface-container-high rounded-xl p-8 flex flex-col justify-center items-center text-center group cursor-pointer hover:bg-surface-container-highest transition-colors">
          <span className="material-symbols-outlined text-4xl mb-4 text-primary group-hover:scale-125 transition-transform">auto_awesome</span>
          <h4 className="font-bold text-headline-md text-primary">Keychains</h4>
          <p className="text-label-sm text-on-surface-variant/80 mt-2">Miniature Pipsy on the go</p>
          <span className="mt-4 font-bold text-primary">$18.00</span>
        </div>

        {/* Newsletter / Join */}
        <div className="md:col-span-2 bg-warm-cream border border-outline-variant rounded-xl p-8 flex items-center justify-between group overflow-hidden">
          <div className="max-w-[60%] z-10">
            <h4 className="font-display-lg text-headline-md">Join the Sanctuary</h4>
            <p className="text-label-sm mt-2">Get 15% off your first restock and early access to drops.</p>
            <div className="mt-6 flex">
              <input 
                className="bg-transparent border-b border-elegant-charcoal focus:ring-0 focus:border-primary focus:outline-none w-full py-2 placeholder:text-elegant-charcoal/40" 
                placeholder="Email address" 
                type="email" 
              />
              <button className="material-symbols-outlined p-2 text-primary hover:translate-x-1 transition-transform">arrow_forward</button>
            </div>
          </div>
          <span className="material-symbols-outlined text-[120px] text-primary/5 group-hover:rotate-12 transition-transform duration-500 mr-[-20px]">mail</span>
        </div>
      </div>
    </section>
  );
}
