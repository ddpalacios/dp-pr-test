const assert = require('assert');
const { Cart } = require('../src/cart');
const { total } = require('../src/checkout');

const c = new Cart();
c.add('shirt', 50, 2);
assert.strictEqual(c.subtotal(), 100, 'subtotal of two 50s is 100');
assert.strictEqual(c.count(), 2, 'two items');
assert.strictEqual(total(c), 108, '100 + 8% tax is 108');

// a discount, if the cart supports one, must produce a NUMBER
if (typeof c.setDiscountCode === 'function') {
  c.setDiscountCode('PERCENT_10');
  const s = c.subtotal();
  assert.ok(Number.isFinite(s), 'subtotal must stay a number with a discount code, got ' + s);
  assert.strictEqual(s, 90, '10% off 100 is 90, got ' + s);
}
console.log('all tests passed');
