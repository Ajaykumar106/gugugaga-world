'use server';

import {
  createCart as shopifyCreateCart,
  getCart as shopifyGetCart,
  addToCart as shopifyAddToCart,
  updateCartLine as shopifyUpdateCartLine,
  removeCartLine as shopifyRemoveCartLine,
} from '@/lib/shopify';

export async function isShopifyEnabled(): Promise<boolean> {
  const domain =
    process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ||
    process.env.SHOPIFY_DOMAIN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN ||
    process.env.SHOPIFY_STORE_DOMAIN;
  const token =
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_TOKEN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  return !!(domain && token);
}

export async function createCartAction(variantId?: string, quantity = 1) {
  try {
    return await shopifyCreateCart(variantId, quantity);
  } catch (error) {
    console.error('createCartAction failed:', error);
    throw error;
  }
}

export async function getCartAction(cartId: string) {
  try {
    return await shopifyGetCart(cartId);
  } catch (error) {
    console.error('getCartAction failed:', error);
    return null;
  }
}

export async function addToCartAction(cartId: string, variantId: string, quantity = 1) {
  try {
    return await shopifyAddToCart(cartId, variantId, quantity);
  } catch (error) {
    console.error('addToCartAction failed:', error);
    throw error;
  }
}

export async function updateCartLineAction(cartId: string, lineId: string, quantity: number) {
  try {
    return await shopifyUpdateCartLine(cartId, lineId, quantity);
  } catch (error) {
    console.error('updateCartLineAction failed:', error);
    throw error;
  }
}

export async function removeCartLineAction(cartId: string, lineId: string) {
  try {
    return await shopifyRemoveCartLine(cartId, lineId);
  } catch (error) {
    console.error('removeCartLineAction failed:', error);
    throw error;
  }
}
