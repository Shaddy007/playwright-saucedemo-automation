const { test, expect } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('Q2 - POM Standard User Flow', async ({ page }) => {

  const login = new LoginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  // Login
  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  // Reset
  await inventory.resetApp();

  // Add products
  await inventory.addProductByIndex(0);
  await inventory.addProductByIndex(1);
  await inventory.addProductByIndex(2);

  // Cart
  await inventory.goToCart();

  await expect(page.locator('.cart_item')).toHaveCount(3);

  // Checkout
  await cart.checkout();

  await checkout.fillInfo('Shadman', 'Chowdhury', '1234');

  await expect(checkout.totalLabel).toContainText('Total');

  await checkout.finishOrder();

  await expect(checkout.successMsg)
    .toHaveText('Thank you for your order!');
});