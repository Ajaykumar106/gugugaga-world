import { Metadata } from "next";
import ProductNav from "@/components/product/ProductNav";
import HeroSection from "@/components/home/HeroSection";
import ShopTheRoom from "@/components/home/ShopTheRoom";
import SoftnessScale from "@/components/home/SoftnessScale";
import NewsletterSection from "@/components/home/NewsletterSection";
import TrustBadges from "@/components/TrustBadges";
import SocialProof from "@/components/home/SocialProof";
import ProductFooter from "@/components/product/ProductFooter";

export const metadata: Metadata = {
  title: "Gugugaga World | Premium Penguin Mascot Plushies & Home Decor",
  description: "Welcome to Gugugaga World. Shop our premium penguin plushies, exclusive collectibles, apparel, and cute gifts.",
  keywords: ["Gugugaga", "Gugugaga World", "penguin plushie", "cute toys", "kawaii plushies", "collectibles", "penguin gifts"],
};

export default function Home() {
  return (
    <>
      <ProductNav />

      <main>
        {/* Hero Banner */}
        <HeroSection />

        {/* Global Trust Banner */}
        <section className="bg-white border-y border-elegant-charcoal/5 py-4">
          <TrustBadges />
        </section>

        {/* Shop the Room - Bento Grid */}
        <ShopTheRoom />

        {/* Interactive Softness Scale */}
        <SoftnessScale />

        {/* UGC & Reviews */}
        <SocialProof />

        {/* Newsletter CTA */}
        <NewsletterSection />
      </main>

      <ProductFooter />
    </>
  );
}
