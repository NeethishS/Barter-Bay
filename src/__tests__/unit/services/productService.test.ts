/**
 * Unit tests for product service
 */

import { describe, it, expect } from 'vitest';
import * as productService from '../../../services/productService';
import { mockProduct, mockProducts } from '../fixtures/mockProducts';

describe('productService.ts', () => {
  describe('getProducts', () => {
    it('should return all products with pagination', async () => {
      const result = await productService.getProducts(undefined, {
        page: 1,
        pageSize: 10,
      });

      expect(result.data.length).toBeGreaterThan(0);
      expect(result.total).toBeGreaterThan(0);
      expect(result.page).toBe(1);
    });

    it('should filter products by category', async () => {
      const result = await productService.getProducts(
        { category: 'Electronics' },
        { page: 1, pageSize: 10 }
      );

      expect(result.data.every((p) => p.category === 'Electronics')).toBe(true);
    });

    it('should filter products by price range', async () => {
      const result = await productService.getProducts(
        { minPrice: 20, maxPrice: 50 },
        { page: 1, pageSize: 10 }
      );

      expect(
        result.data.every((p) => p.price >= 20 && p.price <= 50)
      ).toBe(true);
    });

    it('should filter in-stock products only', async () => {
      const result = await productService.getProducts(
        { inStockOnly: true },
        { page: 1, pageSize: 10 }
      );

      expect(result.data.every((p) => p.inStock === true)).toBe(true);
    });

    it('should search products by term', async () => {
      const result = await productService.getProducts(
        { searchTerm: 'headphones' },
        { page: 1, pageSize: 10 }
      );

      expect(result.data.length).toBeGreaterThan(0);
      expect(
        result.data.some((p) =>
          p.name.toLowerCase().includes('headphones')
        )
      ).toBe(true);
    });

    it('should sort products by price ascending', async () => {
      const result = await productService.getProducts(
        { sortBy: 'price-asc' },
        { page: 1, pageSize: 10 }
      );

      for (let i = 0; i < result.data.length - 1; i++) {
        expect(result.data[i].price).toBeLessThanOrEqual(result.data[i + 1].price);
      }
    });

    it('should sort products by price descending', async () => {
      const result = await productService.getProducts(
        { sortBy: 'price-desc' },
        { page: 1, pageSize: 10 }
      );

      for (let i = 0; i < result.data.length - 1; i++) {
        expect(result.data[i].price).toBeGreaterThanOrEqual(result.data[i + 1].price);
      }
    });

    it('should sort products by rating', async () => {
      const result = await productService.getProducts(
        { sortBy: 'rating' },
        { page: 1, pageSize: 10 }
      );

      for (let i = 0; i < result.data.length - 1; i++) {
        const current = result.data[i].rating ?? 0;
        const next = result.data[i + 1].rating ?? 0;
        expect(current).toBeGreaterThanOrEqual(next);
      }
    });
  });

  describe('getProductById', () => {
    it('should return product by ID', async () => {
      const product = await productService.getProductById('1');
      expect(product).not.toBeNull();
      expect(product?.id).toBe('1');
      expect(product?.name).toContain('Headphones');
    });

    it('should return null for non-existent ID', async () => {
      const product = await productService.getProductById('999');
      expect(product).toBeNull();
    });
  });

  describe('searchProducts', () => {
    it('should search products by name', async () => {
      const results = await productService.searchProducts('headphones');
      expect(results.length).toBeGreaterThan(0);
      expect(results.some((p) => p.name.toLowerCase().includes('headphones'))).toBe(true);
    });

    it('should search products by description', async () => {
      const results = await productService.searchProducts('ceramic');
      expect(results.length).toBeGreaterThan(0);
    });

    it('should search case-insensitive', async () => {
      const results1 = await productService.searchProducts('HEADPHONES');
      const results2 = await productService.searchProducts('headphones');
      expect(results1.length).toBe(results2.length);
    });

    it('should return empty array for no matches', async () => {
      const results = await productService.searchProducts('xyz123xyz');
      expect(results).toHaveLength(0);
    });
  });

  describe('getFeaturedProducts', () => {
    it('should return featured products', async () => {
      const results = await productService.getFeaturedProducts();
      expect(results.length).toBeGreaterThan(0);
      expect(results.every((p) => p.inStock)).toBe(true);
    });

    it('should return highest rated products', async () => {
      const results = await productService.getFeaturedProducts();
      for (let i = 0; i < results.length - 1; i++) {
        expect((results[i].rating ?? 0)).toBeGreaterThanOrEqual(
          results[i + 1].rating ?? 0
        );
      }
    });

    it('should return max 4 products', async () => {
      const results = await productService.getFeaturedProducts();
      expect(results.length).toBeLessThanOrEqual(4);
    });
  });

  describe('getProductsByCategory', () => {
    it('should return products by category', async () => {
      const results = await productService.getProductsByCategory('Electronics');
      expect(results.every((p) => p.category === 'Electronics')).toBe(true);
    });

    it('should return empty array for non-existent category', async () => {
      const results = await productService.getProductsByCategory('NonExistent');
      expect(results).toHaveLength(0);
    });
  });
});
