'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from '@/components/ProductCard';
import { getProducts } from '@/lib/shopify';
import { useSound } from '@/components/SoundContext';
import './ProductsSection.css';

/* ------------------------------------------------------------------ */
/*  Register GSAP plugin (idempotent)                                  */
/* ------------------------------------------------------------------ */

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  Static data                                                        */
/* ------------------------------------------------------------------ */

interface Product {
  name: string;
  price: string;
  image: string;
  category: string;
  variantId?: string;
  handle: string;
}



/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [isLoading, setIsLoading] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const { playClickSound } = useSound();

  useEffect(() => {
    async function loadShopifyProducts() {
      try {
        const shopifyData = await getProducts();
        if (shopifyData && shopifyData.length > 0) {
          const mapped = shopifyData.map((p) => ({
            name: p.title,
            price: `$${p.priceRange.minVariantPrice.amount}`,
            image: p.images.edges[0]?.node.url || '/products/plush.png',
            category: p.productType || 'Collectibles',
            variantId: p.variants.edges[0]?.node.id,
            handle: p.handle,
          }));
          setProducts(mapped);
          // Build dynamic category tabs from actual Shopify data
          const uniqueCategories = ['All', ...Array.from(new Set(mapped.map(p => p.category)))];
          setCategories(uniqueCategories);
        }
      } catch (err) {
        console.error('Failed to load Shopify products', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadShopifyProducts();
  }, []);

  /* ── Derived filtered list ────────────────────────────────── */
  const filteredProducts =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory);

  /* ── Animate cards whenever the filtered list changes ─────── */
  const animateCards = useCallback(() => {
    if (!gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.products-section__card-wrapper');
    if (cards.length === 0) return;

    /* Kill any previous tween to avoid conflicts */
    tweenRef.current?.kill();

    /* Reset to initial hidden state */
    gsap.set(cards, { opacity: 0, y: 40 });

    /* Staggered reveal */
    tweenRef.current = gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      delay: 0.05,
    });
  }, []);

  /* ── ScrollTrigger: first reveal on scroll ───────────────── */
  useEffect(() => {
    if (!sectionRef.current || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll('.products-section__card-wrapper');
    if (cards.length === 0) return;

    /* Ensure cards start hidden */
    gsap.set(cards, { opacity: 0, y: 40 });

    triggerRef.current = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => animateCards(),
    });

    return () => {
      triggerRef.current?.kill();
      tweenRef.current?.kill();
    };
    // Run only on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ── Re-animate when filter changes (after initial mount) ── */
  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    animateCards();
  }, [activeCategory, animateCards]);

  /* ── Render ───────────────────────────────────────────────── */
  return (
    <section
      className="products-section"
      ref={sectionRef}
      id="collection"
      aria-labelledby="products-heading"
    >
      <div className="products-section__inner">
        {/* ── Header ──────────────────────────────────── */}
        <h2 className="products-section__title" id="products-heading">
          Featured Collection
        </h2>
        <p className="products-section__subtitle">
          Explore our magical world of premium collectibles
        </p>

        {/* ── Filter Tabs ─────────────────────────────── */}
        <div className="products-section__filters" role="tablist" aria-label="Filter by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat}
              className={`products-section__filter-btn${
                activeCategory === cat ? ' products-section__filter-btn--active' : ''
              }`}
              onClick={() => {
                playClickSound();
                setActiveCategory(cat);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── Product Grid ────────────────────────────── */}
        <div className="products-section__grid" ref={gridRef}>
          {isLoading ? (
            <p className="products-section__empty" style={{ gridColumn: '1 / -1' }}>
              Loading magical items from Shopify...
            </p>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div key={product.name} className="products-section__card-wrapper">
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
              No products found in this category.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
