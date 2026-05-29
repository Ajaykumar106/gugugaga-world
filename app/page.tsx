import Navbar from "@/components/Navbar";
import SnowParticles from "@/components/SnowParticles";
import CinematicHero from "@/components/sections/CinematicHero";
import StoryScroll from "@/components/sections/StoryScroll";
import VideoShowcase from "@/components/sections/VideoShowcase";
import ProductsSection from "@/components/sections/ProductsSection";
import SocialProofSection from "@/components/sections/SocialProofSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/Footer";
import Mascot from "@/components/Mascot";
import SplineAssistant from "@/components/SplineAssistant";
import PromoBar from "@/components/PromoBar";
import SalesToast from "@/components/SalesToast";


import { getProducts } from "@/lib/shopify";

export default async function Home() {
  const products = await getProducts();
  return (
    <>
      {/* Top-level overlays */}
      <PromoBar />
      <SnowParticles />
      <Navbar />

      {/* Cinematic Experience */}
      <main>
        {/* SECTION 1 — Fullscreen Cinematic Hero */}
        <CinematicHero />

        {/* SECTION 2 — Storyboard Scroll */}
        <StoryScroll />

        {/* SECTION 3 — Video Interlude */}
        <VideoShowcase />

        {/* SECTION 4 — Products */}
        <ProductsSection />

        {/* SECTION 5 — Community & Social Proof */}
        <SocialProofSection />

        {/* FAQ */}
        <FAQSection />
      </main>

      <Footer />

      {/* Interactive Companions */}
      <Mascot />
      <SplineAssistant />

      {/* Conversion Boosters */}
      <SalesToast products={products} />
    </>
  );
}
