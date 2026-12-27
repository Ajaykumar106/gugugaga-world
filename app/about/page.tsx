import { Metadata } from 'next';
import Link from 'next/link';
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
      <main className="min-h-screen bg-white">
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
        {/* Shipping & International Sales */}
        <section className="py-16 bg-[#00A896] text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="font-display-lg text-3xl md:text-5xl font-black uppercase tracking-widest mb-6">
              Global Shipping Available
            </h2>
            <p className="text-lg md:text-xl font-medium mb-8">
              We proudly ship to the USA, UK, Canada, Australia, and all across Europe. Fast, reliable, and trackable shipping so your cute companions reach you safely, no matter where you live!
            </p>
            <Link href="/collections/all" className="inline-block bg-white text-[#00A896] font-bold uppercase tracking-widest px-8 py-4 rounded-full hover:bg-gray-100 transition-colors shadow-lg">
              Start Shopping
            </Link>
          </div>
        </section>

        {/* Blog Section */}
        <section className="py-20 bg-gray-50 border-y border-elegant-charcoal/5">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="font-display-lg text-3xl md:text-4xl text-elegant-charcoal font-black uppercase tracking-wide mb-6">
              Explore Our Blog
            </h2>
            <p className="text-lg text-elegant-charcoal/70 mb-8 max-w-2xl mx-auto">
              Dive deep into the kawaii lifestyle. Read about our latest collections, room decor tips, and behind-the-scenes stories on our official blog.
            </p>
            <Link href="/blog" className="inline-block bg-digital-lavender text-white font-bold uppercase tracking-widest px-8 py-4 rounded-full hover:opacity-90 transition-opacity shadow-md">
              Read The Journal
            </Link>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-16 max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
          <h2 className="font-display-lg text-3xl text-elegant-charcoal text-center mb-10">Accepted Payment Methods</h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {[
              { name: 'Razorpay', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#02042B"/><path d="M14 21.5l14.5-12h4L18 21.5h-4z" fill="#3395FF"/><path d="M23.5 21.5l5.5-12h4L27.5 21.5h-4z" fill="#00ED7C"/></svg> },
              { name: 'UPI', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#FFF" stroke="#E0E0E0"/><text x="24" y="20" textAnchor="middle" fill="#f7a21b" fontSize="12" fontWeight="bold">UPI</text></svg> },
              { name: 'Visa', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#1A1F71"/><text x="24" y="20" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontStyle="italic">VISA</text></svg> },
              { name: 'Mastercard', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#252525"/><circle cx="19" cy="16" r="9" fill="#EB001B"/><circle cx="29" cy="16" r="9" fill="#F79E1B"/><path d="M24 9.3a9 9 0 010 13.4 9 9 0 000-13.4z" fill="#FF5F00"/></svg> },
              { name: 'Amex', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#006FCF"/><text x="24" y="20" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">AMEX</text></svg> },
              { name: 'Google Pay', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#FFF" stroke="#E0E0E0"/><text x="24" y="20" textAnchor="middle" fill="#5F6368" fontSize="8" fontWeight="500">G Pay</text></svg> },
              { name: 'Apple Pay', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#000"/><text x="24" y="20" textAnchor="middle" fill="white" fontSize="9" fontWeight="600"> Pay</text></svg> },
            ].map((method) => (
              <div key={method.name} className="flex items-center gap-2.5 bg-white border border-elegant-charcoal/10 rounded-xl px-5 py-3 shadow-sm hover:shadow-md transition-shadow">
                {method.svg}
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
