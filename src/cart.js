// A shopping cart with line items and a running total.
class Cart {
  constructor() {
    this.items = [];
  }

  add(name, price, qty = 1) {
    this.items.push({ name, price, qty });
  }

  remove(name) {
    this.items = this.items.filter((i) => i.name !== name);
  }

  subtotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  count() {
    return this.items.reduce((n, i) => n + i.qty, 0);
  }
}

module.exports = { Cart };
