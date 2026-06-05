'use client';

import { useState, useEffect, useMemo } from 'react';
import ProductCard from '@/components/ProductCard';
import { getProducts, formatPrice } from '@/lib/shopify';
import './ProductsSection.css';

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

  useEffect(() => {
    async function loadProducts() {
      try {
        const shopifyData = await getProducts(50);

        if (shopifyData.length > 0) {
          let mapped: Product[] = [];
          
          shopifyData.forEach((p: any) => {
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
          setError('No products found.');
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

  return (
    <section className="products-section" id="collection" aria-labelledby="products-heading">
      <div className="products-section__inner">
        <h2 className="section-title" id="products-heading">Featured Collection</h2>
        <p className="section-subtitle">Explore our adorable poses &amp; collectibles</p>

        {/* Category Tabs */}
        {!isLoading && !error && products.length > 0 && (
          <div className="products-section__filters">
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                className={`products-section__filter-btn ${activeCategory === cat ? 'products-section__filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="products-section__grid">
          {isLoading ? (
            <p className="products-section__empty">Loading collections...</p>
          ) : error ? (
            <p className="products-section__empty">{error}</p>
          ) : displayedProducts.length > 0 ? (
            displayedProducts.map((product, idx) => (
              <div key={`${product.handle}-${product.variantId}-${idx}`}>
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
            <div className="products-section__empty-category">
              <p>No items found in <strong>{activeCategory}</strong>.</p>
              <button className="btn-primary" onClick={() => setActiveCategory('All')} style={{ marginTop: '1rem' }}>
                View All Products
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
