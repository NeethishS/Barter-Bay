/**
 * Custom hook for cart state management
 */

import { useState, useCallback, useEffect } from 'react';
import type { Cart, Product } from '../types';
import * as cartService from '../services/cartService';

export const useCart = () => {
  const [cart, setCart] = useState<Cart>(() => cartService.getCart());
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sync cart across tabs/windows
  useEffect(() => {
    const handleStorageChange = () => {
      setCart(cartService.getCart());
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity: number = 1) => {
      try {
        setIsLoading(true);
        setError(null);
        const updatedCart = cartService.addToCart(product, quantity);
        setCart(updatedCart);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to add to cart');
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const removeFromCart = useCallback((productId: string) => {
    try {
      setError(null);
      const updatedCart = cartService.removeFromCart(productId);
      setCart(updatedCart);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove from cart');
    }
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    try {
      setError(null);
      const updatedCart = cartService.updateCartItemQuantity(productId, quantity);
      setCart(updatedCart);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update quantity');
    }
  }, []);

  const clearCart = useCallback(() => {
    try {
      setError(null);
      const clearedCart = cartService.clearCart();
      setCart(clearedCart);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to clear cart');
    }
  }, []);

  const getItemCount = useCallback(() => {
    return cartService.getCartItemCount();
  }, []);

  const getSubtotal = useCallback(() => {
    return cartService.getCartSubtotal();
  }, []);

  const isInCart = useCallback((productId: string) => {
    return cartService.isProductInCart(productId);
  }, []);

  const getItemQuantity = useCallback((productId: string) => {
    return cartService.getCartItemQuantity(productId);
  }, []);

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemCount,
    getSubtotal,
    isInCart,
    getItemQuantity,
    isLoading,
    error,
  };
};
