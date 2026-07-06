import { Metadata } from "next";
import ProductNav from "@/components/product/ProductNav";
import ProductFooter from "@/components/product/ProductFooter";
import HomeHeroCarousel from "@/components/home/HomeHeroCarousel";
import CategoryRow from "@/components/home/CategoryRow";
import ProductSlider from "@/components/home/ProductSlider";
import LifestyleProductSlider from "@/components/home/LifestyleProductSlider";
import StickerDownload from "@/components/home/StickerDownload";
import ProductVideoGallery from "@/components/home/ProductVideoGallery";
import OurJourney from "@/components/home/OurJourney";
import HappyCuties from "@/components/product/HappyCuties";
import ReviewReels from "@/components/product/ReviewReels";
import NewsletterSection from "@/components/home/NewsletterSection";
import MarqueeBanner from "@/components/home/MarqueeBanner";
import OurCommunity from "@/components/home/OurCommunity";
import GameSection from "@/components/home/GameSection";
import MiniHeroBanner from "@/components/home/MiniHeroBanner";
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
        <CategoryRow />

        {/* 5. Trending Product Slider */}
        <ProductSlider title="TRENDING NOW" products={trendingProducts} badgeText="NEW TRENDING" linkUrl="/collections?category=Trending" />

        {/* 6. New Lifestyle Slider (Perfume Screenshot Layout) */}
        <LifestyleProductSlider title="NEW IN" products={newArrivals} />

        {/* 7. Product Video Showcase */}
        <ProductVideoGallery />

        {/* 7.5 Plushies Slider */}
        <ProductSlider title="PLUSHIES" products={products} badgeText="BEST SELLER" linkUrl="/collections?category=plushies" />

        {/* 8. Uniseoul Journey Section */}
        <OurJourney />

        {/* 10. Pinterest Stickers */}
        <StickerDownload />

        {/* 11. Uniseoul Review Cards */}
        <HappyCuties />

        {/* 12. Uniseoul Reels */}
        <ReviewReels />

        {/* 12.5 Customers Choice Slider */}
        <ProductSlider title="CUSTOMERS CHOICE" products={trendingProducts} badgeText="LOVED" linkUrl="/collections?category=loved" />

        {/* 13. Our Community */}
        <OurCommunity />

        {/* 14. Game Section */}
        <GameSection />

        {/* 15. Mini Hero Banner */}
        <MiniHeroBanner />

        {/* 9. Newsletter & Footer */}
        <NewsletterSection />
      </main>

      <ProductFooter />
    </>
  );
}
