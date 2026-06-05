import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import ProductsSection from "@/components/sections/ProductsSection";
import FAQSection from "@/components/sections/FAQSection";
import StorySection from "@/components/sections/StorySection";
import Footer from "@/components/Footer";

export default async function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* 1 — Hero Banner */}
        <HeroSection />

        {/* 2 — Featured Products */}
        <ProductsSection />

        {/* 3 — FAQ */}
        <FAQSection />

        {/* 4 — Small Brand Story */}
        <StorySection />
      </main>

      {/* 5 — Footer (includes Newsletter) */}
      <Footer />
    </>
  );
}
