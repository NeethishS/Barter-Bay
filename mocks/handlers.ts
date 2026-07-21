/**
 * MSW request handlers for API mocking
 */

import { http, HttpResponse } from 'msw';
import { API_ENDPOINTS } from '../src/utils/constants';

export const handlers = [
  // GET /api/products
  http.get(`${API_ENDPOINTS.PRODUCTS}`, () => {
    return HttpResponse.json([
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
      },
    ]);
  }),

  // GET /api/products/:id
  http.get(`${API_ENDPOINTS.PRODUCTS}/:id`, ({ params }) => {
    if (params.id === '1') {
      return HttpResponse.json({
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
      });
    }
    return HttpResponse.json({ error: 'Not found' }, { status: 404 });
  }),

  // GET /api/cart
  http.get(`${API_ENDPOINTS.CART}`, () => {
    return HttpResponse.json({
      items: [],
      lastUpdated: new Date().toISOString(),
    });
  }),

  // POST /api/cart
  http.post(`${API_ENDPOINTS.CART}`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json(
      {
        success: true,
        message: 'Item added to cart',
        item: body,
      },
      { status: 201 }
    );
  }),

  // POST /api/checkout
  http.post(`${API_ENDPOINTS.CHECKOUT}`, async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json(
      {
        orderId: 'ORD-123456-ABC',
        status: 'success',
        message: 'Order created successfully',
        data: body,
      },
      { status: 201 }
    );
  }),

  // GET /api/orders
  http.get(`${API_ENDPOINTS.ORDERS}`, () => {
    return HttpResponse.json([
      {
        id: 'ORD-123456-ABC',
        total: 99.99,
        status: 'completed',
        createdAt: new Date().toISOString(),
      },
    ]);
  }),
];
