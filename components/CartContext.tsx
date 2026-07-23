// components/CartContext.tsx
'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  isShopifyEnabled,
  createCartAction,
  getCartAction,
  addToCartAction,
  updateCartLineAction,
  removeCartLineAction,
} from '@/app/actions/cart';

// ─── Checkout URL Helper ────────────────────────────────────────────────────

/**
 * CRITICAL: Shopify generates checkoutUrl using the store's PRIMARY domain.
 * In a headless setup that primary domain (gugugagaworld.com) points to Vercel,
 * so checkout lands on Vercel and returns 404.
 * We rewrite the URL hostname to the myshopify.com domain where Shopify
 * actually serves the checkout pages.
 */
function forceMyshopifyCheckoutUrl(checkoutUrl: string | null): string | null {
  if (!checkoutUrl || checkoutUrl === '#mock-checkout') return checkoutUrl;
  
  // HARDCODE: The .myshopify.com domain where Shopify serves checkout.
  // process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN may be empty on the client if
  // Vercel env var uses a non-NEXT_PUBLIC name, so we hardcode it here.
  const MYSHOPIFY_HOST = 'puffy-penguin.myshopify.com';

  try {
    // If Shopify returns a relative URL (e.g. /cart/c/...)
    if (checkoutUrl.startsWith('/')) {
      return `https://${MYSHOPIFY_HOST}${checkoutUrl}`;
    }

    const url = new URL(checkoutUrl);
    // Always rewrite to the myshopify domain
    if (url.hostname !== MYSHOPIFY_HOST) {
      url.hostname = MYSHOPIFY_HOST;
      url.port = '';
    }
    return url.toString();
  } catch {
    // Last resort: prefix the raw string
    return `https://${MYSHOPIFY_HOST}${checkoutUrl.startsWith('/') ? '' : '/'}${checkoutUrl}`;
  }
}

// ─── Types ──────────────────────────────────────────────────────────────────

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

const CART_STORAGE_KEY = 'gg_cart_id';

// ─── Mock helpers (used when Shopify is not configured) ─────────────────────

const simulateAddMockItem = (currentCart: any, variantId: string, quantity = 1) => {
  let edges = currentCart?.lines?.edges ? [...currentCart.lines.edges] : [];
  const existingIndex = edges.findIndex((e: any) => e.node.merchandise.id === variantId);
  if (existingIndex > -1) {
    edges[existingIndex] = {
      ...edges[existingIndex],
      node: { ...edges[existingIndex].node, quantity: edges[existingIndex].node.quantity + quantity },
    };
  } else {
    edges.push({
      node: {
        id: `mock-line-${Date.now()}`,
        quantity,
        merchandise: {
          id: variantId,
          title: 'Default Variant',
          price: { amount: '89.00', currencyCode: 'USD' },
          image: { url: '/images/hero.png' },
          product: { title: 'Demo Product', featuredImage: { url: '/images/hero.png' } },
        },
      },
    });
  }
  const total = edges.reduce(
    (sum: number, e: any) => sum + parseFloat(e.node.merchandise.price.amount) * e.node.quantity,
    0
  );
  return {
    id: 'mock-cart-id',
    checkoutUrl: '#mock-checkout',
    lines: { edges },
    cost: { totalAmount: { amount: total.toFixed(2), currencyCode: 'USD' } },
  };
};

const simulateUpdateMockItem = (currentCart: any, lineId: string, quantity: number) => {
  let edges = currentCart?.lines?.edges ? [...currentCart.lines.edges] : [];
  const idx = edges.findIndex((e: any) => e.node.id === lineId);
  if (idx > -1) edges[idx] = { ...edges[idx], node: { ...edges[idx].node, quantity } };
  const total = edges.reduce(
    (sum: number, e: any) => sum + parseFloat(e.node.merchandise.price.amount) * e.node.quantity,
    0
  );
  return { ...currentCart, lines: { edges }, cost: { totalAmount: { amount: total.toFixed(2), currencyCode: 'USD' } } };
};

const simulateRemoveMockItem = (currentCart: any, lineId: string) => {
  const edges = (currentCart?.lines?.edges || []).filter((e: any) => e.node.id !== lineId);
  const total = edges.reduce(
    (sum: number, e: any) => sum + parseFloat(e.node.merchandise.price.amount) * e.node.quantity,
    0
  );
  return { ...currentCart, lines: { edges }, cost: { totalAmount: { amount: total.toFixed(2), currencyCode: 'USD' } } };
};

// ─── Context ─────────────────────────────────────────────────────────────────

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useShopify, setUseShopify] = useState<boolean>(false);
  const [initialized, setInitialized] = useState(false);

  // ── Boot: check Shopify and restore cart from saved cart ID ──────────────
  useEffect(() => {
    let active = true;

    async function boot() {
      try {
        const enabled = await isShopifyEnabled();
        if (!active) return;
        setUseShopify(enabled);

        const savedCartId = localStorage.getItem(CART_STORAGE_KEY);

        if (enabled && savedCartId && savedCartId !== 'mock-cart-id') {
          // Recover the real Shopify cart — this is what keeps cart alive after page refresh
          const recovered = await getCartAction(savedCartId);
          if (active && recovered) {
            recovered.checkoutUrl = forceMyshopifyCheckoutUrl(recovered.checkoutUrl);
            setCart(recovered);
          }
        }
      } catch (err) {
        console.error('Cart boot failed:', err);
      } finally {
        if (active) setInitialized(true);
      }
    }

    boot();
    return () => { active = false; };
  }, []);

  // ── Persist cart ID to localStorage whenever cart changes ────────────────
  useEffect(() => {
    if (!initialized) return;
    if (cart?.id && cart.id !== 'mock-cart-id') {
      localStorage.setItem(CART_STORAGE_KEY, cart.id);
    } else if (!cart) {
      localStorage.removeItem(CART_STORAGE_KEY);
    }
  }, [cart, initialized]);

  const lines = cart?.lines?.edges?.map((e: any) => e.node) ?? [];
  const totalAmount = cart?.cost?.totalAmount ?? { amount: '0.00', currencyCode: 'USD' };
  const checkoutUrl = cart?.checkoutUrl ?? null;

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem = useCallback(
    async (variantId: string, quantity = 1) => {
      setLoading(true);
      openCart();
      try {
        if (useShopify) {
          let newCart: any;
          if (!cart || cart.id === 'mock-cart-id') {
            newCart = await createCartAction(variantId, quantity);
          } else {
            newCart = await addToCartAction(cart.id, variantId, quantity);
          }
          if (newCart) {
            newCart.checkoutUrl = forceMyshopifyCheckoutUrl(newCart.checkoutUrl);
            setCart(newCart);
          }
        } else {
          const mockCart = simulateAddMockItem(cart, variantId, quantity);
          setCart(mockCart);
        }
      } catch (e) {
        console.error('addItem error:', e);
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
          if (updated) {
            updated.checkoutUrl = forceMyshopifyCheckoutUrl(updated.checkoutUrl);
            setCart(updated);
          }
        } else {
          setCart(simulateUpdateMockItem(cart, lineId, quantity));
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
          if (updated) {
            updated.checkoutUrl = forceMyshopifyCheckoutUrl(updated.checkoutUrl);
            setCart(updated);
          }
        } else {
          setCart(simulateRemoveMockItem(cart, lineId));
        }
      } catch (e) {
        console.error('removeItem error:', e);
      } finally {
        setLoading(false);
      }
    },
    [cart, useShopify]
  );

  const goToCheckout = useCallback(() => {
    const url = forceMyshopifyCheckoutUrl(checkoutUrl);
    if (!url || url === '#mock-checkout') {
      alert('Checkout requires valid Shopify credentials. Please check your Vercel environment variables.');
      return;
    }
    window.location.href = url;
  }, [checkoutUrl]);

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
