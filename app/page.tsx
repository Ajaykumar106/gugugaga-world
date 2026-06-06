import ProductNav from "@/components/product/ProductNav";
import HeroSection from "@/components/home/HeroSection";
import ShopTheRoom from "@/components/home/ShopTheRoom";
import SoftnessScale from "@/components/home/SoftnessScale";
import NewsletterSection from "@/components/home/NewsletterSection";
import ProductFooter from "@/components/product/ProductFooter";

export default function Home() {
  return (
    <>
      <ProductNav />

      <main>
        {/* Hero Banner */}
        <HeroSection />

        {/* Shop the Room - Bento Grid */}
        <ShopTheRoom />

        {/* Interactive Softness Scale */}
        <SoftnessScale />

        {/* Newsletter CTA */}
        <NewsletterSection />
      </main>

      <ProductFooter />
    </>
  );
}
