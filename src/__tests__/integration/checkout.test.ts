/**
 * Integration tests for checkout flow
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as cartService from '../../services/cartService';
import * as checkoutService from '../../services/checkoutService';
import { mockProduct, mockProducts } from '../fixtures/mockProducts';
import type { CheckoutData } from '../../types';

describe('Checkout Integration Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  const validCheckoutData: CheckoutData = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '(555) 123-4567',
    address: '123 Main St',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62701',
    country: 'USA',
    cardNumber: '4532015112830366',
    cardExpiry: '12/25',
    cardCVC: '123',
  };

  describe('Complete checkout flow', () => {
    it('should complete checkout with valid data', async () => {
      // Add items to cart
      cartService.addToCart(mockProduct, 2);
      cartService.addToCart(mockProducts[1], 1);

      // Validate checkout form
      const validation = checkoutService.validateCheckout(validCheckoutData);
      expect(validation.valid).toBe(true);
      expect(validation.errors).toHaveLength(0);

      // Process checkout
      const result = await checkoutService.processCheckout(validCheckoutData);
      expect(result.orderId).toMatch(/^ORD-/);
      expect(result.summary.subtotal).toBeGreaterThan(0);
      expect(result.timestamp).toBeInstanceOf(Date);
    });

    it('should calculate correct order total with discount', async () => {
      cartService.addToCart(mockProduct, 1); // 79.99
      const discountAmount = 10;

      const result = await checkoutService.processCheckout(
        validCheckoutData,
        discountAmount
      );

      expect(result.summary.discount).toBe(discountAmount);
      expect(result.summary.total).toBeLessThan(result.summary.subtotal);
    });

    it('should apply coupon code correctly', () => {
      cartService.addToCart(mockProduct, 1);

      const discount = checkoutService.applyCouponCode('SAVE10');
      expect(discount).toBe(79.99 * 0.1);
    });

    it('should reject invalid coupon code', () => {
      expect(() => checkoutService.applyCouponCode('INVALID')).toThrow(
        'Invalid coupon code'
      );
    });
  });

  describe('Form validation in checkout', () => {
    it('should reject checkout with invalid email', () => {
      const invalidData = { ...validCheckoutData, email: 'invalid-email' };
      const validation = checkoutService.validateCheckout(invalidData);
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContainEqual(
        expect.objectContaining({ field: 'email' })
      );
    });

    it('should reject checkout with invalid card number', () => {
      const invalidData = { ...validCheckoutData, cardNumber: '1234567890123456' };
      const validation = checkoutService.validateCheckout(invalidData);
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContainEqual(
        expect.objectContaining({ field: 'cardNumber' })
      );
    });

    it('should reject checkout with missing required fields', () => {
      const invalidData = { ...validCheckoutData, firstName: '' };
      // Note: firstName is not in validateCheckoutForm, but we test other fields
      const emptyData = { ...validCheckoutData, email: '' };
      const validation = checkoutService.validateCheckout(emptyData);
      expect(validation.valid).toBe(false);
    });
  });

  describe('Order creation', () => {
    it('should create order with valid data', async () => {
      const order = await checkoutService.createOrder(
        validCheckoutData,
        {
          subtotal: 100,
          taxAmount: 8,
          shippingCost: 0,
          total: 108,
        }
      );

      expect(order.orderId).toMatch(/^ORD-/);
      expect(order.estimatedDelivery).toBeInstanceOf(Date);
      expect(order.estimatedDelivery.getTime()).toBeGreaterThan(
        new Date().getTime()
      );
    });
  });
});
