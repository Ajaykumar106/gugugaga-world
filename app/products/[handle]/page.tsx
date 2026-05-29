import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProduct, getProducts } from '@/lib/shopify';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductForm from '@/components/ProductForm';
import ProductGallery from '@/components/ProductGallery';
import ProductCard from '@/components/ProductCard';
import './product-page.css';

export async function generateMetadata(props: PageProps<'/products/[handle]'>): Promise<Metadata> {
  const { handle } = await props.params;
  const product = await getProduct(handle);
  
  if (!product) {
    return { title: 'Product Not Found - Gugugaga World' };
  }

  return {
    title: `${product.title} - Gugugaga World`,
    description: product.description || `Buy ${product.title} at Gugugaga World`,
    openGraph: {
      images: [
        {
          url: product.images.edges[0]?.node.url || '',
          width: 800,
          height: 800,
          alt: product.title,
        },
      ],
    },
  };
}

export default async function ProductPage(props: PageProps<'/products/[handle]'>) {
  const { handle } = await props.params;
  const product = await getProduct(handle);

  if (!product) {
    notFound();
  }


  const image = product.images.edges[0]?.node.url || '/products/plush.png';

  const allProducts = await getProducts();
  const relatedProducts = allProducts.filter(p => p.handle !== handle).slice(0, 4);

  return (
    <>
      <Navbar />
      <main className="product-page">
        <div className="product-page__inner">
          <div className="product-page__image-col">
            <ProductGallery 
              images={product.images.edges.map(e => e.node.url)} 
              altText={product.title} 
            />
          </div>
          
          <div className="product-page__info-col">
            <h1 className="product-page__title">{product.title}</h1>
            <p className="product-page__price">
              {product.priceRange.minVariantPrice.currencyCode} ${product.priceRange.minVariantPrice.amount}
            </p>
            
            <div className="product-page__description">
              <p>{product.description || 'Experience the magic of Gugugaga World with this premium item.'}</p>
            </div>

            {product.variants.edges.length > 0 ? (
              <ProductForm 
                variants={product.variants.edges.map(e => e.node)} 
                totalInventory={product.totalInventory}
              />
            ) : (
              <p className="product-page__error">Product currently unavailable.</p>
            )}

            <div className="product-page__features">
              <ul>
                <li>✨ Official Gugugaga Merchandise</li>
                <li>🌍 Worldwide Shipping Available</li>
                <li>🛡️ 30-Day Happiness Guarantee</li>
              </ul>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="related-products">
            <h2>You May Also Like</h2>
            <div className="related-products__grid">
              {relatedProducts.map(p => (
                <div key={p.id}>
                  <ProductCard
                    name={p.title}
                    price={`$${p.priceRange.minVariantPrice.amount}`}
                    image={p.images.edges[0]?.node.url || '/products/plush.png'}
                    category={p.productType || 'General'}
                    handle={p.handle}
                    variantId={p.variants.edges[0]?.node.id}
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
