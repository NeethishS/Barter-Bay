/**
 * Unit tests for cart service
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as cartService from '../../../services/cartService';
import { mockProduct, mockProducts } from '../fixtures/mockProducts';

describe('cartService.ts', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('addToCart', () => {
    it('should add a new product to cart', () => {
      const cart = cartService.addToCart(mockProduct, 1);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].product.id).toBe(mockProduct.id);
      expect(cart.items[0].quantity).toBe(1);
    });

    it('should increase quantity if product already in cart', () => {
      cartService.addToCart(mockProduct, 1);
      const cart = cartService.addToCart(mockProduct, 2);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(3);
    });

    it('should throw error for invalid quantity', () => {
      expect(() => cartService.addToCart(mockProduct, 0)).toThrow();
      expect(() => cartService.addToCart(mockProduct, -1)).toThrow();
    });
  });

  describe('removeFromCart', () => {
    it('should remove product from cart', () => {
      cartService.addToCart(mockProduct, 1);
      const cart = cartService.removeFromCart(mockProduct.id);
      expect(cart.items).toHaveLength(0);
    });

    it('should handle removing non-existent product', () => {
      const cart = cartService.removeFromCart('non-existent');
      expect(cart.items).toHaveLength(0);
    });
  });

  describe('updateCartItemQuantity', () => {
    it('should update item quantity', () => {
      cartService.addToCart(mockProduct, 1);
      const cart = cartService.updateCartItemQuantity(mockProduct.id, 5);
      expect(cart.items[0].quantity).toBe(5);
    });

    it('should remove item when quantity is 0', () => {
      cartService.addToCart(mockProduct, 1);
      const cart = cartService.updateCartItemQuantity(mockProduct.id, 0);
      expect(cart.items).toHaveLength(0);
    });

    it('should throw error for invalid quantity', () => {
      cartService.addToCart(mockProduct, 1);
      expect(() => cartService.updateCartItemQuantity(mockProduct.id, -1)).toThrow();
    });
  });

  describe('clearCart', () => {
    it('should clear all items from cart', () => {
      cartService.addToCart(mockProduct, 1);
      cartService.addToCart(mockProducts[1], 2);
      const cart = cartService.clearCart();
      expect(cart.items).toHaveLength(0);
    });
  });

  describe('getCartItemCount', () => {
    it('should return total item count', () => {
      cartService.addToCart(mockProduct, 2);
      cartService.addToCart(mockProducts[1], 3);
      const count = cartService.getCartItemCount();
      expect(count).toBe(5);
    });

    it('should return 0 for empty cart', () => {
      const count = cartService.getCartItemCount();
      expect(count).toBe(0);
    });
  });

  describe('getCartSubtotal', () => {
    it('should calculate correct subtotal', () => {
      cartService.addToCart(mockProduct, 1); // 79.99
      cartService.addToCart(mockProducts[1], 2); // 24.99 * 2 = 49.98
      const subtotal = cartService.getCartSubtotal();
      expect(subtotal).toBe(154.96);
    });
  });

  describe('isProductInCart', () => {
    it('should return true if product is in cart', () => {
      cartService.addToCart(mockProduct, 1);
      expect(cartService.isProductInCart(mockProduct.id)).toBe(true);
    });

    it('should return false if product is not in cart', () => {
      expect(cartService.isProductInCart('non-existent')).toBe(false);
    });
  });

  describe('getCartItemQuantity', () => {
    it('should return item quantity', () => {
      cartService.addToCart(mockProduct, 5);
      const quantity = cartService.getCartItemQuantity(mockProduct.id);
      expect(quantity).toBe(5);
    });

    it('should return 0 for non-existent item', () => {
      const quantity = cartService.getCartItemQuantity('non-existent');
      expect(quantity).toBe(0);
    });
  });

  describe('getCart and saveCart', () => {
    it('should persist cart to localStorage', () => {
      cartService.addToCart(mockProduct, 2);
      const savedCart = cartService.getCart();
      expect(savedCart.items).toHaveLength(1);
      expect(savedCart.items[0].quantity).toBe(2);
    });
  });
});
