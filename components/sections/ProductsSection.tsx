'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '@/components/ProductCard';
import { getProducts, formatPrice } from '@/lib/shopify';
import { useSound } from '@/components/SoundContext';
import './ProductsSection.css';

gsap.registerPlugin(ScrollTrigger);

interface Product {
  name: string;
  price: string;
  image: string;
  category: string;
  variantId?: string;
  handle: string;
}

export default function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const { playClickSound } = useSound();

  useEffect(() => {
    async function loadProducts() {
      try {
        console.log('[ProductsSection] Calling getProducts()...');
        const shopifyData = await getProducts();
        console.log('[ProductsSection] Got products:', shopifyData.length);

        if (shopifyData.length > 0) {
          const mapped: Product[] = shopifyData.map((p: any) => {
            const priceAmount = p.variants?.[0]?.price?.amount || p.price?.amount || '0';
            const priceCurrency = p.variants?.[0]?.price?.currencyCode || p.price?.currencyCode || 'USD';
            
            return {
              name: p.title,
              price: formatPrice(priceAmount, priceCurrency),
              image: p.featuredImage?.url || p.images?.[0]?.url || '/products/plush.png',
              category: p.productType || 'General',
              variantId: p.variants[0]?.id,
              handle: p.handle,
            };
          });
          console.log('[ProductsSection] Mapped:', mapped);
          setProducts(mapped);
        } else {
          setError('Shopify returned 0 products.');
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        console.error('[ProductsSection] Failed:', msg);
        setError(msg);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  const animateCards = useCallback(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.products-section__card-wrapper');
    if (cards.length === 0) return;
    tweenRef.current?.kill();
    gsap.set(cards, { opacity: 0, y: 40 });
    tweenRef.current = gsap.to(cards, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', delay: 0.05,
    });
  }, []);

  useEffect(() => {
    if (products.length > 0) animateCards();
  }, [products, animateCards]);

  return (
    <section className="products-section" ref={sectionRef} id="collection" aria-labelledby="products-heading">
      <div className="products-section__inner">
        <h2 className="products-section__title" id="products-heading">Featured Collection</h2>
        <p className="products-section__subtitle">Explore our magical world of premium collectibles</p>

        <div className="products-section__grid" ref={gridRef}>
          {isLoading ? (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>Loading products...</p>
          ) : error ? (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1', whiteSpace: 'pre-wrap', fontSize: '0.85rem' }}>{error}</p>
          ) : products.length > 0 ? (
            products.map((product) => (
              <div key={product.handle} className="products-section__card-wrapper">
                <ProductCard
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  category={product.category}
                  variantId={product.variantId}
                  handle={product.handle}
                />
              </div>
            ))
          ) : (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>No products available.</p>
          )}
        </div>
      </div>
    </section>
  );
}
