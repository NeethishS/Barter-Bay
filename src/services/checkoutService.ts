/**
 * Checkout service for handling order processing
 */

import type { CheckoutData, OrderSummary } from '../types';
import { calculateOrderTotal } from '../utils/calculations';
import { validateCheckoutForm } from '../utils/validation';
import { getCartSubtotal } from './cartService';

/**
 * Validate checkout data
 */
export const validateCheckout = (
  formData: CheckoutData
): { valid: boolean; errors: Array<{ field: string; message: string }> } => {
  const errors = validateCheckoutForm(formData);
  return {
    valid: errors.length === 0,
    errors,
  };
};

/**
 * Process checkout and create order
 */
export const processCheckout = async (
  checkoutData: CheckoutData,
  discountAmount: number = 0
): Promise<{
  orderId: string;
  summary: OrderSummary;
  timestamp: Date;
}> => {
  // Validate form data
  const validation = validateCheckout(checkoutData);
  if (!validation.valid) {
    throw new Error(`Validation failed: ${validation.errors[0].message}`);
  }

  // Calculate order total
  const subtotal = getCartSubtotal();
  const summary = calculateOrderTotal(subtotal, discountAmount);

  // Simulate payment processing
  await processPayment(checkoutData, summary);

  // Generate order ID
  const orderId = generateOrderId();

  return {
    orderId,
    summary,
    timestamp: new Date(),
  };
};

/**
 * Process payment (simulated)
 */
export const processPayment = async (
  checkoutData: CheckoutData,
  summary: OrderSummary
): Promise<void> => {
  // Simulate API call delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Simulate payment processing logic
  if (!checkoutData.cardNumber) {
    throw new Error('Card number is required');
  }

  // In a real app, this would call a payment processor API
  console.log('Payment processed for order total:', summary.total);
};

/**
 * Generate order ID
 */
export const generateOrderId = (): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 9).toUpperCase();
  return `ORD-${timestamp}-${random}`;
};

/**
 * Apply coupon code
 */
export const applyCouponCode = (code: string): number => {
  const coupons: Record<string, number> = {
    SAVE10: 0.1,
    SAVE20: 0.2,
    SAVE50: 0.5,
  };

  const discount = coupons[code.toUpperCase()];
  if (!discount) {
    throw new Error('Invalid coupon code');
  }

  const subtotal = getCartSubtotal();
  return subtotal * discount;
};

/**
 * Validate coupon code
 */
export const validateCouponCode = (code: string): boolean => {
  const validCodes = ['SAVE10', 'SAVE20', 'SAVE50'];
  return validCodes.includes(code.toUpperCase());
};

/**
 * Get estimated delivery date
 */
export const getEstimatedDeliveryDate = (
  shippingDays: number = 5
): Date => {
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + shippingDays);
  return deliveryDate;
};

/**
 * Create order from checkout data
 */
export const createOrder = async (
  checkoutData: CheckoutData,
  summary: OrderSummary
): Promise<{
  orderId: string;
  checkoutData: CheckoutData;
  summary: OrderSummary;
  createdAt: Date;
  estimatedDelivery: Date;
}> => {
  const orderId = generateOrderId();
  const estimatedDelivery = getEstimatedDeliveryDate();

  return {
    orderId,
    checkoutData,
    summary,
    createdAt: new Date(),
    estimatedDelivery,
  };
};
