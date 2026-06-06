import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductByHandle, getProducts, formatPrice } from '@/lib/shopify';
import ProductNav from '@/components/product/ProductNav';
import ProductFooter from '@/components/product/ProductFooter';
import ProductForm from '@/components/ProductForm';
import ProductGallery from '@/components/ProductGallery';
import ProductCard from '@/components/ProductCard';
import ProductAccordions from '@/components/ProductAccordions';
import ProductReviews from '@/components/ProductReviews';
import TrustBadges from '@/components/TrustBadges';
import './product-page.css';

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

  const allProducts = await getProducts();
  const relatedProducts = allProducts.filter((p: any) => p.handle !== handle).slice(0, 4);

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
      <main className="product-page">
        <div className="product-page__inner">
          <div className="product-page__image-col">
            <Link href="/#collection" className="back-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12"></line>
                <polyline points="12 19 5 12 12 5"></polyline>
              </svg>
              Back to Collection
            </Link>
            <ProductGallery 
              images={product.images.map((i: any) => i.url)} 
              altText={product.title} 
            />
          </div>
          
          <div className="product-page__info-col">
            {/* Breadcrumbs */}
            <nav className="product-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li className="separator">/</li>
                <li><Link href="/#collection">Collection</Link></li>
                <li className="separator">/</li>
                <li className="current" aria-current="page">{product.title}</li>
              </ol>
            </nav>

            <h1 className="product-page__title">{product.title}</h1>
            
            {/* Reviews Summary */}
            <div className="product-stars-summary">
              <span className="stars">★★★★★</span>
              <span className="reviews-count">(0 Reviews)</span>
            </div>
            
            {/* Short Description */}
            <div className="product-page__short-description">
              <p>{product.description ? product.description.split('\n')[0] : 'Experience the magic of Gugugaga World with this premium item.'}</p>
            </div>

            {product.variants.length > 0 ? (
              <ProductForm 
                variants={product.variants} 
              />
            ) : (
              <p className="product-page__error">Product currently unavailable.</p>
            )}

            <TrustBadges />
            
            <ProductAccordions descriptionHtml={product.descriptionHtml} />
          </div>
        </div>

        <ProductReviews productTitle={product.title} />

        {relatedProducts.length > 0 && (
          <section className="related-products">
            <h2>You May Also Like</h2>
            <div className="related-products__grid">
              {relatedProducts.map((p: any) => (
                <div key={p.id}>
                  <ProductCard
                    name={p.title}
                    price={formatPrice(p.price.amount, p.price.currencyCode)}
                    image={p.images[0]?.url || '/products/plush.png'}
                    category={p.productType || 'General'}
                    handle={p.handle}
                    variantId={p.variants[0]?.id}
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
      <ProductFooter />
    </>
  );
}
