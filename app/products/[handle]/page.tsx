import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProductByHandle, getShopPolicies } from '@/lib/shopify';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import ProductClientLayout from '@/components/product/ProductClientLayout';
import CustomerReviews from "@/components/product/CustomerReviews";
import RelatedProducts from '@/components/product/RelatedProducts';
import RecentlyViewed from '@/components/product/RecentlyViewed';
import { getProducts } from '@/lib/shopify';

export const revalidate = 60;

export async function generateMetadata(props: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await props.params;
  const product = await getProductByHandle(handle);
  
  if (!product) {
    return { title: 'Product Not Found - Gugu Gaga World' };
  }

  return {
    title: `${product.title} - Gugu Gaga World`,
    description: product.description || `Buy ${product.title} at Gugu Gaga World`,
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

import HappyCuties from '@/components/product/HappyCuties';
import ReviewsSection from '@/components/product/ReviewsSection';
import MiniHeroBanner from '@/components/home/MiniHeroBanner';

export default async function ProductPage(props: { params: Promise<{ handle: string }> }) {
  const { handle } = await props.params;
  const [product, policies, allProducts] = await Promise.all([
    getProductByHandle(handle),
    getShopPolicies(),
    getProducts(10)
  ]);

  if (!product) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: product.images.map((img: any) => img.url),
    description: product.description || `Buy ${product.title} at Gugu Gaga World`,
    sku: product.variants?.[0]?.sku || `GUGU-${product.id?.substring(product.id.lastIndexOf('/') + 1) || '001'}`,
    brand: {
      '@type': 'Brand',
      name: 'Gugu Gaga'
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '5.0',
      reviewCount: '124'
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: product.price.currencyCode,
      price: product.price.amount,
      availability: 'https://schema.org/InStock',
      url: `https://gugugagaworld.com/products/${product.handle}`,
      seller: {
        '@type': 'Organization',
        name: 'Gugu Gaga World'
      }
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductNav />
      <div className="w-full bg-white min-h-screen">
        <main className="max-w-container-max-width mx-auto px-margin-mobile md:px-margin-desktop pt-8 pb-16">
          {/* Hero PDP Section */}
          <ProductClientLayout product={product} policies={policies} />
          
          {/* Uniseoul Style Bottom Sections */}
          <div className="mt-16 md:mt-24">
            <CustomerReviews productName={product.title} />
            <RelatedProducts products={allProducts} />
            <RelatedProducts 
              products={[...allProducts].reverse()} 
              title="TRENDING NOW" 
              subtitle="Popular choices from our community" 
            />
            <RecentlyViewed />
          </div>

          <MiniHeroBanner 
            title="FIND MORE CUTE COMPANIONS"
            subtitle="EXPLORE OUR FULL RANGE"
            ctaText="SHOP ALL PRODUCTS" 
            ctaLink="/collections/all" 
            products={allProducts}
          />
        </main>
      </div>
      <ProductFooter />
    </>
  );
}
