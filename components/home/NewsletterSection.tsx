import React from 'react';

export default function NewsletterSection() {
  return (
    <section className="py-section-gap px-margin-desktop max-md:px-margin-mobile">
      <div className="bg-[#E0F2FE] rounded-xl overflow-hidden relative p-16 text-center text-[#0C4A6E] max-md:p-8">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#bae6fd] via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-xl mx-auto">
          <h2 className="font-display-lg text-4xl md:text-5xl font-bold mb-6">Join the Penguin Waddle.</h2>
          <p className="font-body-lg text-lg text-[#0C4A6E]/80 mb-10 font-medium">
            Subscribe for early access to new plushie drops, exclusive collectibles, and special penguin gifts.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              className="flex-1 bg-white/50 border border-[#0C4A6E]/20 rounded-full px-6 py-4 text-[#0C4A6E] placeholder:text-[#0C4A6E]/50 focus:ring-2 focus:ring-[#0C4A6E] focus:outline-none"
              placeholder="Your email address"
              type="email"
            />
            <button className="bg-[#0C4A6E] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#082f49] transition-colors whitespace-nowrap" type="submit">
              Subscribe
            </button>
          </form>
          <p className="mt-6 text-sm text-[#0C4A6E]/60 font-medium">Penguin updates delivered straight to your inbox. No spam.</p>
        </div>
      </div>
    </section>
  );
}
