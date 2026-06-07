class InventoryPage {
  constructor(page) {
    this.page = page;

    this.menuBtn = page.locator('#react-burger-menu-btn');
    this.resetBtn = page.locator('#reset_sidebar_link');
    this.closeMenuBtn = page.locator('#react-burger-cross-btn');

    this.cartIcon = page.locator('.shopping_cart_link');
    this.sortDropdown = page.locator('.product_sort_container');
  }

  async resetApp() {
    await this.menuBtn.click();
    await this.resetBtn.click();
    await this.closeMenuBtn.click();
  }

  async sortZtoA() {
    await this.sortDropdown.selectOption('za');
  }

  async addProductByIndex(index) {
    await this.page.locator('button:has-text("Add to cart")').nth(index).click();
  }

  async goToCart() {
    await this.cartIcon.click();
  }
}

module.exports = { InventoryPage };