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
        <section className="bg-gradient-to-br from-digital-lavender/30 via-warm-cream to-primary-container/40 py-20 md:py-32">
          <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop text-center">
            <h1 className="font-display-lg text-6xl md:text-8xl text-elegant-charcoal font-bold mb-6">About Gugu Gaga World</h1>
            <p className="font-body-lg text-2xl text-elegant-charcoal/80 max-w-3xl mx-auto leading-relaxed">
              We create premium penguin plushies and collectibles that bring comfort, joy, and a touch of magic to your everyday life.
            </p>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-sm mb-4 block">Our Story</span>
              <h2 className="font-display-lg text-4xl text-elegant-charcoal mb-6">Born from a Love for Penguins</h2>
              <p className="text-lg text-elegant-charcoal/80 mb-6 leading-relaxed">
                Gugu Gaga World started with a simple idea: everyone deserves a soft, comforting companion. 
                Our founder&apos;s fascination with penguins — their resilience, their community, their adorable waddle — 
                inspired a brand dedicated to crafting the highest quality plush companions.
              </p>
              <p className="text-lg text-elegant-charcoal/80 leading-relaxed">
                Every product we create is designed with care, using premium materials that feel incredible to touch 
                and are built to last. From our signature plushies to our cozy apparel line, quality is never compromised.
              </p>
            </div>
            <div className="bg-surface-container-low rounded-3xl p-12 flex flex-col items-center justify-center aspect-square border border-outline-variant/20">
              <span className="text-8xl mb-4">🐧</span>
              <span className="font-display-lg text-2xl text-primary text-center">Crafted with Love</span>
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
