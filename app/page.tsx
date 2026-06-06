import ProductNav from "@/components/product/ProductNav";
import HeroGallery from "@/components/product/HeroGallery";
import ProductInfo from "@/components/product/ProductInfo";
import MaterialBreakdown from "@/components/product/MaterialBreakdown";
import ReviewReels from "@/components/product/ReviewReels";
import UpsellGrid from "@/components/product/UpsellGrid";
import ProductFooter from "@/components/product/ProductFooter";

export default function Home() {
  return (
    <>
      <ProductNav />

      <main className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop mt-8">
        {/* Hero PDP Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <HeroGallery />
          <ProductInfo />
        </div>

        <MaterialBreakdown />
        <ReviewReels />
        <UpsellGrid />
      </main>

      <ProductFooter />
    </>
  );
}
