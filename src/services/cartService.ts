/**
 * Cart service for managing shopping cart operations
 */

import type { Cart, CartItem, Product } from '../types';

const CART_STORAGE_KEY = 'barter-bay-cart';

/**
 * Get cart from localStorage
 */
export const getCart = (): Cart => {
  try {
    const cartData = localStorage.getItem(CART_STORAGE_KEY);
    if (!cartData) {
      return { items: [], lastUpdated: new Date() };
    }
    const parsed = JSON.parse(cartData);
    return {
      items: parsed.items || [],
      lastUpdated: new Date(parsed.lastUpdated),
    };
  } catch (error) {
    console.error('Error loading cart:', error);
    return { items: [], lastUpdated: new Date() };
  }
};

/**
 * Save cart to localStorage
 */
export const saveCart = (cart: Cart): void => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error('Error saving cart:', error);
  }
};

/**
 * Add item to cart
 */
export const addToCart = (product: Product, quantity: number = 1): Cart => {
  if (quantity <= 0 || !Number.isInteger(quantity)) {
    throw new Error('Quantity must be a positive integer');
  }

  const cart = getCart();
  const existingItem = cart.items.find((item) => item.product.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({
      product,
      quantity,
      addedAt: new Date(),
    });
  }

  cart.lastUpdated = new Date();
  saveCart(cart);
  return cart;
};

/**
 * Remove item from cart
 */
export const removeFromCart = (productId: string): Cart => {
  const cart = getCart();
  cart.items = cart.items.filter((item) => item.product.id !== productId);
  cart.lastUpdated = new Date();
  saveCart(cart);
  return cart;
};

/**
 * Update cart item quantity
 */
export const updateCartItemQuantity = (productId: string, quantity: number): Cart => {
  if (quantity < 0 || !Number.isInteger(quantity)) {
    throw new Error('Quantity must be a non-negative integer');
  }

  const cart = getCart();
  const item = cart.items.find((i) => i.product.id === productId);

  if (!item) {
    throw new Error('Item not found in cart');
  }

  if (quantity === 0) {
    return removeFromCart(productId);
  }

  item.quantity = quantity;
  cart.lastUpdated = new Date();
  saveCart(cart);
  return cart;
};

/**
 * Clear cart
 */
export const clearCart = (): Cart => {
  const cart: Cart = { items: [], lastUpdated: new Date() };
  saveCart(cart);
  return cart;
};

/**
 * Get cart total items count
 */
export const getCartItemCount = (): number => {
  const cart = getCart();
  return cart.items.reduce((total, item) => total + item.quantity, 0);
};

/**
 * Get cart subtotal
 */
export const getCartSubtotal = (): number => {
  const cart = getCart();
  return cart.items.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);
};

/**
 * Check if product is in cart
 */
export const isProductInCart = (productId: string): boolean => {
  const cart = getCart();
  return cart.items.some((item) => item.product.id === productId);
};

/**
 * Get cart item quantity
 */
export const getCartItemQuantity = (productId: string): number => {
  const cart = getCart();
  const item = cart.items.find((i) => i.product.id === productId);
  return item?.quantity ?? 0;
};
