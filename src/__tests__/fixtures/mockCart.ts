/**
 * Mock cart data for testing
 */

import type { Cart, CartItem } from '../../types';
import { mockProducts } from './mockProducts';

export const mockCartItem: CartItem = {
  product: mockProducts[0],
  quantity: 2,
  addedAt: new Date('2024-01-01'),
};

export const mockCart: Cart = {
  items: [mockCartItem],
  lastUpdated: new Date('2024-01-01'),
};

export const mockEmptyCart: Cart = {
  items: [],
  lastUpdated: new Date(),
};

export const mockCartWithMultipleItems: Cart = {
  items: [
    {
      product: mockProducts[0],
      quantity: 1,
      addedAt: new Date('2024-01-01'),
    },
    {
      product: mockProducts[1],
      quantity: 3,
      addedAt: new Date('2024-01-02'),
    },
    {
      product: mockProducts[2],
      quantity: 2,
      addedAt: new Date('2024-01-03'),
    },
  ],
  lastUpdated: new Date('2024-01-03'),
};
