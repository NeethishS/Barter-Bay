/**
 * Unit tests for useCart custom hook
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useCart } from '../../../hooks/useCart';
import { mockProduct, mockProducts } from '../../fixtures/mockProducts';

describe('useCart hook', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart());
    expect(result.current.cart.items).toHaveLength(0);
  });

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 1);
    });

    expect(result.current.cart.items).toHaveLength(1);
    expect(result.current.cart.items[0].product.id).toBe(mockProduct.id);
  });

  it('should update cart state after adding item', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 2);
    });

    expect(result.current.getItemCount()).toBe(2);
  });

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 1);
    });

    expect(result.current.cart.items).toHaveLength(1);

    act(() => {
      result.current.removeFromCart(mockProduct.id);
    });

    expect(result.current.cart.items).toHaveLength(0);
  });

  it('should update item quantity', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 1);
    });

    act(() => {
      result.current.updateQuantity(mockProduct.id, 5);
    });

    expect(result.current.getItemQuantity(mockProduct.id)).toBe(5);
  });

  it('should clear entire cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 2);
      result.current.addToCart(mockProducts[1], 3);
    });

    expect(result.current.getItemCount()).toBe(5);

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cart.items).toHaveLength(0);
    expect(result.current.getItemCount()).toBe(0);
  });

  it('should calculate correct subtotal', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 1);
      result.current.addToCart(mockProducts[1], 2);
    });

    const subtotal = result.current.getSubtotal();
    const expected = mockProduct.price + mockProducts[1].price * 2;
    expect(Math.abs(subtotal - expected)).toBeLessThan(0.01);
  });

  it('should check if product in cart', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 1);
    });

    expect(result.current.isInCart(mockProduct.id)).toBe(true);
    expect(result.current.isInCart(mockProducts[1].id)).toBe(false);
  });

  it('should handle errors gracefully', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, -1);
    });

    expect(result.current.error).toBeTruthy();
    expect(result.current.cart.items).toHaveLength(0);
  });

  it('should merge duplicate products', () => {
    const { result } = renderHook(() => useCart());

    act(() => {
      result.current.addToCart(mockProduct, 2);
      result.current.addToCart(mockProduct, 3);
    });

    expect(result.current.cart.items).toHaveLength(1);
    expect(result.current.getItemQuantity(mockProduct.id)).toBe(5);
  });
});
