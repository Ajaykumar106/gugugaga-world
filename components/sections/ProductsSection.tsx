'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '@/components/ProductCard';
import { useSound } from '@/components/SoundContext';
import { ShopifyProduct } from '@/lib/shopify';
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
      const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || '';
      const token = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN || '';
      const apiUrl = domain ? `https://${domain}/api/2024-10/graphql.json` : '';

      console.log('[ProductsSection] Domain:', domain || 'NOT SET');
      console.log('[ProductsSection] Token:', token ? `SET (${token.length} chars)` : 'NOT SET');
      console.log('[ProductsSection] API URL:', apiUrl || 'NOT SET');

      if (!apiUrl || !token) {
        console.error('[ProductsSection] Missing env vars. Cannot fetch products.');
        setError('Shopify credentials not configured.');
        setIsLoading(false);
        return;
      }

      try {
        const query = `{
          products(first: 50) {
            edges {
              node {
                id
                handle
                title
                description
                productType
                priceRange {
                  minVariantPrice {
                    amount
                    currencyCode
                  }
                }
                images(first: 1) {
                  edges {
                    node {
                      url
                      altText
                    }
                  }
                }
                variants(first: 1) {
                  edges {
                    node {
                      id
                      title
                    }
                  }
                }
              }
            }
          }
        }`;

        console.log('[ProductsSection] Sending GraphQL request...');

        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Shopify-Storefront-Access-Token': token,
          },
          body: JSON.stringify({ query }),
        });

        const text = await res.text();
        console.log('[ProductsSection] Response status:', res.status);
        console.log('[ProductsSection] Raw response body:', text);

        let json;
        try {
          json = JSON.parse(text);
        } catch {
          console.error('[ProductsSection] Response is not JSON:', text);
          setError(`Non-JSON response (status ${res.status}): ${text.substring(0, 300)}`);
          setIsLoading(false);
          return;
        }

        console.log('[ProductsSection] Parsed JSON:', JSON.stringify(json, null, 2));

        if (json.errors) {
          const fullError = JSON.stringify(json.errors, null, 2);
          console.error('[ProductsSection] GraphQL errors (full):', fullError);
          setError(`Shopify API error: ${fullError}`);
          setIsLoading(false);
          return;
        }

        const edges: { node: ShopifyProduct }[] = json?.data?.products?.edges || [];
        console.log('[ProductsSection] Product count:', edges.length);

        if (edges.length === 0) {
          console.warn('[ProductsSection] API returned 0 products.');
          setError('Shopify returned 0 products. Check that products are published to your Headless sales channel.');
          setIsLoading(false);
          return;
        }

        const mapped: Product[] = edges.map(({ node: p }) => ({
          name: p.title,
          price: `$${parseFloat(p.priceRange.minVariantPrice.amount).toFixed(2)}`,
          image: p.images.edges[0]?.node.url || '/products/plush.png',
          category: p.productType || 'General',
          variantId: p.variants.edges[0]?.node.id,
          handle: p.handle,
        }));

        console.log('[ProductsSection] Mapped products:', mapped);
        setProducts(mapped);
      } catch (err) {
        console.error('[ProductsSection] Fetch failed:', err);
        setError(`Fetch failed: ${err instanceof Error ? err.message : String(err)}`);
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
  }, []);

  /* ── Animate cards ─────────────────────────────────────────── */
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
    if (products.length > 0) {
      animateCards();
    }
  }, [products, animateCards]);

  return (
    <section
      className="products-section"
      ref={sectionRef}
      id="collection"
      aria-labelledby="products-heading"
    >
      <div className="products-section__inner">
        <h2 className="products-section__title" id="products-heading">
          Featured Collection
        </h2>
        <p className="products-section__subtitle">
          Explore our magical world of premium collectibles
        </p>

        <div className="products-section__grid" ref={gridRef}>
          {isLoading ? (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>
              Loading products from Shopify...
            </p>
          ) : error ? (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>
              {error}
            </p>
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
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>
              No products available.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
