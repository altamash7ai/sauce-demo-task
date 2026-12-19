import { test, expect } from '@playwright/test';

test.describe('Checkout regression suite', async () => {

  test.beforeEach('Navigate to the checkout page', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
  });

  test.only('TC-CHK-01: complete purchase', async ({ page }) => {
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    await page.locator('#first-name').fill('Altamash');
    await page.locator('#last-name').fill('Shaikh');
    await page.locator('#postal-code').fill('400016');
    await page.locator('#continue').click();

    await expect(page.locator('.title')).toHaveText('Checkout: Overview');
    await page.locator('#finish').click();

    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });

  test('TC-CHK-02: missing first name', async ({ page }) => {
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    await page.locator('#last-name').fill('Shaikh');
    await page.locator('#postal-code').fill('400016');
    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]')).toContainText('First Name is required');
  });

  test('TC-CHK-03: missing postal code', async ({ page }) => {
    await page.locator('#add-to-cart-sauce-labs-backpack').click();
    await page.locator('.shopping_cart_link').click();
    await page.locator('#checkout').click();

    await page.locator('#first-name').fill('Altamash');
    await page.locator('#last-name').fill('Shaikh');
    await page.locator('#continue').click();

    await expect(page.locator('[data-test="error"]')).toContainText('Postal Code is required');
  });
});
