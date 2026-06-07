const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Q1 - Locked User Login', async ({ page }) => {

  const login = new LoginPage(page);

  await login.goto();
  await login.login('locked_out_user', 'secret_sauce');

  await expect(login.errorMsg)
    .toHaveText('Epic sadface: Sorry, this user has been locked out.');
});