/**
 * Mock product data for testing
 */

import type { Product } from '../../types';

export const mockProduct: Product = {
  id: '1',
  name: 'Wireless Bluetooth Headphones',
  description: 'High-quality wireless headphones with noise cancellation',
  price: 79.99,
  originalPrice: 99.99,
  category: 'Electronics',
  image: 'https://via.placeholder.com/300x300?text=Headphones',
  inStock: true,
  rating: 4.5,
  reviews: 125,
  tags: ['audio', 'wireless', 'electronics'],
};

export const mockProducts: Product[] = [
  mockProduct,
  {
    id: '2',
    name: 'Cotton T-Shirt',
    description: 'Comfortable and breathable cotton t-shirt',
    price: 24.99,
    category: 'Clothing',
    image: 'https://via.placeholder.com/300x300?text=T-Shirt',
    inStock: true,
    rating: 4.2,
    reviews: 89,
    tags: ['clothing', 'cotton', 'mens'],
  },
  {
    id: '3',
    name: 'Indoor Plant Pot',
    description: 'Modern ceramic pot for indoor plants',
    price: 34.99,
    category: 'Home & Garden',
    image: 'https://via.placeholder.com/300x300?text=Plant+Pot',
    inStock: true,
    rating: 4.8,
    reviews: 45,
    tags: ['home', 'garden', 'decor'],
  },
  {
    id: '4',
    name: 'Out of Stock Item',
    description: 'This item is not available',
    price: 9.99,
    category: 'Books',
    image: 'https://via.placeholder.com/300x300?text=Book',
    inStock: false,
    rating: 3.5,
    reviews: 12,
    tags: ['books'],
  },
];

export const mockFeaturedProducts: Product[] = [
  mockProducts[0],
  mockProducts[2],
];
