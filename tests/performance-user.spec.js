const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('Q3 - Performance User Flow', async ({ page }) => {

  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // Login
  await login.goto();
  await login.login('performance_glitch_user', 'secret_sauce');

  // Reset
  await inventory.resetApp();

  // Sort Z to A
  await inventory.sortZtoA();

  // Capture first product
  const productName = await page.locator('.inventory_item_name').first().textContent();

  // Add first product
  await inventory.addProductByIndex(0);

  // Cart
  await inventory.goToCart();

  await expect(page.locator('.inventory_item_name'))
    .toContainText(productName);

  // Checkout
  await cart.checkout();

  await checkout.fillInfo('Test', 'User', '1234');

  await expect(checkout.totalLabel)
    .toContainText('Total');

  await checkout.finishOrder();

  await expect(checkout.successMsg)
    .toHaveText('Thank you for your order!');
});