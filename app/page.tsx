import { Metadata } from "next";
import ProductNav from "@/components/product/ProductNav";
import ProductFooter from "@/components/product/ProductFooter";
import HomeHeroCarousel from "@/components/home/HomeHeroCarousel";
import CategoryGrid from "@/components/home/CategoryGrid";
import ProductSlider from "@/components/home/ProductSlider";
import OurJourney from "@/components/home/OurJourney";
import HappyCuties from "@/components/product/HappyCuties";
import ReviewReels from "@/components/product/ReviewReels";
import NewsletterSection from "@/components/home/NewsletterSection";
import MarqueeBanner from "@/components/home/MarqueeBanner";
import { getProducts } from "@/lib/shopify";

export const metadata: Metadata = {
  title: "Gugu Gaga World | Premium Penguin Mascot Plushies & Home Decor",
  description: "Welcome to Gugu Gaga World. Shop our premium penguin plushies, exclusive collectibles, apparel, and cute gifts.",
  keywords: ["Gugu Gaga", "Gugu Gaga World", "penguin plushie", "cute toys", "kawaii plushies", "collectibles", "penguin gifts"],
};

export default async function Home() {
  const products = await getProducts(10); // Fetch top 10 products for sliders

  // Simulate multiple categories/sliders using the same products for demo
  const trendingProducts = products.slice(0, 5);
  const newArrivals = products.slice(5, 10).length > 0 ? products.slice(5, 10) : products;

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
        <CategoryGrid />

        {/* 5. Trending Product Slider */}
        <ProductSlider title="TRENDING NOW" products={trendingProducts} badgeText="TRENDING" linkUrl="/collections?category=Trending" />

        {/* 6. New Arrivals Slider */}
        <ProductSlider title="NEW IN" products={newArrivals} badgeText="NEW" />

        {/* 7. Uniseoul Journey Section */}
        <OurJourney />

        {/* 8. Uniseoul Review Cards */}
        <HappyCuties />

        {/* 8. Uniseoul Reels */}
        <ReviewReels />

        {/* 9. Newsletter & Footer */}
        <NewsletterSection />
      </main>

      <ProductFooter />
    </>
  );
}
