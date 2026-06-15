import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductByHandle } from '@/lib/shopify';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import HeroGallery from '@/components/product/HeroGallery';
import ProductInfo from '@/components/product/ProductInfo';
import MaterialBreakdown from '@/components/product/MaterialBreakdown';
import ReviewReels from '@/components/product/ReviewReels';
import UpsellGrid from '@/components/product/UpsellGrid';

export async function generateMetadata(props: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await props.params;
  const product = await getProductByHandle(handle);
  
  if (!product) {
    return { title: 'Product Not Found - Gugugaga World' };
  }

  return {
    title: `${product.title} - Gugugaga World`,
    description: product.description || `Buy ${product.title} at Gugugaga World`,
    openGraph: {
      images: [
        {
          url: product.images[0]?.url || '',
          width: 800,
          height: 800,
          alt: product.title,
        },
      ],
    },
  };
}

export default async function ProductPage(props: { params: Promise<{ handle: string }> }) {
  const { handle } = await props.params;
  const product = await getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: product.images.map((img: any) => img.url),
    description: product.description || `Buy ${product.title} at Gugugaga World`,
    offers: {
      '@type': 'Offer',
      priceCurrency: product.price.currencyCode,
      price: product.price.amount,
      availability: 'https://schema.org/InStock',
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductNav />
      <main className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop mt-8 min-h-screen">
        {/* Hero PDP Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative">
          <div className="lg:sticky lg:top-24">
            <HeroGallery images={product.images} />
          </div>
          <ProductInfo product={product} />
        </div>

        {/* Asymmetric Material Section */}
        <MaterialBreakdown />

        {/* Community Review Videos */}
        <ReviewReels />

        {/* Complete the Vibe Upsell */}
        <UpsellGrid />
      </main>
      <ProductFooter />
    </>
  );
}
