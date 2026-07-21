/**
 * Utility functions for pricing, tax, and financial calculations
 */

import { TAX_RATE, SHIPPING_COST, FREE_SHIPPING_THRESHOLD } from './constants';
import type { OrderSummary } from '../types';

/**
 * Calculate tax amount based on subtotal
 */
export const calculateTax = (subtotal: number): number => {
  if (subtotal < 0) {
    throw new Error('Subtotal cannot be negative');
  }
  return Math.round(subtotal * TAX_RATE * 100) / 100;
};

/**
 * Calculate shipping cost based on subtotal
 */
export const calculateShipping = (subtotal: number): number => {
  if (subtotal < 0) {
    throw new Error('Subtotal cannot be negative');
  }
  return subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
};

/**
 * Calculate order total with tax and shipping
 */
export const calculateOrderTotal = (
  subtotal: number,
  discount: number = 0
): OrderSummary => {
  if (subtotal < 0) {
    throw new Error('Subtotal cannot be negative');
  }
  if (discount < 0 || discount > subtotal) {
    throw new Error('Discount must be between 0 and subtotal');
  }

  const subtotalAfterDiscount = subtotal - discount;
  const taxAmount = calculateTax(subtotalAfterDiscount);
  const shippingCost = calculateShipping(subtotalAfterDiscount);
  const total = subtotalAfterDiscount + taxAmount + shippingCost;

  return {
    subtotal,
    taxAmount,
    shippingCost,
    total: Math.round(total * 100) / 100,
    discount: discount > 0 ? discount : undefined,
  };
};

/**
 * Calculate discount amount based on percentage
 */
export const calculateDiscountAmount = (
  subtotal: number,
  discountPercentage: number
): number => {
  if (subtotal < 0) {
    throw new Error('Subtotal cannot be negative');
  }
  if (discountPercentage < 0 || discountPercentage > 100) {
    throw new Error('Discount percentage must be between 0 and 100');
  }
  return Math.round((subtotal * discountPercentage) / 100 * 100) / 100;
};

/**
 * Calculate item subtotal (price * quantity)
 */
export const calculateItemTotal = (price: number, quantity: number): number => {
  if (price < 0) {
    throw new Error('Price cannot be negative');
  }
  if (quantity < 0 || !Number.isInteger(quantity)) {
    throw new Error('Quantity must be a non-negative integer');
  }
  return Math.round(price * quantity * 100) / 100;
};

/**
 * Check if order qualifies for free shipping
 */
export const qualifiesForFreeShipping = (subtotal: number): boolean => {
  if (subtotal < 0) {
    throw new Error('Subtotal cannot be negative');
  }
  return subtotal >= FREE_SHIPPING_THRESHOLD;
};

/**
 * Calculate savings amount
 */
export const calculateSavings = (
  originalPrice: number,
  currentPrice: number
): number => {
  if (originalPrice < 0 || currentPrice < 0) {
    throw new Error('Prices cannot be negative');
  }
  if (currentPrice > originalPrice) {
    throw new Error('Current price cannot be greater than original price');
  }
  return Math.round((originalPrice - currentPrice) * 100) / 100;
};
