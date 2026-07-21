/**
 * Integration tests for cart operations
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as cartService from '../../services/cartService';
import { mockProduct, mockProducts } from '../fixtures/mockProducts';
import { calculateOrderTotal } from '../../utils/calculations';

describe('Cart Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  describe('Complete cart flow', () => {
    it('should handle add, update, and remove operations', () => {
      // Add first product
      let cart = cartService.addToCart(mockProduct, 1);
      expect(cart.items).toHaveLength(1);

      // Add second product
      cart = cartService.addToCart(mockProducts[1], 2);
      expect(cart.items).toHaveLength(2);

      // Update quantity
      cart = cartService.updateCartItemQuantity(mockProduct.id, 3);
      expect(cart.items[0].quantity).toBe(3);

      // Remove product
      cart = cartService.removeFromCart(mockProduct.id);
      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].product.id).toBe(mockProducts[1].id);
    });

    it('should maintain consistency across operations', () => {
      cartService.addToCart(mockProduct, 2);
      cartService.addToCart(mockProducts[1], 1);

      let itemCount = cartService.getCartItemCount();
      expect(itemCount).toBe(3);

      cartService.updateCartItemQuantity(mockProduct.id, 5);
      itemCount = cartService.getCartItemCount();
      expect(itemCount).toBe(6);

      const subtotal = cartService.getCartSubtotal();
      const expectedSubtotal = mockProduct.price * 5 + mockProducts[1].price * 1;
      expect(Math.abs(subtotal - expectedSubtotal)).toBeLessThan(0.01);
    });
  });

  describe('Cart calculations', () => {
    it('should calculate order total with cart subtotal', () => {
      cartService.addToCart(mockProduct, 1);
      cartService.addToCart(mockProducts[1], 2);

      const subtotal = cartService.getCartSubtotal();
      const orderTotal = calculateOrderTotal(subtotal);

      expect(orderTotal.subtotal).toBe(subtotal);
      expect(orderTotal.taxAmount).toBeGreaterThan(0);
      expect(orderTotal.total).toBe(
        subtotal + orderTotal.taxAmount + orderTotal.shippingCost
      );
    });

    it('should qualify for free shipping when applicable', () => {
      // Add items that exceed free shipping threshold
      for (let i = 0; i < 2; i++) {
        cartService.addToCart(mockProduct, 1); // 79.99 each
      }

      const subtotal = cartService.getCartSubtotal(); // 159.98
      const orderTotal = calculateOrderTotal(subtotal);

      expect(subtotal).toBeGreaterThanOrEqual(100);
      expect(orderTotal.shippingCost).toBe(0);
    });
  });

  describe('Cart persistence', () => {
    it('should persist cart across service calls', () => {
      cartService.addToCart(mockProduct, 3);
      let cart = cartService.getCart();
      expect(cart.items[0].quantity).toBe(3);

      // Reload cart
      const reloadedCart = cartService.getCart();
      expect(reloadedCart.items).toHaveLength(1);
      expect(reloadedCart.items[0].quantity).toBe(3);
    });
  });

  describe('Multiple items management', () => {
    it('should handle many items efficiently', () => {
      const products = [mockProduct, ...mockProducts];

      for (let i = 0; i < products.length; i++) {
        cartService.addToCart(products[i], i + 1);
      }

      const cart = cartService.getCart();
      expect(cart.items.length).toBeGreaterThan(0);

      const itemCount = cartService.getCartItemCount();
      const expectedCount = products.reduce((sum, _, i) => sum + i + 1, 0);
      expect(itemCount).toBe(expectedCount);
    });
  });
});
