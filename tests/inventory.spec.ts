import { test, expect } from '@playwright/test';

test('TC-INV-01: six products are listed', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await expect(page.locator('.inventory_item')).toHaveCount(6);
  await expect(page.locator('.inventory_item_name')).toHaveCount(6);
  await expect(page.locator('.inventory_item_price')).toHaveCount(6);
});

test('TC-INV-02: sort price low to high', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('.product_sort_container').selectOption('lohi');

  // Read all prices and check they are in ascending order
  const texts = await page.locator('.inventory_item_price').allTextContents();
  const prices = texts.map((t) => parseFloat(t.replace('$', '')));
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

test('TC-INV-03: sort name Z to A', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('.product_sort_container').selectOption('za');

  const names = await page.locator('.inventory_item_name').allTextContents();
  expect(names).toEqual([...names].sort().reverse());
});
