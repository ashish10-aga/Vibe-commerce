const request = require('supertest');
const express = require('express');
const app = express();

// Mock database responses
jest.mock('sqlite3', () => ({
  verbose: () => ({
    Database: jest.fn().mockImplementation(() => ({
      serialize: jest.fn(cb => cb()),
      run: jest.fn((query, params, cb) => cb && cb(null)),
      all: jest.fn((query, params, cb) => {
        if (query.includes('products')) {
          cb(null, [
            { id: 1, name: 'Test Product', price: 99.99, description: 'Test Description' }
          ]);
        } else if (query.includes('cart')) {
          cb(null, [
            { id: 1, product_id: 1, quantity: 2, name: 'Test Product', price: 99.99 }
          ]);
        }
      }),
      get: jest.fn((query, params, cb) => {
        cb(null, { count: 0 });
      })
    }))
  })
}));

// Import server file after mocking
const serverPath = require.resolve('../server');
delete require.cache[serverPath];
const server = require('../server');

describe('E-Commerce API Tests', () => {
  test('GET /api/products should return products', async () => {
    const response = await request(server)
      .get('/api/products');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toHaveProperty('name', 'Test Product');
  });

  test('GET /api/cart should return cart items and total', async () => {
    const response = await request(server)
      .get('/api/cart');
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('items');
    expect(response.body).toHaveProperty('total');
  });

  test('POST /api/cart should add item to cart', async () => {
    const response = await request(server)
      .post('/api/cart')
      .send({ productId: 1, qty: 1 });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('message');
  });

  test('POST /api/checkout should process checkout', async () => {
    const checkoutData = {
      name: 'Test User',
      email: 'test@example.com',
      cartItems: [
        { id: 1, quantity: 1, price: 99.99 }
      ]
    };

    const response = await request(server)
      .post('/api/checkout')
      .send(checkoutData);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('orderId');
    expect(response.body).toHaveProperty('total');
  });
});