// components/CartContext.tsx
'use client';

import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import {
  isShopifyEnabled,
  createCartAction,
  getCartAction,
  addToCartAction,
  updateCartLineAction,
  removeCartLineAction,
  getCreatorSupportVariantAction,
} from '@/app/actions/cart';
import {
  normalizeCheckoutUrl,
  type ShopifyCart,
  type ShopifyCartLine,
  type ShopifyMoney,
} from '@/lib/shopify-types';

const SUPPORT_HANDLES = new Set([
  'buy-gugu-gaga-a-coffee',
  'gugu-gaga-coffee-support',
  'support-gugu-gaga',
]);

interface CartContextType {
  cart: ShopifyCart | null;
  lines: ShopifyCartLine[];
  productLines: ShopifyCartLine[];
  supportLine: ShopifyCartLine | null;
  supportVariantId: string | null;
  supportAmountDollars: number;
  setSupportAmount: (dollars: number) => Promise<void>;
  totalAmount: ShopifyMoney;
  checkoutUrl: string | null;
  isOpen: boolean;
  loading: boolean;
  error: string | null;
  openCart: () => void;
  closeCart: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  goToCheckout: () => void;
  itemCount: number;
}

const CART_STORAGE_KEY = 'gg_cart_id';

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [supportVariantId, setSupportVariantId] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useShopify, setUseShopify] = useState<boolean>(false);
  const [initialized, setInitialized] = useState(false);

  // Boot: verify Shopify connection, fetch optional $1 coffee support variant, and restore active cart
  useEffect(() => {
    let active = true;

    async function boot() {
      try {
        const [enabled, supportInfo] = await Promise.all([
          isShopifyEnabled(),
          getCreatorSupportVariantAction().catch(() => null),
        ]);
        if (!active) return;
        setUseShopify(enabled);
        if (supportInfo?.variantId) {
          setSupportVariantId(supportInfo.variantId);
        }

        const savedCartId = localStorage.getItem(CART_STORAGE_KEY);
        if (enabled && savedCartId && !savedCartId.startsWith('mock-')) {
          const recovered = await getCartAction(savedCartId);
          if (active) {
            if (recovered) {
              setCart({
                ...recovered,
                checkoutUrl: normalizeCheckoutUrl(recovered.checkoutUrl),
              });
            } else {
              localStorage.removeItem(CART_STORAGE_KEY);
            }
          }
        } else if (savedCartId?.startsWith('mock-')) {
          localStorage.removeItem(CART_STORAGE_KEY);
        }
      } catch (err) {
        console.error('Cart boot failed:', err);
      } finally {
        if (active) setInitialized(true);
      }
    }

    boot();
    return () => {
      active = false;
    };
  }, []);

  // Persist active Shopify cart ID
  useEffect(() => {
    if (!initialized) return;
    if (cart?.id) {
      localStorage.setItem(CART_STORAGE_KEY, cart.id);
    } else {
      localStorage.removeItem(CART_STORAGE_KEY);
    }
  }, [cart, initialized]);

  const lines = useMemo(() => cart?.lines?.edges?.map((e) => e.node) ?? [], [cart]);

  const isSupportCartLine = useCallback(
    (line: ShopifyCartLine) => {
      if (supportVariantId && line.merchandise.id === supportVariantId) return true;
      const handle = (line.merchandise.product?.handle || '').toLowerCase();
      return SUPPORT_HANDLES.has(handle);
    },
    [supportVariantId]
  );

  const supportLine = useMemo(
    () => lines.find((l) => isSupportCartLine(l)) || null,
    [lines, isSupportCartLine]
  );

  const productLines = useMemo(
    () => lines.filter((l) => !isSupportCartLine(l)),
    [lines, isSupportCartLine]
  );

  const supportAmountDollars = supportLine
    ? Math.min(10, Math.max(1, supportLine.quantity))
    : 0;

  const totalAmount: ShopifyMoney = cart?.cost?.totalAmount ?? {
    amount: '0.00',
    currencyCode: 'USD',
  };
  const checkoutUrl = normalizeCheckoutUrl(cart?.checkoutUrl);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    async (variantId: string, quantity = 1) => {
      if (!variantId) return;
      setError(null);
      setLoading(true);
      openCart();

      try {
        const shopifyReady = useShopify || (await isShopifyEnabled());
        if (!shopifyReady) {
          setError('Store checkout is currently being configured. Please try again shortly.');
          return;
        }
        if (!useShopify) setUseShopify(true);

        let updatedCart: ShopifyCart | null = null;
        if (!cart?.id) {
          updatedCart = await createCartAction(variantId, quantity);
        } else {
          try {
            updatedCart = await addToCartAction(cart.id, variantId, quantity);
          } catch {
            localStorage.removeItem(CART_STORAGE_KEY);
            updatedCart = await createCartAction(variantId, quantity);
          }
        }

        if (updatedCart) {
          setCart({
            ...updatedCart,
            checkoutUrl: normalizeCheckoutUrl(updatedCart.checkoutUrl),
          });
        }
      } catch (err) {
        console.error('addItem error:', err);
        setError('Could not add item to cart. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [cart, useShopify, openCart]
  );

  const updateItem = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart?.id) return;
      setError(null);
      setLoading(true);
      try {
        const updated = await updateCartLineAction(cart.id, lineId, quantity);
        if (updated) {
          setCart({
            ...updated,
            checkoutUrl: normalizeCheckoutUrl(updated.checkoutUrl),
          });
        }
      } catch (err) {
        console.error('updateItem error:', err);
        setError('Could not update quantity. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [cart]
  );

  const removeItem = useCallback(
    async (lineId: string) => {
      if (!cart?.id) return;
      setError(null);
      setLoading(true);
      try {
        const updated = await removeCartLineAction(cart.id, lineId);
        if (updated) {
          setCart({
            ...updated,
            checkoutUrl: normalizeCheckoutUrl(updated.checkoutUrl),
          });
        }
      } catch (err) {
        console.error('removeItem error:', err);
        setError('Could not remove item. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [cart]
  );

  // Add, adjust ($1..$10), or remove ($0) the Buy Gugu Gaga a Coffee support line directly on Shopify Cart
  const setSupportAmount = useCallback(
    async (rawDollars: number) => {
      const clamped = rawDollars <= 0 ? 0 : Math.min(10, Math.max(1, Math.round(rawDollars)));
      setError(null);

      let resolvedVariantId = supportVariantId;
      if (!resolvedVariantId && clamped > 0) {
        const info = await getCreatorSupportVariantAction().catch(() => null);
        if (info?.variantId) {
          resolvedVariantId = info.variantId;
          setSupportVariantId(info.variantId);
        }
      }

      if (clamped === 0) {
        if (supportLine && cart?.id) {
          await removeItem(supportLine.id);
        }
        return;
      }

      if (!resolvedVariantId) {
        return;
      }

      setLoading(true);
      try {
        let updated: ShopifyCart | null = null;
        if (!cart?.id) {
          updated = await createCartAction(resolvedVariantId, clamped);
        } else if (supportLine) {
          updated = await updateCartLineAction(cart.id, supportLine.id, clamped);
        } else {
          updated = await addToCartAction(cart.id, resolvedVariantId, clamped);
        }
        if (updated) {
          setCart({
            ...updated,
            checkoutUrl: normalizeCheckoutUrl(updated.checkoutUrl),
          });
        }
      } catch (err) {
        console.error('setSupportAmount error:', err);
        setError('Could not update coffee support amount. Please try again.');
      } finally {
        setLoading(false);
      }
    },
    [cart?.id, supportLine, supportVariantId, removeItem]
  );

  const goToCheckout = useCallback(() => {
    const url = normalizeCheckoutUrl(cart?.checkoutUrl);
    if (!url) {
      setError('Checkout is not ready yet. Please try refreshing your cart.');
      return;
    }
    window.location.href = url;
  }, [cart?.checkoutUrl]);

  return (
    <CartContext.Provider
      value={{
        cart,
        lines,
        productLines,
        supportLine,
        supportVariantId,
        supportAmountDollars,
        setSupportAmount,
        totalAmount,
        checkoutUrl,
        isOpen,
        loading,
        error,
        openCart,
        closeCart,
        addItem,
        updateItem,
        removeItem,
        goToCheckout,
        itemCount: productLines.reduce((sum, l) => sum + l.quantity, 0),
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
