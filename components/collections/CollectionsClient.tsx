"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '../CartContext';
import { useCurrency } from '../CurrencyContext';

interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  price: string;
  image: string;
  variantId?: string;
  productType?: string;
}

export default function CollectionsClient({ initialProducts, collectionTitle, collectionDescription, initialCategory = 'All', initialSearchQuery = '' }: { initialProducts?: any[], collectionTitle?: string, collectionDescription?: string, initialCategory?: string, initialSearchQuery?: string }) {
  const { addItem } = useCart();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [addingId, setAddingId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  const getProductCategory = (title: string, type: string) => {
    const t = title.toLowerCase();
    const pType = type.toLowerCase();
    
    // Check specific types first
    if (t.includes('keychain') || pType.includes('keychain') || t.includes('ring')) return 'Keychains';
    if (t.includes('plush') || pType.includes('plush') || t.includes('toy') || t.includes('doll') || t.includes('bear')) return 'Plushies';
    if (t.includes('hoodie') || t.includes('shirt') || t.includes('scarf') || t.includes('apparel') || t.includes('cloth') || t.includes('wear') || t.includes('sweater') || t.includes('jacket')) return 'Apparel';
    
    // Fallback to Accessories
    return 'Accessories';
  };



  const { formatPrice } = useCurrency();

  const mapShopifyProducts = (items: any[]) => {
    return items.map((p) => {
      const variantId = p.variants?.[0]?.id || "";

      return {
        id: p.id,
        handle: p.handle,
        title: p.title,
        description: p.description || "",
        price: p.price?.amount ? formatPrice(p.price.amount, p.price.currencyCode || 'USD') : "Price Unavailable",
        compareAtPrice: p.compareAtPrice?.amount ? formatPrice(p.compareAtPrice.amount, p.compareAtPrice.currencyCode || 'USD') : null,
        image: p.image || p.featuredImage?.url || "",
        variantId,
        productType: p.productType || "",
        category: getProductCategory(p.title, p.productType || ""),
      };
    });
  };

  const products = initialProducts && initialProducts.length > 0
    ? mapShopifyProducts(initialProducts)
    : [];

  const categories = ['All', 'Plushies', 'Apparel', 'Keychains', 'Accessories'];

  const filteredProducts = products.filter((p: any) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = !initialSearchQuery || 
      p.title.toLowerCase().includes(initialSearchQuery.toLowerCase()) || 
      p.description.toLowerCase().includes(initialSearchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = async (e: React.MouseEvent, productId: string) => {
    e.preventDefault();
    e.stopPropagation();
    
    const product = products.find(p => p.id === productId);
    let variantId = product?.variantId || "";
    
    if (!variantId) return;
    
    if (!variantId) return;

    setAddingId(productId);
    try {
      await addItem(variantId, 1);
    } catch (err) {
      console.error(err);
    } finally {
      // Keep added state for 1 second
      setTimeout(() => {
        setAddingId(null);
      }, 1000);
    }
  };



  return (
    <div className="min-h-screen bg-background font-body-md text-elegant-charcoal">
      {/* Hero Context */}
      <section className="relative pt-12 pb-8 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1 rounded-full bg-digital-lavender text-primary font-label-lg text-label-lg mb-4">
              New Arrivals
            </span>
            <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg leading-tight mb-4 capitalize">
              {collectionTitle || "Our Collection"}
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              {collectionDescription || "Discover our exclusive products, crafted with quality and care."}
            </p>
          </div>
          <div className="flex gap-4 pb-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${viewMode === 'grid' ? 'bg-elegant-charcoal text-warm-cream border-elegant-charcoal' : 'border-outline-variant hover:bg-surface-container-highest'}`}
            >
              <span className="material-symbols-outlined">grid_view</span>
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-colors ${viewMode === 'list' ? 'bg-elegant-charcoal text-warm-cream border-elegant-charcoal' : 'border-outline-variant hover:bg-surface-container-highest'}`}
            >
              <span className="material-symbols-outlined">filter_list</span>
            </button>
          </div>
        </div>
      </section>

      {/* Filter Row */}
      {categories.length > 1 && (
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto mb-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-4 hide-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`whitespace-nowrap px-6 py-2 rounded-full font-label-lg text-sm tracking-wider uppercase transition-all duration-300 border-2 ${
                  activeCategory === cat 
                    ? 'border-elegant-charcoal bg-elegant-charcoal text-white shadow-md' 
                    : 'border-outline-variant/50 bg-white text-elegant-charcoal hover:border-elegant-charcoal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Product Grid / List view */}
      <section className="py-4 px-margin-mobile md:px-margin-desktop max-w-container-max-width mx-auto">
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-gutter">
            {filteredProducts.length === 0 ? (
              <div className="col-span-full py-20 text-center">
                <p className="font-body-lg text-on-surface-variant text-xl">No products found for this category.</p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white border border-outline-variant/30 overflow-hidden rounded-xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
                  <Link href={`/products/${product.handle}`} className="flex flex-col h-full">
                    <div className="relative aspect-square overflow-hidden bg-surface-container-low">
                      {product.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img 
                          alt={product.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          src={product.image} 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-outline-variant/20">
                          <span className="material-symbols-outlined text-4xl text-on-surface-variant">image</span>
                        </div>
                      )}
                      <button 
                        onClick={(e) => handleAddToCart(e, product.id)}
                        className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all hover:scale-110 text-elegant-charcoal hover:bg-elegant-charcoal hover:text-white"
                      >
                        <span className="material-symbols-outlined">{addingId === product.id ? 'check' : 'shopping_bag'}</span>
                      </button>
                    </div>
                    <div className="p-3 md:p-5 flex flex-col flex-1">
                      <h4 className="font-headline-md text-sm md:text-base text-elegant-charcoal mb-1 md:mb-2 line-clamp-2">{product.title}</h4>
                      <div className="mt-auto pt-1 md:pt-2 flex items-center gap-2">
                        <span className="font-label-lg text-base md:text-lg text-elegant-charcoal font-bold">{product.price}</span>
                        {product.compareAtPrice && (
                          <span className="text-sm text-on-surface-variant line-through">{product.compareAtPrice}</span>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>
        ) : (
          /* List View */
          <div className="space-y-6">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center">
                <p className="font-body-lg text-on-surface-variant text-xl">No products found for this category.</p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <div key={product.id} className="group bg-white border border-outline-variant/30 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                  <Link href={`/products/${product.handle}`} className="flex flex-col md:flex-row items-stretch">
                    <div className="w-full md:w-64 h-64 md:h-auto relative overflow-hidden bg-surface-container-low shrink-0">
                      {product.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img 
                          alt={product.title} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                          src={product.image} 
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-outline-variant/20">
                          <span className="material-symbols-outlined text-4xl text-on-surface-variant">image</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                      <div>
                        <h3 className="font-headline-md text-xl md:text-2xl text-elegant-charcoal mb-3">{product.title}</h3>
                        <p className="text-on-surface-variant font-body-md text-base line-clamp-3 mb-6">{product.description}</p>
                      </div>
                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-3">
                          <span className="font-headline-md text-2xl text-elegant-charcoal font-bold">{product.price}</span>
                          {product.compareAtPrice && (
                            <span className="text-lg text-on-surface-variant line-through">{product.compareAtPrice}</span>
                          )}
                        </div>
                        <button 
                          onClick={(e) => handleAddToCart(e, product.id)}
                          className="px-8 py-3 rounded-full bg-elegant-charcoal text-white font-label-lg text-sm uppercase tracking-wider hover:bg-black transition-all shadow-md flex items-center gap-2"
                        >
                          <span className="material-symbols-outlined text-sm">{addingId === product.id ? 'check' : 'shopping_bag'}</span>
                          {addingId === product.id ? 'Added' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </Link>
                </div>
              ))
            )}
          </div>
        )}
      </section>


    </div>
  );
}
