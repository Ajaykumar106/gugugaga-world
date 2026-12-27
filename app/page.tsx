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
import { getProducts } from "@/lib/shopify";

// Use ISR (Incremental Static Regeneration) — cache the page and revalidate every 60s
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Gugu Gaga World | Premium Kawaii Plushies & Collectibles",
  description:
    "Shop premium penguin plushies, kawaii collectibles, and cute gifts. Worldwide shipping. Free returns. Gugu Gaga World.",
  keywords: [
    "Gugu Gaga",
    "Gugu Gaga World",
    "penguin plushie",
    "kawaii plushies",
    "cute toys",
    "plush gifts India",
    "collectibles",
  ],
  alternates: {
    canonical: "https://www.gugugagaworld.com",
  },
  openGraph: {
    title: "Gugu Gaga World | Premium Kawaii Plushies & Collectibles",
    description:
      "Shop premium penguin plushies, kawaii collectibles & cute gifts. Worldwide shipping.",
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

export default async function Home() {
  const products = await getProducts(50);

  // Filter live Shopify products by tags/type/title
  const plushies = products.filter(
    (p) =>
      p.title.toLowerCase().includes("plush") ||
      p.title.toLowerCase().includes("penguin") ||
      p.productType?.toLowerCase().includes("plush") ||
      p.tags?.some((t) => t.toLowerCase() === "plushie")
  );
  const displayPlushies = plushies.length > 0 ? plushies : products.slice(0, 10);

  // Trending: prioritize Shopify items tagged "trending" or "best-seller"
  const trendingProducts = [...products]
    .sort((a, b) => {
      const aTagged = a.tags?.some((t) =>
        ["trending", "best-seller", "bestseller"].includes(t.toLowerCase())
      )
        ? 1
        : 0;
      const bTagged = b.tags?.some((t) =>
        ["trending", "best-seller", "bestseller"].includes(t.toLowerCase())
      )
        ? 1
        : 0;
      return bTagged - aTagged;
    })
    .slice(0, 8);

  // New arrivals: deterministic newest-first order (Shopify query already sorts CREATED_AT DESC)
  const newArrivals =
    products.length > 8 ? products.slice(0, 10) : [...products].reverse();

  return (
    <>
      <ProductNav />

      <main>
        {/* 1. Full-Width Hero Carousel */}
        <HomeHeroCarousel />

        {/* 2. Scrolling Marquee Announcement */}
        <MarqueeBanner />

        {/* 3. Circular Category Grid */}
        <ScrollReveal>
          <CategoryRow />
        </ScrollReveal>

        {products.length > 0 ? (
          <>
            {/* 4. Trending Product Slider */}
            <ScrollReveal>
              <ProductSlider
                title="TRENDING NOW"
                products={trendingProducts}
                badgeText="TRENDING"
                linkUrl="/collections?category=Trending"
              />
            </ScrollReveal>

            {/* 5. New Arrivals Slider */}
            <ScrollReveal>
              <LifestyleProductSlider title="NEW IN" products={newArrivals} />
            </ScrollReveal>

            {/* 6. Product Video Showcase */}
            <ScrollReveal>
              <ProductVideoGallery />
            </ScrollReveal>

            {/* 7. Plushies Slider */}
            <ScrollReveal>
              <ProductSlider
                title="PLUSHIES"
                products={displayPlushies}
                badgeText="BEST SELLER"
                linkUrl="/collections?category=plushies"
              />
            </ScrollReveal>

            {/* 8. Customers Choice Slider */}
            <ScrollReveal>
              <ProductSlider
                title="CUSTOMERS CHOICE"
                products={trendingProducts}
                badgeText="LOVED"
                linkUrl="/collections?category=loved"
              />
            </ScrollReveal>

            {/* 9. Mini Hero Spotlight */}
            <ScrollReveal>
              <MiniHeroBanner products={trendingProducts} />
            </ScrollReveal>
          </>
        ) : (
          <>
            {/* Clean branded state while new Shopify drops are being published */}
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
                    We&apos;re stocking our newest penguin plushies, collectibles, and cozy gifts with worldwide delivery. Join the newsletter below for 10% OFF your first order with code{" "}
                    <strong className="text-[#00A896]">GUGU10</strong>.
                  </p>
                  <Link
                    href="/collections"
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-elegant-charcoal text-white hover:bg-[#00A896] transition-colors font-bold text-xs md:text-sm uppercase tracking-widest shadow-md"
                  >
                    Explore Storefront
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </Link>
                </div>
              </section>
            </ScrollReveal>

            {/* Viral Video Showcase */}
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
