/**
 * Product service for handling product-related operations
 */

import type { Product, FilterOptions, PaginatedResponse, PaginationParams } from '../types';

// Mock product data
const mockProducts: Product[] = [
  {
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
  },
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
    name: 'Yoga Mat',
    description: 'Non-slip yoga mat with carrying strap',
    price: 45.99,
    originalPrice: 59.99,
    category: 'Sports',
    image: 'https://via.placeholder.com/300x300?text=Yoga+Mat',
    inStock: true,
    rating: 4.7,
    reviews: 234,
    tags: ['sports', 'yoga', 'fitness'],
  },
  {
    id: '5',
    name: 'JavaScript Guide Book',
    description: 'Comprehensive guide to modern JavaScript',
    price: 39.99,
    category: 'Books',
    image: 'https://via.placeholder.com/300x300?text=Book',
    inStock: true,
    rating: 4.9,
    reviews: 156,
    tags: ['books', 'programming', 'javascript'],
  },
  {
    id: '6',
    name: 'Building Blocks Set',
    description: 'Educational building blocks for children',
    price: 29.99,
    category: 'Toys',
    image: 'https://via.placeholder.com/300x300?text=Blocks',
    inStock: false,
    rating: 4.6,
    reviews: 78,
    tags: ['toys', 'educational', 'kids'],
  },
];

/**
 * Get all products with optional filtering and pagination
 */
export const getProducts = async (
  filters?: FilterOptions,
  pagination?: PaginationParams
): Promise<PaginatedResponse<Product>> => {
  let filtered = [...mockProducts];

  // Apply filters
  if (filters?.category) {
    filtered = filtered.filter((p) => p.category === filters.category);
  }

  if (filters?.searchTerm) {
    const searchLower = filters.searchTerm.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
    );
  }

  if (filters?.inStockOnly) {
    filtered = filtered.filter((p) => p.inStock);
  }

  if (filters?.minPrice !== undefined) {
    filtered = filtered.filter((p) => p.price >= filters.minPrice!);
  }

  if (filters?.maxPrice !== undefined) {
    filtered = filtered.filter((p) => p.price <= filters.maxPrice!);
  }

  // Apply sorting
  if (filters?.sortBy) {
    switch (filters.sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      case 'newest':
      default:
        break;
    }
  }

  // Apply pagination
  const page = pagination?.page ?? 1;
  const pageSize = pagination?.pageSize ?? 10;
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = filtered.slice(startIndex, endIndex);

  return {
    data: paginatedData,
    total: filtered.length,
    page,
    pageSize,
    totalPages: Math.ceil(filtered.length / pageSize),
  };
};

/**
 * Get a single product by ID
 */
export const getProductById = async (productId: string): Promise<Product | null> => {
  const product = mockProducts.find((p) => p.id === productId);
  return product || null;
};

/**
 * Search products
 */
export const searchProducts = async (
  searchTerm: string
): Promise<Product[]> => {
  const searchLower = searchTerm.toLowerCase();
  return mockProducts.filter(
    (p) =>
      p.name.toLowerCase().includes(searchLower) ||
      p.description.toLowerCase().includes(searchLower) ||
      p.tags?.some((tag) => tag.toLowerCase().includes(searchLower))
  );
};

/**
 * Get featured products
 */
export const getFeaturedProducts = async (): Promise<Product[]> => {
  return mockProducts
    .filter((p) => p.inStock)
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, 4);
};

/**
 * Get products by category
 */
export const getProductsByCategory = async (
  category: string
): Promise<Product[]> => {
  return mockProducts.filter((p) => p.category === category);
};
