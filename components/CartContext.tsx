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
import { MOCK_PRODUCTS } from '../lib/shopify';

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

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any>(null); // Shopify cart object
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useShopify, setUseShopify] = useState<boolean>(false);

  // Check connection status on mount and load saved cart
  useEffect(() => {
    async function checkConnection() {
      try {
        const enabled = await isShopifyEnabled();
        setUseShopify(enabled);
      } catch (err) {
        console.error('Failed to check Shopify configuration status:', err);
        setUseShopify(false);
      }
    }
    checkConnection();

    const savedCart = localStorage.getItem('shopify_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error('Error parsing saved cart:', e);
      }
    }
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

  // Helper for mock cart calculation
  const getMockProductInfo = (variantId: string) => {
    const product = MOCK_PRODUCTS.find(p => p.variants.some(v => v.id === variantId)) || MOCK_PRODUCTS[0];
    const variant = product.variants.find(v => v.id === variantId) || product.variants[0];
    return { product, variant };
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

  const addItem = useCallback(
    async (variantId: string, quantity = 1) => {
      setLoading(true);
      openCart(); // Show drawer instantly
      try {
        if (useShopify) {
          if (!cart || cart.id === 'mock-cart-id') {
            const newCart = await createCartAction(variantId, quantity);
            setCart(newCart);
          } else {
            const updated = await addToCartAction(cart.id, variantId, quantity);
            setCart(updated);
          }
        } else {
          // Fallback simulation
          const updatedCart = simulateAddMockItem(cart?.id === 'mock-cart-id' ? cart : null, variantId, quantity);
          setCart(updatedCart);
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
        alert('This is a demo checkout. Real checkout works when connected to Shopify in Vercel environment variables.');
      } else {
        window.location.href = checkoutUrl;
      }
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
