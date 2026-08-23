// A shopping cart with line items and a running total.
class Cart {
  constructor() {
    this.items = [];
    this.discountCode = null;
  }

  add(name, price, qty = 1) {
    this.items.push({ name, price, qty });
  }

  remove(name) {
    this.items = this.items.filter((i) => i.name !== name);
  }

  subtotal() {
    let sub = this.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    if (this.discountCode) {
      const discount = this.discountCode.startsWith('PERCENT_') ? 
        parseFloat(this.discountCode.substring(7)) / 100 : 0;
      sub *= (1 - discount);
    }
    return sub;
  }

  count() {
    return this.items.reduce((n, i) => n + i.qty, 0);
  }

  setDiscountCode(code) {
    this.discountCode = code;
  }

  clearDiscountCode() {
    this.discountCode = null;
  }
}

module.exports = { Cart };
