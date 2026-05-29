'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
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

const CATEGORIES = ['All', 'Plush Toys', 'Keychains', 'Clothing', 'Accessories'];

export default function ProductsSection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const { playClickSound } = useSound();

  useEffect(() => {
    async function loadProducts() {
      try {
        const shopifyData = await getProducts(50);

        if (shopifyData.length > 0) {
          let mapped: Product[] = [];
          
          shopifyData.forEach((p: any) => {
            // If the store only has 1 product but multiple variants, 
            // explode variants into separate cards so the store doesn't look empty.
            if (shopifyData.length === 1 && p.variants.length > 1) {
              p.variants.forEach((v: any) => {
                mapped.push({
                  name: p.variants.length > 1 && v.title !== 'Default Title' ? `${p.title} - ${v.title}` : p.title,
                  price: formatPrice(v.price.amount, v.price.currencyCode),
                  image: p.featuredImage?.url || p.images?.[0]?.url || '/products/plush.png',
                  category: p.productType || 'Plush Toys',
                  variantId: v.id,
                  handle: p.handle,
                });
              });
            } else {
              const priceAmount = p.variants?.[0]?.price?.amount || p.price?.amount || '0';
              const priceCurrency = p.variants?.[0]?.price?.currencyCode || p.price?.currencyCode || 'USD';
              mapped.push({
                name: p.title,
                price: formatPrice(priceAmount, priceCurrency),
                image: p.featuredImage?.url || p.images?.[0]?.url || '/products/plush.png',
                category: p.productType || 'Plush Toys',
                variantId: p.variants[0]?.id,
                handle: p.handle,
              });
            }
          });
          
          setProducts(mapped);
        } else {
          setError('Shopify returned 0 products.');
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        setError(msg);
      } finally {
        setIsLoading(false);
      }
    }
    loadProducts();
  }, []);

  const displayedProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter(p => p.category.toLowerCase() === activeCategory.toLowerCase());
  }, [products, activeCategory]);

  const animateCards = useCallback(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.products-section__card-wrapper');
    if (cards.length === 0) return;
    tweenRef.current?.kill();
    gsap.set(cards, { opacity: 0, y: 40 });
    tweenRef.current = gsap.to(cards, {
      opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out'
    });
  }, []);

  useEffect(() => {
    if (displayedProducts.length > 0) {
      animateCards();
    }
  }, [displayedProducts, animateCards]);

  const handleCategoryChange = (category: string) => {
    playClickSound();
    setActiveCategory(category);
  };

  return (
    <section className="products-section" ref={sectionRef} id="collection" aria-labelledby="products-heading">
      <div className="products-section__inner">
        <h2 className="products-section__title" id="products-heading">Featured Collection</h2>
        <p className="products-section__subtitle">Explore our magical world of premium collectibles</p>

        {/* Category Tabs */}
        {!isLoading && !error && products.length > 0 && (
          <div className="products-section__filters">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                className={`products-section__filter-btn ${activeCategory === cat ? 'products-section__filter-btn--active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="products-section__grid" ref={gridRef}>
          {isLoading ? (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>Loading collections...</p>
          ) : error ? (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>{error}</p>
          ) : displayedProducts.length > 0 ? (
            displayedProducts.map((product, idx) => (
              <div key={`${product.handle}-${product.variantId}-${idx}`} className="products-section__card-wrapper">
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
            <div className="products-section__empty-category" style={{ gridColumn: '1 / -1' }}>
              <p>Looks like our penguins are still crafting items for <strong>{activeCategory}</strong>.</p>
              <button className="btn-primary" onClick={() => handleCategoryChange('All')} style={{ marginTop: '1rem' }}>
                View All Products
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
