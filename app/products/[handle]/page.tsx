import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductByHandle, getProducts, formatPrice } from '@/lib/shopify';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductForm from '@/components/ProductForm';
import ProductGallery from '@/components/ProductGallery';
import ProductCard from '@/components/ProductCard';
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
      <Navbar />
      <main className="product-page">
        <div className="product-page__inner">
          <div className="product-page__image-col">
            <Link href="/#collection" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '1.5rem', textDecoration: 'none', fontSize: '0.9rem', transition: 'color 0.2s' }}>
              <span>←</span> Back to Shop
            </Link>
            <ProductGallery 
              images={product.images.map((i: any) => i.url)} 
              altText={product.title} 
            />
          </div>
          
          <div className="product-page__info-col">
            <h1 className="product-page__title">{product.title}</h1>
            
            {product.descriptionHtml ? (
              <div 
                className="product-page__description" 
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }} 
                style={{ lineHeight: '1.6', marginBottom: '2rem' }}
              />
            ) : (
              <div className="product-page__description" style={{ lineHeight: '1.6', marginBottom: '2rem' }}>
                <p>{product.description || 'Experience the magic of Gugugaga World with this premium item.'}</p>
              </div>
            )}

            {product.variants.length > 0 ? (
              <ProductForm 
                variants={product.variants} 
              />
            ) : (
              <p className="product-page__error">Product currently unavailable.</p>
            )}

            <div className="product-page__trust-badges" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <span style={{ color: '#4ade80' }}>✓</span> Secure Checkout (SSL Encrypted)
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <span style={{ color: '#4ade80' }}>✓</span> Worldwide Shipping Available
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                <span style={{ color: '#4ade80' }}>✓</span> 30-Day Happiness Guarantee (Returns)
              </div>
            </div>
          </div>
        </div>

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
      <Footer />
    </>
  );
}
