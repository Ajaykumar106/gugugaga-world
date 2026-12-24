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

import { truncateTitle } from '@/lib/truncateTitle';

export const revalidate = 60;

export async function generateMetadata(props: { params: Promise<{ handle: string }> }): Promise<Metadata> {
  const { handle } = await props.params;
  const product = await getProductByHandle(handle);
  
  if (!product) {
    return { title: 'Product Not Found' };
  }

  const shortTitle = truncateTitle(product.title);
  const description = product.description
    ? product.description.substring(0, 155).trimEnd() + (product.description.length > 155 ? '…' : '')
    : `Buy ${shortTitle} at Gugu Gaga World. Premium kawaii plushies & collectibles.`;
  const canonicalUrl = `https://www.gugugagaworld.com/products/${handle}`;
  const imageUrl = product.images[0]?.url || '/opengraph-image.png';

  return {
    title: shortTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${shortTitle} | Gugu Gaga World`,
      description,
      url: canonicalUrl,
      type: 'website',
      siteName: 'Gugu Gaga World',
      images: [{ url: imageUrl, width: 800, height: 800, alt: shortTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${shortTitle} | Gugu Gaga World`,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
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
    getProducts(24)
  ]);

  if (!product) {
    notFound();
  }

  const productUrl = `https://www.gugugagaworld.com/products/${product.handle}`;
  const productImages = (product.images || []).map((img: any) => img?.url).filter(Boolean);
  const currencyCode = product.price?.currencyCode || "USD";
  const isAvailable = (product as { availableForSale?: boolean }).availableForSale !== false;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "description": product.description || `Buy ${product.title} at Gugu Gaga World`,
    "image": productImages.length > 0 ? productImages : undefined,
    "sku": product.variants?.[0]?.id || product.handle,
    "brand": { "@type": "Brand", "name": "Gugu Gaga World" },
    "offers": {
      "@type": "Offer",
      "price": product.price?.amount || "0",
      "priceCurrency": currencyCode,
      "availability": isAvailable ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "itemCondition": "https://schema.org/NewCondition",
      "url": productUrl,
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": ["US", "IN", "GB", "CA", "AU"],
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 30,
        "returnMethod": "https://schema.org/ReturnByMail"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 3, "unitCode": "DAY" },
          "transitTime": { "@type": "QuantitativeValue", "minValue": 7, "maxValue": 15, "unitCode": "DAY" }
        }
      }
    }
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.gugugagaworld.com" },
      { "@type": "ListItem", "position": 2, "name": "Collections", "item": "https://www.gugugagaworld.com/collections" },
      { "@type": "ListItem", "position": 3, "name": product.title, "item": productUrl }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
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
