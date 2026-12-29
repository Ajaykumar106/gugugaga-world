import { Metadata } from "next";
import Link from "next/link";
import ProductNav from "@/components/product/ProductNav";
import ProductFooter from "@/components/product/ProductFooter";
import HomeHeroCarousel from "@/components/home/HomeHeroCarousel";
import CategoryRow from "@/components/home/CategoryRow";
import ProductSlider from "@/components/home/ProductSlider";
import LifestyleProductSlider from "@/components/home/LifestyleProductSlider";
import ProductVideoGallery from "@/components/home/ProductVideoGallery";
import NewsletterSection from "@/components/home/NewsletterSection";
import MarqueeBanner from "@/components/home/MarqueeBanner";
import MiniHeroBanner from "@/components/home/MiniHeroBanner";
import ScrollReveal from "@/components/ScrollReveal";
import { ArrowForwardIcon } from "@/components/Icons";
import { getProducts, type ShopifyProduct } from "@/lib/shopify";

// Use ISR (Incremental Static Regeneration) — cache the page and revalidate every 60s
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Gugu Gaga World | Official Kawaii Penguin Plushies & Collectibles",
  description:
    "Shop official Gugu Gaga penguin plushies, kawaii keychains, cozy blankets, gaming desk mats, and cute collectibles. Tracked worldwide shipping & 30-day returns.",
  keywords: [
    "Gugu Gaga",
    "Gugu Gaga World",
    "Gugu Gaga penguin",
    "penguin plushie",
    "kawaii plushies",
    "cute gifts",
    "kawaii collectibles",
  ],
  alternates: {
    canonical: "https://www.gugugagaworld.com",
  },
  openGraph: {
    title: "Gugu Gaga World | Official Kawaii Penguin Plushies & Collectibles",
    description:
      "Shop Gugu Gaga penguin plushies, keychains, cozy blankets & kawaii gifts with tracked worldwide shipping.",
    url: "https://www.gugugagaworld.com",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Gugu Gaga World",
      },
    ],
  },
};

function isTruePlushOrCozyItem(p: ShopifyProduct): boolean {
  const titleLower = p.title.toLowerCase();
  const typeLower = (p.productType || "").toLowerCase();
  // Exclude non-plush stationery/mats/figures even if title mentions "penguin"
  if (
    /(sticker|card skin|mouse pad|desk mat|dashboard|flocked|towel)/i.test(titleLower)
  ) {
    return false;
  }
  return (
    typeLower === "plushies" ||
    /\b(plush|plushie|stuffed|doll|blanket|pillow)\b/i.test(titleLower)
  );
}

export default async function Home() {
  const products = await getProducts(50);

  // 1. PLUSHIES: Strictly real plush dolls, plush bag charms, and cozy blankets
  const strictPlushies = products.filter(isTruePlushOrCozyItem);
  // Lead with the signature 25cm plushie & vinyl plush doll first
  const displayPlushies = (
    strictPlushies.length > 0 ? strictPlushies : products.slice(0, 8)
  ).sort((a, b) => {
    const aHero = /25cm|classic|vinyl|blanket/i.test(a.title) ? 1 : 0;
    const bHero = /25cm|classic|vinyl|blanket/i.test(b.title) ? 1 : 0;
    return bHero - aHero;
  });

  // 2. NEW IN: Strictly newest catalog drops (CREATED_AT DESC), leading with fresh non-hero drops
  const newArrivals = products.slice(0, 10);

  // 3. TRENDING NOW: Diverse cross-category viral mix (interleaving plushies, desk mat, fidget keychains & figures)
  // Picked so lead products & sequence differ completely from NEW IN and PLUSHIES
  const trendingPriorityPatterns = [
    /25cm|classic kawaii penguin plushie/i,
    /desk mat|mouse pad/i,
    /glowing sound|fidget/i,
    /face-changing/i,
    /flannel throw blanket/i,
    /flocked chibi/i,
    /vinyl.*plush/i,
    /dashboard/i,
  ];
  const trendingProducts = [...products]
    .sort((a, b) => {
      const aRank = trendingPriorityPatterns.findIndex((re) => re.test(a.title));
      const bRank = trendingPriorityPatterns.findIndex((re) => re.test(b.title));
      const aScore = aRank === -1 ? 99 : aRank;
      const bScore = bRank === -1 ? 99 : bRank;
      return aScore - bScore;
    })
    .slice(0, 8);

  // 4. CUSTOMERS CHOICE: Everyday fan-favorite accessories, desk setup gear, keychains, stickers & lifestyle towels
  // Ordered distinctly so zero homepage sliders repeat the same product order
  const customersChoice = [
    ...products.filter((p) => !isTruePlushOrCozyItem(p)).reverse(),
    ...strictPlushies,
  ].slice(0, 8);

  return (
    <>
      <ProductNav />

      <main>
        {/* 1. Full-Width Hero Carousel */}
        <HomeHeroCarousel />

        {/* 2. Scrolling Marquee Announcement */}
        <MarqueeBanner />

        {/* 3. Circular Category Grid — dynamically uses live product images */}
        <ScrollReveal>
          <CategoryRow products={products} />
        </ScrollReveal>

        {products.length > 0 ? (
          <>
            {/* 4. Trending Product Slider — diverse cross-category viral favorites */}
            <ScrollReveal>
              <ProductSlider
                title="TRENDING NOW"
                products={trendingProducts}
                linkUrl="/collections?category=Trending"
              />
            </ScrollReveal>

            {/* 5. New Arrivals Slider — newest drops in catalog */}
            <ScrollReveal>
              <LifestyleProductSlider title="NEW IN" products={newArrivals} />
            </ScrollReveal>

            {/* 6. Official Gugu Gaga YouTube (@GuguGagaCN) & Community Showcase */}
            <ScrollReveal>
              <ProductVideoGallery />
            </ScrollReveal>

            {/* 7. Plushies & Cozy Companions Slider */}
            <ScrollReveal>
              <ProductSlider
                title="PLUSHIES"
                products={displayPlushies}
                linkUrl="/collections?category=Plushies"
              />
            </ScrollReveal>

            {/* 8. Customers Choice — distinct desk mats, keychains, figures & accessories */}
            <ScrollReveal>
              <ProductSlider
                title="CUSTOMERS CHOICE"
                products={customersChoice}
                linkUrl="/collections?category=Accessories"
              />
            </ScrollReveal>

            {/* 9. Mini Hero Spotlight — showcases plushies & cozy gifts */}
            <ScrollReveal>
              <MiniHeroBanner products={displayPlushies} />
            </ScrollReveal>
          </>
        ) : (
          <>
            <ScrollReveal>
              <section className="py-16 md:py-24 bg-white">
                <div className="max-w-3xl mx-auto px-4 text-center">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00A896]/10 text-[#00A896] text-xs font-extrabold uppercase tracking-widest mb-5">
                    <span className="w-2 h-2 rounded-full bg-[#00A896] animate-pulse" />
                    New Collection Dropping Soon
                  </div>
                  <h2 className="font-display-lg text-3xl md:text-5xl text-elegant-charcoal font-black uppercase tracking-tight mb-4">
                    Fresh Kawaii Drops Arriving!
                  </h2>
                  <p className="font-body-md text-elegant-charcoal/70 text-base md:text-lg mb-8 max-w-xl mx-auto">
                    We&apos;re stocking our newest Gugu Gaga penguin plushies, collectibles, and cozy gifts with worldwide tracked delivery. Subscribe to our newsletter below to receive a one-time 10% welcome discount on your first order.
                  </p>
                  <Link
                    href="/collections"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-elegant-charcoal text-white hover:bg-[#00A896] transition-colors font-bold text-xs md:text-sm uppercase tracking-widest shadow-md"
                  >
                    Explore Storefront
                    <ArrowForwardIcon className="w-4 h-4" />
                  </Link>
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <ProductVideoGallery />
            </ScrollReveal>
          </>
        )}

        {/* 10. Newsletter */}
        <ScrollReveal>
          <NewsletterSection />
        </ScrollReveal>
      </main>

      <ProductFooter />
    </>
  );
}
