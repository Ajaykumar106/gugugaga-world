import { Metadata } from "next";
import ProductNav from "@/components/product/ProductNav";
import NewsletterSection from "@/components/home/NewsletterSection";
import SocialProof from "@/components/home/SocialProof";
import ProductFooter from "@/components/product/ProductFooter";
import MarqueeBanner from "@/components/home/MarqueeBanner";
import FeatureBadges from "@/components/home/FeatureBadges";

export const metadata: Metadata = {
  title: "Gugugaga World | Premium Penguin Mascot Plushies & Home Decor",
  description: "Welcome to Gugugaga World. Shop our premium penguin plushies, exclusive collectibles, apparel, and cute gifts.",
  keywords: ["Gugugaga", "Gugugaga World", "penguin plushie", "cute toys", "kawaii plushies", "collectibles", "penguin gifts"],
};

import { getProducts } from "@/lib/shopify";

export default async function Home() {
  const products = await getProducts(100);

  return (
    <>
      <ProductNav />

      <main>
        {/* Scrolling Marquee Banner */}
        <MarqueeBanner />

        {/* Feature Badges */}
        <FeatureBadges />

        {/* All Products Grid */}
        <SocialProof products={products} />

        {/* Newsletter CTA */}
        <NewsletterSection />
      </main>

      <ProductFooter />
    </>
  );
}
