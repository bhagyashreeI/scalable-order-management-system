import type { Product } from "../types/product";

const API_URL = import.meta.env.VITE_API_URL;

export async function getProducts(
  signal?: AbortSignal,
): Promise<Product[]> {
  const response = await fetch(
    `${API_URL}/products`,
    { signal },
  );

  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }

  return response.json();
}

export async function getProduct(
  id: number,
  signal?: AbortSignal): Promise<Product> {
  const response = await fetch(
    `${API_URL}/products/${id}`,
    { signal },
  );  
  return response.json();
}