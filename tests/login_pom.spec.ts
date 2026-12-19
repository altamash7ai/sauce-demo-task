import { test, expect } from '@playwright/test';
import { LoginPage } from '../page/login.page';
import { DashboardPage } from '../page/dashboard.page';

test.describe('', async () => {

  let loginPage: LoginPage;
  let dashboardPage: DashboardPage;

  test.beforeEach('', async ({page}) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await page.goto('https://www.saucedemo.com/');
  });

  test('TC-LOGIN-01: valid login', async ({ page }) => {
    await loginPage.enterUsername('standard_user');
    await loginPage.enterPassword('secret_sauce');
    await loginPage.clickLoginButton();
  
    await loginPage.login('standard_user', 'secret_sauce');
  
    // Validate the URL
    expect(page.url()).toBe('https://www.saucedemo.com/inventory.html');
  
    // Validate the page header
    // await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
    await dashboardPage.verifyPageHeading('Swag Labs');
  });
  
  test('TC-LOGIN-02: locked out user', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('locked_out_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
  
    // Validate the error message
    await expect(page.locator('[data-test="error"]')).toContainText('locked out');
    expect(page.url()).toBe('https://www.saucedemo.com/');
  });
  
  test('TC-LOGIN-03: wrong password', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('wrong_password');
    await page.locator('#login-button').click();
  
    await expect(page.locator('[data-test="error"]')).toContainText(
      'Username and password do not match'
    );
  });
  
  test('TC-LOGIN-04: empty username', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#login-button').click();
  
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required');
  });
  
  test('TC-LOGIN-05: logout', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
  
    await page.locator('#react-burger-menu-btn').click();
    await page.locator('#logout_sidebar_link').click();
  
    // Back on the login page
    await expect(page.locator('#login-button')).toBeVisible();
  });
  
  test('TC-LOGIN-06: inventory blocked without login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/inventory.html');
  
    await expect(page.locator('[data-test="error"]')).toContainText(
      "You can only access '/inventory.html' when you are logged in"
    );
  });
});
