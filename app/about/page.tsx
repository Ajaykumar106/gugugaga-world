import { Metadata } from 'next';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';

export const metadata: Metadata = {
  title: 'About Us - Gugu Gaga World',
  description: 'Learn about Gugu Gaga World — a premium penguin mascot brand crafting the softest plushies, collectibles, and gifts. Our mission, story, and values.',
};

export default function AboutPage() {
  return (
    <>
      <ProductNav />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="relative w-full h-[60vh] bg-elegant-charcoal overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-50">
            <img src="/images/penguin_lifestyle_hero.png" alt="About Header" className="w-full h-full object-cover grayscale" />
          </div>
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <span className="text-digital-lavender font-bold tracking-[0.4em] uppercase text-sm md:text-base mb-6 block">
              Gugu Gaga Official
            </span>
            <h1 className="text-5xl md:text-8xl font-display-lg font-black text-white uppercase tracking-wider drop-shadow-2xl leading-tight mb-6">
              ABOUT GUGU GAGA WORLD
            </h1>
            <p className="font-body-lg text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-medium">
              We create premium penguin plushies and collectibles that bring comfort, joy, and a touch of magic to your everyday life.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-24 max-w-7xl mx-auto px-4 md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[#00A896] font-bold uppercase tracking-[0.2em] text-sm mb-6 block border-b border-gray-200 pb-4">Our Story</span>
              <h2 className="font-display-lg text-5xl md:text-6xl text-elegant-charcoal mb-8 leading-tight font-black uppercase tracking-wide">
                BORN FROM A LOVE FOR PENGUINS
              </h2>
              <div className="prose prose-lg text-elegant-charcoal/80 leading-[1.8]">
                <p className="text-xl font-medium text-elegant-charcoal">
                  Gugu Gaga World started with a simple idea: everyone deserves a soft, comforting companion. 
                </p>
                <p>
                  Our founder&apos;s fascination with penguins — their resilience, their community, their adorable waddle — 
                  inspired a brand dedicated to crafting the highest quality plush companions.
                </p>
                <p>
                  Every product we create is designed with care, using premium materials that feel incredible to touch 
                  and are built to last. From our signature plushies to our cozy apparel line, quality is never compromised.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
              <img src="/images/cute_penguin_hero.png" alt="Penguin Story" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-12">
                <span className="font-display-lg text-4xl text-white tracking-widest uppercase">Crafted with Love</span>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-white/50 border-y border-elegant-charcoal/5">
          <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
            <h2 className="font-display-lg text-4xl text-elegant-charcoal text-center mb-16">What We Stand For</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-2xl bg-white border border-elegant-charcoal/5">
                <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">eco</span>
                </div>
                <h3 className="font-bold text-xl text-elegant-charcoal mb-3">Sustainable Materials</h3>
                <p className="text-elegant-charcoal/70">We source eco-friendly, hypoallergenic materials that are gentle on you and the planet.</p>
              </div>
              <div className="text-center p-8 rounded-2xl bg-white border border-elegant-charcoal/5">
                <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">verified</span>
                </div>
                <h3 className="font-bold text-xl text-elegant-charcoal mb-3">Premium Quality</h3>
                <p className="text-elegant-charcoal/70">Every stitch, every fill, every detail is crafted to exceed your expectations.</p>
              </div>
              <div className="text-center p-8 rounded-2xl bg-white border border-elegant-charcoal/5">
                <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-primary text-3xl">public</span>
                </div>
                <h3 className="font-bold text-xl text-elegant-charcoal mb-3">Worldwide Shipping</h3>
                <p className="text-elegant-charcoal/70">We ship globally so everyone can experience the Gugu Gaga comfort, no matter where they are.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-16 max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
          <h2 className="font-display-lg text-3xl text-elegant-charcoal text-center mb-10">Accepted Payment Methods</h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { name: 'Visa', icon: '💳' },
              { name: 'Mastercard', icon: '💳' },
              { name: 'American Express', icon: '💳' },
              { name: 'PayPal', icon: '🅿️' },
              { name: 'Apple Pay', icon: '🍎' },
              { name: 'Google Pay', icon: '📱' },
              { name: 'Shop Pay', icon: '🛍️' },
            ].map((method) => (
              <div key={method.name} className="flex items-center gap-2 bg-white border border-elegant-charcoal/10 rounded-xl px-5 py-3 shadow-sm">
                <span className="text-xl">{method.icon}</span>
                <span className="font-bold text-sm text-elegant-charcoal">{method.name}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-on-surface-variant mt-6">All transactions are secured with 256-bit SSL encryption.</p>
        </section>
      </main>
      <ProductFooter />
    </>
  );
}
