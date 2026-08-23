// Turns a cart into an order total.
const { Cart } = require('./cart');

const TAX_RATE = 0.08;

function total(cart) {
  const sub = cart.subtotal();
  return Math.round((sub + sub * TAX_RATE) * 100) / 100;
}

module.exports = { total, TAX_RATE };
