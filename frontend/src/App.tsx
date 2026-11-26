import { useEffect, useState } from 'react';

import type { Product } from './types/product';
import { getProducts, getProduct } from './services/productService';

import './App.css';

function App() {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const data = await getProducts(
          controller.signal,
        );

        setProducts(data);
      } catch {
        if (!controller.signal.aborted) {
          setError('Unable to load products');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, []);

  async function loadProduct(id: number) {
    try {
      const response = await getProduct(id);
      console.log('Product details:', response);
    } catch {
      setError('Unable to load product details');
    }
  }

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className="container">
      <h1>Order Management System</h1>

      <h2>Product Inventory</h2>

      <p>Total products: {products.length}</p>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td onClick={() => loadProduct(product.id)}>{product.id}</td>
              <td>{product.name}</td>
              <td>₹{product.price}</td>
              <td>{product.stock}</td>
              <td>
                {product.stock > 0
                  ? 'In Stock'
                  : 'Out of Stock'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default App;
