import { test, expect } from '@playwright/test';

test('TC-CART-01: add item to cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('#add-to-cart-sauce-labs-backpack').click();

  // Badge shows 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Item is inside the cart
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
});

test('TC-CART-02: remove item from cart', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await page.locator('#remove-sauce-labs-backpack').click();

  // Badge disappears
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});
