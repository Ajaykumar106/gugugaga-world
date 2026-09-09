import { Metadata } from "next";
import ProductNav from "@/components/product/ProductNav";
import ProductFooter from "@/components/product/ProductFooter";
import HomeHeroCarousel from "@/components/home/HomeHeroCarousel";
import CategoryRow from "@/components/home/CategoryRow";
import ProductSlider from "@/components/home/ProductSlider";
import LifestyleProductSlider from "@/components/home/LifestyleProductSlider";
import ProductVideoGallery from "@/components/home/ProductVideoGallery";
import OurJourney from "@/components/home/OurJourney";
import ReviewReels from "@/components/product/ReviewReels";
import NewsletterSection from "@/components/home/NewsletterSection";
import MarqueeBanner from "@/components/home/MarqueeBanner";
import OurCommunity from "@/components/home/OurCommunity";
import MiniHeroBanner from "@/components/home/MiniHeroBanner";
import { getProducts } from "@/lib/shopify";

// Use ISR (Incremental Static Regeneration) — cache the page and revalidate every 60s
// This allows serving 1000+ concurrent users from the edge cache
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Gugu Gaga World | Premium Kawaii Plushies & Collectibles",
  description: "Shop premium penguin plushies, kawaii collectibles, and cute gifts. Worldwide shipping. Free returns. Gugu Gaga World.",
  keywords: ["Gugu Gaga", "Gugu Gaga World", "penguin plushie", "kawaii plushies", "cute toys", "plush gifts India", "collectibles"],
  alternates: {
    canonical: 'https://www.gugugagaworld.com',
  },
  openGraph: {
    title: "Gugu Gaga World | Premium Kawaii Plushies & Collectibles",
    description: "Shop premium penguin plushies, kawaii collectibles & cute gifts. Worldwide shipping.",
    url: "https://www.gugugagaworld.com",
    type: "website",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Gugu Gaga World" }],
  },
};

export default async function Home() {
  const products = await getProducts(50); // Fetch top 50 products for filtering

  // Filter products intelligently based on title or product type
  const plushies = products.filter((p: any) => 
    p.title.toLowerCase().includes('plush') || 
    p.title.toLowerCase().includes('penguin') ||
    p.productType?.toLowerCase().includes('plush')
  );
  
  // If we don't have enough plushies, just use the products we have
  const displayPlushies = plushies.length > 0 ? plushies : products.slice(0, 10);
  
  // Trending: Prioritize the specific products requested by the user
  const targetKeywords = ['elephant penguin panda', 'bedroom bedside', 'cute rose penguin', 'colorful lights cute penguin'];
  const trendingProducts = [...products].sort((a, b) => {
    const aTitle = a.title.toLowerCase();
    const bTitle = b.title.toLowerCase();
    const aIsTarget = targetKeywords.some(kw => aTitle.includes(kw));
    const bIsTarget = targetKeywords.some(kw => bTitle.includes(kw));
    if (aIsTarget && !bIsTarget) return -1;
    if (!aIsTarget && bIsTarget) return 1;
    return 0;
  }).slice(0, 8);
  
  // New arrivals: Shuffle the products array so it looks completely different
  const shuffled = [...products].sort(() => 0.5 - Math.random());
  const newArrivals = products.length > 8 ? products.slice(8, 16) : shuffled;

  return (
    <>
      {/* 1. Header Navigation */}
      <ProductNav />

      <main>
        {/* 2. Full-Width Hero Carousel */}
        <HomeHeroCarousel />

        {/* 3. Scrolling Marquee Announcement */}
        <MarqueeBanner />

        {/* 4. Circular Category Grid */}
        <CategoryRow />

        {/* 5. Trending Product Slider */}
        <ProductSlider title="TRENDING NOW" products={trendingProducts} badgeText="NEW TRENDING" linkUrl="/collections?category=Trending" />

        {/* 6. New Lifestyle Slider (Perfume Screenshot Layout) */}
        <LifestyleProductSlider title="NEW IN" products={newArrivals} />

        {/* 7. Product Video Showcase */}
        <ProductVideoGallery />

        {/* 7.5 Plushies Slider */}
        <ProductSlider title="PLUSHIES" products={displayPlushies} badgeText="BEST SELLER" linkUrl="/collections?category=plushies" />

        {/* 8. Uniseoul Journey Section */}
        <OurJourney />

        {/* 12. Uniseoul Reels */}
        <ReviewReels />

        {/* 12.5 Customers Choice Slider */}
        <ProductSlider title="CUSTOMERS CHOICE" products={trendingProducts} badgeText="LOVED" linkUrl="/collections?category=loved" />

        {/* 13. Our Community */}
        <OurCommunity />

        {/* 15. Mini Hero Banner */}
        <MiniHeroBanner products={trendingProducts} />

        {/* 9. Newsletter & Footer */}
        <NewsletterSection />
      </main>

      <ProductFooter />
    </>
  );
}
