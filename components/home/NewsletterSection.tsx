import React from 'react';

export default function NewsletterSection() {
  return (
    <section className="py-section-gap px-margin-desktop max-md:px-margin-mobile">
      <div className="bg-elegant-charcoal rounded-xl overflow-hidden relative p-16 text-center text-warm-cream max-md:p-8">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-digital-lavender via-transparent to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-xl mx-auto">
          <h2 className="font-display-lg text-display-lg mb-6 max-md:text-display-lg-mobile">Enter the Sanctuary.</h2>
          <p className="font-body-lg text-body-lg text-warm-cream/70 mb-10">
            Join our inner circle for early access to limited edition drops and sanctuary-styling tips.
          </p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input
              className="flex-1 bg-white/10 border-white/20 rounded-full px-6 py-4 text-warm-cream placeholder:text-warm-cream/50 focus:ring-digital-lavender focus:border-digital-lavender backdrop-blur-md focus:outline-none"
              placeholder="Your email address"
              type="email"
            />
            <button className="bg-warm-cream text-elegant-charcoal px-10 py-4 rounded-full font-label-lg text-label-lg hover:bg-white transition-colors whitespace-nowrap" type="submit">
              Subscribe
            </button>
          </form>
          <p className="mt-6 text-label-sm text-warm-cream/40">Softness delivered to your inbox. No spam, just vibe.</p>
        </div>
      </div>
    </section>
  );
}
