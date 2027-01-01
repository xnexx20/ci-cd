const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateCartTotal } = require('../src/cart');

test('adds item prices and quantities', () => {
  assert.equal(calculateCartTotal([{ price: 10, qty: 2 }, { price: 5, qty: 1 }]), 25);
});

test('applies percentage discount', () => {
  assert.equal(calculateCartTotal([{ price: 100, qty: 1 }], 15), 85);
});

test('handles empty cart', () => {
  assert.equal(calculateCartTotal([], 10), 0);
});
