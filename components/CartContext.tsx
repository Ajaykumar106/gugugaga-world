// components/CartContext.tsx
'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  isShopifyEnabled,
  createCartAction,
  addToCartAction,
  updateCartLineAction,
  removeCartLineAction,
} from '@/app/actions/cart';

/**
 * CRITICAL FIX: Shopify generates checkoutUrl using the store's primary domain.
 * In a headless setup, the primary domain (gugugagaworld.com) points to Vercel,
 * so checkout lands on Vercel and returns 404.
 * We must rewrite the URL hostname to use the myshopify.com domain,
 * which is where Shopify actually serves the checkout pages.
 */
function forceMyshopifyCheckoutUrl(checkoutUrl: string | null): string | null {
  if (!checkoutUrl || checkoutUrl === '#mock-checkout') return checkoutUrl;
  const shopifyDomain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN || '';
  if (!shopifyDomain) return checkoutUrl;
  try {
    const clean = shopifyDomain.replace(/^https?:\/\//i, '').replace(/\/$/, '');
    // Ensure we use the myshopify.com hostname
    const myshopifyHost = clean.includes('myshopify.com')
      ? clean
      : `${clean}.myshopify.com`;
    const url = new URL(checkoutUrl);
    url.hostname = myshopifyHost;
    url.port = '';
    return url.toString();
  } catch {
    return checkoutUrl;
  }
}

interface CartContextType {
  cart: any;
  lines: any[];
  totalAmount: { amount: string; currencyCode: string };
  checkoutUrl: string | null;
  isOpen: boolean;
  loading: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  goToCheckout: () => void;
  itemCount: number;
}

const getMockProductInfo = (variantId: string) => {
  return {
    product: { title: "Demo Product", featuredImage: { url: "/images/hero.png" } },
    variant: { title: "Default Variant", price: { amount: "89.00", currencyCode: "USD" } }
  };
};

const simulateAddMockItem = (currentCart: any, variantId: string, quantity = 1) => {
  const { product, variant } = getMockProductInfo(variantId);
  let edges = currentCart?.lines?.edges ? [...currentCart.lines.edges] : [];
  const existingIndex = edges.findIndex((e: any) => e.node.merchandise.id === variantId);

  if (existingIndex > -1) {
    const existing = edges[existingIndex];
    edges[existingIndex] = {
      ...existing,
      node: {
        ...existing.node,
        quantity: existing.node.quantity + quantity,
      },
    };
  } else {
    edges.push({
      node: {
        id: `mock-line-${Date.now()}-${Math.random()}`,
        quantity,
        merchandise: {
          id: variantId,
          title: variant.title,
          price: variant.price,
          image: product.featuredImage,
          product: {
            title: product.title,
            featuredImage: product.featuredImage,
          },
        },
      },
    });
  }

  const total = edges.reduce((sum: number, edge: any) => {
    return sum + (parseFloat(edge.node.merchandise.price.amount) * edge.node.quantity);
  }, 0);

  return {
    id: currentCart?.id || 'mock-cart-id',
    checkoutUrl: '#mock-checkout',
    lines: { edges },
    cost: {
      totalAmount: {
        amount: total.toFixed(2),
        currencyCode: 'USD',
      },
    },
  };
};

const simulateUpdateMockItem = (currentCart: any, lineId: string, quantity: number) => {
  let edges = currentCart?.lines?.edges ? [...currentCart.lines.edges] : [];
  const index = edges.findIndex((e: any) => e.node.id === lineId);
  if (index > -1) {
    edges[index] = {
      ...edges[index],
      node: {
        ...edges[index].node,
        quantity,
      },
    };
  }

  const total = edges.reduce((sum: number, edge: any) => {
    return sum + (parseFloat(edge.node.merchandise.price.amount) * edge.node.quantity);
  }, 0);

  return {
    id: currentCart.id,
    checkoutUrl: '#mock-checkout',
    lines: { edges },
    cost: {
      totalAmount: {
        amount: total.toFixed(2),
        currencyCode: 'USD',
      },
    },
  };
};

const simulateRemoveMockItem = (currentCart: any, lineId: string) => {
  let edges = currentCart?.lines?.edges ? [...currentCart.lines.edges] : [];
  edges = edges.filter((e: any) => e.node.id !== lineId);

  const total = edges.reduce((sum: number, edge: any) => {
    return sum + (parseFloat(edge.node.merchandise.price.amount) * edge.node.quantity);
  }, 0);

  return {
    id: currentCart.id,
    checkoutUrl: '#mock-checkout',
    lines: { edges },
    cost: {
      totalAmount: {
        amount: total.toFixed(2),
        currencyCode: 'USD',
      },
    },
  };
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any>(null); // Shopify cart object
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useShopify, setUseShopify] = useState<boolean>(false);

  // Check connection status on mount and load saved cart
  useEffect(() => {
    let active = true;
    async function checkConnection() {
      try {
        const enabled = await isShopifyEnabled();
        if (active) setUseShopify(enabled);
      } catch (err) {
        console.error('Failed to check Shopify configuration status:', err);
        if (active) setUseShopify(false);
      }
    }
    checkConnection();

    const timer = setTimeout(() => {
      const savedCart = localStorage.getItem('shopify_cart');
      if (savedCart && active) {
        try {
          const parsedCart = JSON.parse(savedCart);
          // Only load the saved cart if it's not a mock cart OR if Shopify is disabled
          if (parsedCart.id !== 'mock-cart-id') {
            setCart(parsedCart);
          }
        } catch (e) {
          console.error('Error parsing saved cart:', e);
        }
      }
    }, 0);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    if (cart) {
      localStorage.setItem('shopify_cart', JSON.stringify(cart));
    }
  }, [cart]);

  const lines = cart?.lines?.edges?.map((e: any) => e.node) ?? [];
  const totalAmount = cart?.cost?.totalAmount ?? { amount: '0.00', currencyCode: 'USD' };
  const checkoutUrl = cart?.checkoutUrl ?? null;

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = useCallback(
    async (variantId: string, quantity = 1) => {
      setLoading(true);
      openCart(); // Show drawer instantly
      try {
        if (useShopify) {
          if (!cart || cart.id === 'mock-cart-id') {
            const newCart = await createCartAction(variantId, quantity);
            // Fix checkout URL to use myshopify.com domain
            if (newCart) newCart.checkoutUrl = forceMyshopifyCheckoutUrl(newCart.checkoutUrl);
            setCart(newCart);
          } else {
            const updated = await addToCartAction(cart.id, variantId, quantity);
            if (updated) updated.checkoutUrl = forceMyshopifyCheckoutUrl(updated.checkoutUrl);
            setCart(updated);
          }
        } else {
          // Fallback simulation
          const updatedCart = simulateAddMockItem(cart?.id === 'mock-cart-id' ? cart : null, variantId, quantity);
          setCart(updatedCart);
        }
      } catch (e) {
        console.error('addItem error:', e);
        alert('Failed to add item to cart. Please check your connection or try again.');
      } finally {
        setLoading(false);
      }
    },
    [cart, useShopify]
  );

  const updateItem = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart) return;
      setLoading(true);
      try {
        if (useShopify && cart.id !== 'mock-cart-id') {
          const updated = await updateCartLineAction(cart.id, lineId, quantity);
          if (updated) updated.checkoutUrl = forceMyshopifyCheckoutUrl(updated.checkoutUrl);
          setCart(updated);
        } else {
          const updatedCart = simulateUpdateMockItem(cart, lineId, quantity);
          setCart(updatedCart);
        }
      } catch (e) {
        console.error('updateItem error:', e);
      } finally {
        setLoading(false);
      }
    },
    [cart, useShopify]
  );

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cart) return;
      setLoading(true);
      try {
        if (useShopify && cart.id !== 'mock-cart-id') {
          const updated = await removeCartLineAction(cart.id, lineId);
          if (updated) updated.checkoutUrl = forceMyshopifyCheckoutUrl(updated.checkoutUrl);
          setCart(updated);
        } else {
          const updatedCart = simulateRemoveMockItem(cart, lineId);
          setCart(updatedCart);
        }
      } catch (e) {
        console.error('removeItem error:', e);
      } finally {
        setLoading(false);
      }
    },
    [cart, useShopify]
  );

  const goToCheckout = () => {
    if (checkoutUrl) {
      if (checkoutUrl === '#mock-checkout') {
        alert('Checkout requires valid Shopify API keys. If you just set them up, try clearing your cart and adding items again.');
        console.warn('Checkout requires Shopify API keys.');
      } else {
        window.location.href = checkoutUrl;
      }
    } else {
      alert('Checkout URL is not available. Please try adding the item to cart again.');
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        lines,
        totalAmount,
        checkoutUrl,
        isOpen,
        loading,
        openCart,
        closeCart,
        addItem,
        updateItem,
        removeItem,
        goToCheckout,
        itemCount: lines.reduce((sum: number, l: any) => sum + l.quantity, 0),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be inside CartProvider');
  return ctx;
};
