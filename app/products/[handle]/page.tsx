import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/shopify';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AddToCartButton from '@/components/AddToCartButton';
import ProductGallery from '@/components/ProductGallery';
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

  const variant = product.variants.edges[0]?.node;
  const image = product.images.edges[0]?.node.url || '/products/plush.png';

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

            {variant ? (
              <AddToCartButton variantId={variant.id} />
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
      </main>
      <Footer />
    </>
  );
}
