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

function forceMyshopifyCheckoutUrl(checkoutUrl: string | null): string | null {
  if (!checkoutUrl) return checkoutUrl;

  const MYSHOPIFY_HOST = 'hnx15w-m0.myshopify.com';

  try {
    if (checkoutUrl.startsWith('/')) {
      return `https://${MYSHOPIFY_HOST}${checkoutUrl}`;
    }

    const url = new URL(checkoutUrl);
    if (url.hostname !== MYSHOPIFY_HOST) {
      url.hostname = MYSHOPIFY_HOST;
      url.port = '';
    }
    return url.toString();
  } catch {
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

        if (enabled && savedCartId) {
          const recovered = await getCartAction(savedCartId);
          if (active && recovered) {
            recovered.checkoutUrl = forceMyshopifyCheckoutUrl(recovered.checkoutUrl);
            setCart(recovered);
          } else if (active) {
            localStorage.removeItem(CART_STORAGE_KEY);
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
    if (cart?.id) {
      localStorage.setItem(CART_STORAGE_KEY, cart.id);
    } else {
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
      if (!useShopify || !variantId) {
        openCart();
        return;
      }
      setLoading(true);
      openCart();
      try {
        const newCart = !cart
          ? await createCartAction(variantId, quantity)
          : await addToCartAction(cart.id, variantId, quantity);
        if (newCart) {
          newCart.checkoutUrl = forceMyshopifyCheckoutUrl(newCart.checkoutUrl);
          setCart(newCart);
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
      if (!cart || !useShopify) return;
      setLoading(true);
      try {
        const updated = await updateCartLineAction(cart.id, lineId, quantity);
        if (updated) {
          updated.checkoutUrl = forceMyshopifyCheckoutUrl(updated.checkoutUrl);
          setCart(updated);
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
      if (!cart || !useShopify) return;
      setLoading(true);
      try {
        const updated = await removeCartLineAction(cart.id, lineId);
        if (updated) {
          updated.checkoutUrl = forceMyshopifyCheckoutUrl(updated.checkoutUrl);
          setCart(updated);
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
    if (!url) return;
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
