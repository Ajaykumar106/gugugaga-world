import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import { YouTubeIcon, DiscordIcon, CoffeeIcon } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'About Gugu Gaga World — Official Gugu Gaga Penguin Plushies, Art & Story',
  description:
    'Discover the official story of Gugu Gaga World — home of Gugu Gaga penguin plushies, original Gugu Gaga kawaii collectibles, storybook art, and worldwide gifts.',
  keywords: [
    'Gugu Gaga',
    'Gugu Gaga World',
    'Gugu Gaga penguin',
    'official Gugu Gaga store',
    'Gugu Gaga plushies',
    'Gugu Gaga collectibles',
    'Gugu Gaga art',
    'who is Gugu Gaga',
  ],
  alternates: {
    canonical: 'https://www.gugugagaworld.com/about',
  },
  openGraph: {
    title: 'About Gugu Gaga World — Official Gugu Gaga Penguin Story & Collectibles',
    description:
      'Meet Gugu Gaga! Explore the story, values, and pastel storybook art behind Gugu Gaga World plushies and kawaii collectibles.',
    url: 'https://www.gugugagaworld.com/about',
    type: 'website',
    images: [
      {
        url: '/images/art/gugugaga-family-crew.jpg',
        width: 1200,
        height: 675,
        alt: 'Gugu Gaga World Official Character Family Artwork',
      },
    ],
  },
};

const ART_GALLERY = [
  {
    src: '/images/art/gugugaga-lotus-rain.jpg',
    alt: 'Gugu Gaga penguin holding a green lotus leaf umbrella in gentle rain',
    caption: 'Rainy Day Wonder',
    sub: 'Gugu Gaga finding magic under a lotus leaf umbrella.',
  },
  {
    src: '/images/art/gugugaga-ocean-float.jpg',
    alt: 'Gugu Gaga penguin floating happily in a yellow swim ring on turquoise water',
    caption: 'Sunlit Ocean Float',
    sub: 'Carefree summer drifts across sparkling blue waves.',
  },
  {
    src: '/images/art/gugugaga-paper-boat.jpg',
    alt: 'Gugu Gaga penguin and friend sailing together in a paper boat at sea',
    caption: 'Paper Boat Voyage',
    sub: 'Sailing across the world to bring smiles to every fan.',
  },
  {
    src: '/images/art/gugugaga-watermelon-breeze.jpg',
    alt: 'Gugu Gaga penguin sharing sweet watermelon slices beside a sunny window',
    caption: 'Cozy Summer Afternoon',
    sub: 'Sweet watermelon slices and a cool breeze with Gugu Gaga.',
  },
  {
    src: '/images/art/gugugaga-blue-hydrangea.jpg',
    alt: 'Gugu Gaga penguin wearing a flower crown in a painted blue hydrangea garden',
    caption: 'Hydrangea Meadow',
    sub: 'Blooming comfort in every soft Gugu Gaga collectible.',
  },
  {
    src: '/images/art/gugugaga-flower-friends.jpg',
    alt: 'Gugu Gaga penguin and pastel friend surrounded by blue and pink blossoms',
    caption: 'Forever Companions',
    sub: 'A celebration of friendship at the heart of Gugu Gaga World.',
  },
];

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About Gugu Gaga World',
  url: 'https://www.gugugagaworld.com/about',
  description:
    'Official brand story of Gugu Gaga World — creators and curators of Gugu Gaga penguin plushies, collectibles, keychains, and kawaii lifestyle gifts.',
  mainEntity: {
    '@type': 'Brand',
    name: 'Gugu Gaga World',
    alternateName: ['Gugu Gaga', 'Gugu Gaga Penguin'],
    url: 'https://www.gugugagaworld.com',
    logo: 'https://www.gugugagaworld.com/images/gugugaga-butterfly-logo.png',
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <ProductNav />
      <main className="min-h-screen bg-white">
        {/* Hero — Gugu Gaga Family Crew Artwork */}
        <section className="relative w-full min-h-[58vh] md:min-h-[66vh] bg-elegant-charcoal overflow-hidden flex items-center justify-center">
          <Image
            src="/images/art/gugugaga-family-crew.jpg"
            alt="Gugu Gaga World full character family crew of cute Gugu Gaga penguins"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-elegant-charcoal via-elegant-charcoal/55 to-elegant-charcoal/40" />
          <div className="relative z-10 text-center px-4 py-16 max-w-4xl mx-auto">
            <span className="text-[#4EE0D0] font-bubble font-semibold tracking-[0.25em] uppercase text-xs md:text-sm mb-4 block">
              Official Gugu Gaga Brand Story
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-chibi text-white tracking-wide drop-shadow-2xl leading-tight mb-6">
              About Gugu Gaga World
            </h1>
            <p className="font-body-lg text-base sm:text-xl md:text-2xl text-white/95 max-w-2xl mx-auto font-medium leading-relaxed">
              We craft and curate adorable <strong>Gugu Gaga</strong> plushies,{' '}
              <strong>Gugu Gaga penguin</strong> collectibles, and cozy kawaii gifts that bring warmth, comfort, and everyday joy to fans around the globe.
            </p>
          </div>
        </section>

        {/* Full Family Art Banner Card */}
        <section className="max-w-6xl mx-auto px-4 md:px-margin-desktop -mt-10 md:-mt-14 relative z-20">
          <div className="bg-white rounded-3xl p-3 md:p-4 shadow-xl border border-gray-100">
            <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden bg-[#FFFDF8]">
              <Image
                src="/images/art/gugugaga-family-crew.jpg"
                alt="Meet the entire Gugu Gaga penguin character universe at Gugu Gaga World"
                fill
                sizes="(max-width: 1200px) 95vw, 1150px"
                className="object-contain"
              />
            </div>
          </div>
        </section>

        {/* Our Gugu Gaga Story */}
        <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 md:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="text-[#00A896] font-bubble font-semibold uppercase tracking-[0.16em] text-sm mb-4 block border-b border-gray-100 pb-3">
                Our Story
              </span>
              <h2 className="font-chibi text-3xl sm:text-4xl md:text-5xl text-elegant-charcoal mb-6 leading-tight">
                Born From a Love for Gugu Gaga
              </h2>
              <div className="prose prose-lg text-elegant-charcoal/80 leading-[1.8] space-y-4">
                <p className="text-lg md:text-xl font-medium text-elegant-charcoal">
                  <strong>Gugu Gaga World</strong> began with one simple belief: everyone deserves a soft, heartwarming <strong>Gugu Gaga</strong> companion by their side.
                </p>
                <p>
                  Inspired by the expressive charm of the viral <strong>Gugu Gaga penguin</strong> — from playful waddles and rosy cheeks to sleepy cloud cuddles — our community grew into a global sanctuary for fans searching for authentic <strong>Gugu Gaga</strong> plushies, keychains, desk accessories, and lifestyle collectibles.
                </p>
                <p>
                  Every <strong>Gugu Gaga</strong> creation in our collection is selected for cloud-soft texture, lasting stitching, and unmistakable character charm — turning bedrooms, gaming desks, and backpacks into cozy little corners of <strong>Gugu Gaga World</strong>.
                </p>
              </div>
            </div>

            <div className="relative aspect-[3/4] max-w-md mx-auto w-full rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/images/art/gugugaga-blossom-hill.jpg"
                alt="Gugu Gaga penguin and friend smiling on a pastel flower hill under blue skies"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent flex items-end p-8">
                <div>
                  <span className="font-chibi text-2xl md:text-3xl text-white tracking-wide block">
                    Crafted With Gugu Gaga Love
                  </span>
                  <span className="text-xs text-white/90 font-medium">
                    Original pastel warmth in every Gugu Gaga penguin companion
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gugu Gaga Storybook Art Showcase */}
        <section className="py-16 md:py-24 bg-[#FAFDFC] border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-margin-desktop">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-[#00A896] font-bubble text-xs uppercase tracking-[0.2em] block mb-2">
                Gugu Gaga Art &amp; Moments
              </span>
              <h2 className="font-chibi text-3xl md:text-5xl text-elegant-charcoal mb-3">
                Inside the World of Gugu Gaga
              </h2>
              <p className="text-sm md:text-base text-elegant-charcoal/70">
                Every <strong>Gugu Gaga penguin</strong> plushie and collectible captures a slice of gentle storybook nostalgia — rainy lotus walks, paper-boat adventures, and cozy summer afternoons.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {ART_GALLERY.map((art) => (
                <figure
                  key={art.src}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#F4F8FB]">
                    <Image
                      src={art.src}
                      alt={art.alt}
                      fill
                      sizes="(max-width: 640px) 95vw, (max-width: 1024px) 48vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <figcaption className="p-5">
                    <h3 className="font-bubble text-base md:text-lg text-elegant-charcoal mb-1">
                      {art.caption}
                    </h3>
                    <p className="text-xs md:text-sm text-elegant-charcoal/70">{art.sub}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-white">
          <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
            <h2 className="font-chibi text-3xl md:text-4xl text-elegant-charcoal text-center mb-14">
              What Gugu Gaga World Stands For
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 rounded-3xl bg-[#FAFDFC] border border-gray-100">
                <div className="w-14 h-14 rounded-full bg-[#00A896]/10 flex items-center justify-center mx-auto mb-5">
                  <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[#00A896] text-3xl">eco</span>
                </div>
                <h3 className="font-bubble text-lg text-elegant-charcoal mb-2.5">
                  Skin-Safe Soft Materials
                </h3>
                <p className="text-sm text-elegant-charcoal/70 leading-relaxed">
                  Our Gugu Gaga plushies and blankets use ultra-gentle, huggable fabrics made for daily cuddles.
                </p>
              </div>
              <div className="text-center p-8 rounded-3xl bg-[#FAFDFC] border border-gray-100">
                <div className="w-14 h-14 rounded-full bg-[#00A896]/10 flex items-center justify-center mx-auto mb-5">
                  <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[#00A896] text-3xl">verified</span>
                </div>
                <h3 className="font-bubble text-lg text-elegant-charcoal mb-2.5">
                  Signature Gugu Gaga Detail
                </h3>
                <p className="text-sm text-elegant-charcoal/70 leading-relaxed">
                  Every stitch, expression, and Gugu Gaga penguin silhouette is inspected so your companion arrives picture-perfect.
                </p>
              </div>
              <div className="text-center p-8 rounded-3xl bg-[#FAFDFC] border border-gray-100">
                <div className="w-14 h-14 rounded-full bg-[#00A896]/10 flex items-center justify-center mx-auto mb-5">
                  <span aria-hidden="true" data-nosnippet="" translate="no" className="material-symbols-outlined text-[#00A896] text-3xl">public</span>
                </div>
                <h3 className="font-bubble text-lg text-elegant-charcoal mb-2.5">
                  Worldwide Tracked Delivery
                </h3>
                <p className="text-sm text-elegant-charcoal/70 leading-relaxed">
                  We ship Gugu Gaga gifts worldwide with live parcel tracking and free delivery on orders over $50.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Global Shipping CTA */}
        <section className="py-16 bg-[#00A896] text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="font-chibi text-3xl md:text-5xl tracking-wide mb-5 text-white">
              Bring Gugu Gaga Home Anywhere in the World
            </h2>
            <p className="text-base md:text-lg font-medium mb-8 text-white/95 max-w-2xl mx-auto">
              We ship Gugu Gaga penguin plushies, keychains, desk mats, and gifts to the USA, UK, Canada, Australia, Europe, India, and 230+ regions with full tracking!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/collections/all"
                className="font-bubble inline-block bg-white text-[#00A896] uppercase tracking-wider px-8 py-4 rounded-full hover:bg-gray-100 transition-colors shadow-lg text-sm"
              >
                Shop Gugu Gaga Collection
              </Link>
              <Link
                href="/blog"
                className="font-bubble inline-block bg-elegant-charcoal text-white uppercase tracking-wider px-8 py-4 rounded-full hover:bg-black transition-colors shadow-lg text-sm"
              >
                Read the Gugu Gaga Journal
              </Link>
            </div>
          </div>
        </section>

        {/* Official Gugu Gaga Community Channels */}
        <section className="py-16 bg-[#FAFDFC] border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 md:px-margin-desktop text-center">
            <span className="text-[#00A896] font-bubble text-xs uppercase tracking-[0.2em] block mb-2">
              Official Gugu Gaga Channels
            </span>
            <h2 className="font-chibi text-3xl md:text-4xl text-elegant-charcoal mb-4">
              Follow, Chat &amp; Support Gugu Gaga
            </h2>
            <p className="text-sm md:text-base text-elegant-charcoal/70 max-w-2xl mx-auto mb-8">
              Watch new Gugu Gaga penguin shorts on YouTube, hang out with fans in our Discord community, or buy Gugu Gaga a coffee to support upcoming animations and drops!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://www.youtube.com/@GuguGagaCN"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FF0000] hover:bg-[#d90000] text-white font-bubble text-xs md:text-sm uppercase tracking-wider shadow-md transition-all hover:scale-105"
              >
                <YouTubeIcon className="w-5 h-5" />
                YouTube @GuguGagaCN
              </a>
              <a
                href="https://discord.gg/aWvTmu3hyW"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#5865F2] hover:bg-[#4752C4] text-white font-bubble text-xs md:text-sm uppercase tracking-wider shadow-md transition-all hover:scale-105"
              >
                <DiscordIcon className="w-5 h-5" />
                Gugu Gaga Discord
              </a>
              <a
                href="https://buymeacoffee.com/gugugagacn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#FFDD00] hover:bg-[#f5d000] text-elegant-charcoal font-bubble text-xs md:text-sm uppercase tracking-wider shadow-md transition-all hover:scale-105"
              >
                <CoffeeIcon className="w-5 h-5" />
                Buy Me a Coffee
              </a>
            </div>
          </div>
        </section>

        {/* Accepted Payment Methods */}
        <section className="py-16 max-w-container-max-width mx-auto px-4 md:px-margin-desktop">
          <h2 className="font-chibi text-2xl md:text-3xl text-elegant-charcoal text-center mb-10">
            Accepted Payment Methods
          </h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {[
              { name: 'Razorpay', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#02042B"/><path d="M14 21.5l14.5-12h4L18 21.5h-4z" fill="#3395FF"/><path d="M23.5 21.5l5.5-12h4L27.5 21.5h-4z" fill="#00ED7C"/></svg> },
              { name: 'UPI', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#FFF" stroke="#E0E0E0"/><text x="24" y="20" textAnchor="middle" fill="#f7a21b" fontSize="12" fontWeight="bold">UPI</text></svg> },
              { name: 'Visa', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#1A1F71"/><text x="24" y="20" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" fontStyle="italic">VISA</text></svg> },
              { name: 'Mastercard', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#252525"/><circle cx="19" cy="16" r="9" fill="#EB001B"/><circle cx="29" cy="16" r="9" fill="#F79E1B"/><path d="M24 9.3a9 9 0 010 13.4 9 9 0 000-13.4z" fill="#FF5F00"/></svg> },
              { name: 'Amex', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#006FCF"/><text x="24" y="20" textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">AMEX</text></svg> },
              { name: 'Google Pay', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#FFF" stroke="#E0E0E0"/><text x="24" y="20" textAnchor="middle" fill="#5F6368" fontSize="8" fontWeight="500">G Pay</text></svg> },
              { name: 'Apple Pay', svg: <svg viewBox="0 0 48 32" className="w-12 h-8"><rect width="48" height="32" rx="4" fill="#000"/><text x="24" y="20" textAnchor="middle" fill="white" fontSize="9" fontWeight="600">Pay</text></svg> },
            ].map((method) => (
              <div
                key={method.name}
                className="flex items-center gap-2.5 bg-white border border-elegant-charcoal/10 rounded-xl px-5 py-3 shadow-sm hover:shadow-md transition-shadow"
              >
                {method.svg}
                <span className="font-bold text-sm text-elegant-charcoal">{method.name}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-on-surface-variant mt-6">
            All transactions are secured with 256-bit SSL encryption.
          </p>
        </section>
      </main>
      <ProductFooter />
    </>
  );
}
