const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;

    this.cartItems = page.locator('.cart_item');
    this.checkoutBtn = page.locator('#checkout');
  }

  async verifyItems(count) {
    await expect(this.cartItems).toHaveCount(count);
  }

  async checkout() {
    await this.checkoutBtn.click();
  }
}

module.exports = { CartPage };