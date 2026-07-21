/**
 * Unit tests for calculation utilities
 */

import { describe, it, expect } from 'vitest';
import {
  calculateTax,
  calculateShipping,
  calculateOrderTotal,
  calculateDiscountAmount,
  calculateItemTotal,
  qualifiesForFreeShipping,
  calculateSavings,
} from '../../../utils/calculations';

describe('calculations.ts', () => {
  describe('calculateTax', () => {
    it('should calculate tax correctly', () => {
      expect(calculateTax(100)).toBe(8);
      expect(calculateTax(50)).toBe(4);
      expect(calculateTax(0)).toBe(0);
    });

    it('should throw error for negative subtotal', () => {
      expect(() => calculateTax(-100)).toThrow('Subtotal cannot be negative');
    });

    it('should handle decimal values', () => {
      expect(calculateTax(25.5)).toBe(2.04);
    });
  });

  describe('calculateShipping', () => {
    it('should return free shipping for subtotal >= 100', () => {
      expect(calculateShipping(100)).toBe(0);
      expect(calculateShipping(150)).toBe(0);
    });

    it('should return shipping cost for subtotal < 100', () => {
      expect(calculateShipping(99)).toBe(9.99);
      expect(calculateShipping(50)).toBe(9.99);
    });

    it('should throw error for negative subtotal', () => {
      expect(() => calculateShipping(-50)).toThrow('Subtotal cannot be negative');
    });
  });

  describe('calculateOrderTotal', () => {
    it('should calculate total with tax and shipping', () => {
      const result = calculateOrderTotal(50);
      expect(result.subtotal).toBe(50);
      expect(result.taxAmount).toBe(4);
      expect(result.shippingCost).toBe(9.99);
      expect(result.total).toBe(63.99);
    });

    it('should apply discount correctly', () => {
      const result = calculateOrderTotal(100, 10);
      expect(result.subtotal).toBe(100);
      expect(result.discount).toBe(10);
      expect(result.taxAmount).toBe(7.2); // 90 * 0.08
      expect(result.shippingCost).toBe(0); // Free shipping
    });

    it('should throw error for invalid discount', () => {
      expect(() => calculateOrderTotal(100, -10)).toThrow(
        'Discount must be between 0 and subtotal'
      );
      expect(() => calculateOrderTotal(100, 150)).toThrow(
        'Discount must be between 0 and subtotal'
      );
    });
  });

  describe('calculateDiscountAmount', () => {
    it('should calculate discount amount correctly', () => {
      expect(calculateDiscountAmount(100, 10)).toBe(10);
      expect(calculateDiscountAmount(100, 50)).toBe(50);
      expect(calculateDiscountAmount(200, 20)).toBe(40);
    });

    it('should throw error for invalid discount percentage', () => {
      expect(() => calculateDiscountAmount(100, -10)).toThrow(
        'Discount percentage must be between 0 and 100'
      );
      expect(() => calculateDiscountAmount(100, 150)).toThrow(
        'Discount percentage must be between 0 and 100'
      );
    });
  });

  describe('calculateItemTotal', () => {
    it('should calculate item total correctly', () => {
      expect(calculateItemTotal(10, 5)).toBe(50);
      expect(calculateItemTotal(25.99, 2)).toBe(51.98);
      expect(calculateItemTotal(100, 0)).toBe(0);
    });

    it('should throw error for negative price', () => {
      expect(() => calculateItemTotal(-10, 5)).toThrow('Price cannot be negative');
    });

    it('should throw error for invalid quantity', () => {
      expect(() => calculateItemTotal(10, -5)).toThrow(
        'Quantity must be a non-negative integer'
      );
      expect(() => calculateItemTotal(10, 2.5)).toThrow(
        'Quantity must be a non-negative integer'
      );
    });
  });

  describe('qualifiesForFreeShipping', () => {
    it('should return true for subtotal >= 100', () => {
      expect(qualifiesForFreeShipping(100)).toBe(true);
      expect(qualifiesForFreeShipping(150)).toBe(true);
    });

    it('should return false for subtotal < 100', () => {
      expect(qualifiesForFreeShipping(99)).toBe(false);
      expect(qualifiesForFreeShipping(50)).toBe(false);
    });
  });

  describe('calculateSavings', () => {
    it('should calculate savings correctly', () => {
      expect(calculateSavings(100, 80)).toBe(20);
      expect(calculateSavings(50, 25)).toBe(25);
    });

    it('should throw error when current price > original price', () => {
      expect(() => calculateSavings(50, 100)).toThrow(
        'Current price cannot be greater than original price'
      );
    });
  });
});
