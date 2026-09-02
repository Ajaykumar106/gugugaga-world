'use server';

import { getProducts } from '@/lib/shopify';

export async function fetchAllProducts() {
  try {
    const products = await getProducts(250);
    return { success: true, products };
  } catch (error) {
    console.error("Failed to fetch products:", error);
    return { success: false, products: [] };
  }
}

export async function searchProducts(query: string) {
  try {
    const products = await getProducts(24, query);
    return { success: true, products };
  } catch (error) {
    console.error("Failed to search products:", error);
    return { success: false, products: [] };
  }
}
