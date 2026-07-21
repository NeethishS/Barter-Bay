/**
 * Application constants for the e-commerce platform
 */

export const TAX_RATE = 0.08; // 8% tax rate
export const SHIPPING_COST = 9.99;
export const FREE_SHIPPING_THRESHOLD = 100;
export const DISCOUNT_PERCENTAGE = 0.1; // 10% discount

export const PRODUCT_CATEGORIES = [
  'Electronics',
  'Clothing',
  'Home & Garden',
  'Sports',
  'Books',
  'Toys',
] as const;

export const SORT_OPTIONS = {
  'price-asc': 'Price: Low to High',
  'price-desc': 'Price: High to Low',
  'newest': 'Newest First',
  'rating': 'Highest Rated',
} as const;

export const VALIDATION_MESSAGES = {
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  PASSWORD_TOO_SHORT: 'Password must be at least 6 characters',
  PASSWORDS_DONT_MATCH: 'Passwords do not match',
  INVALID_ZIP_CODE: 'Please enter a valid ZIP code',
  INVALID_CARD_NUMBER: 'Please enter a valid card number',
  INVALID_EXPIRY: 'Please enter a valid expiry date',
  INVALID_CVC: 'Please enter a valid CVC',
} as const;

export const PAGE_SIZES = [10, 20, 50] as const;
export const DEFAULT_PAGE_SIZE = 20;

export const API_ENDPOINTS = {
  PRODUCTS: '/api/products',
  CART: '/api/cart',
  CHECKOUT: '/api/checkout',
  ORDERS: '/api/orders',
  USERS: '/api/users',
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;
