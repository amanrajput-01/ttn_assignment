const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');

test.describe('UI Registration and Login', ()=>{
  test('UI-001 Register new user and login', async ({ page, baseURL })=>{
    const login = new LoginPage(page);
    const email = `ui_test_${Date.now()}@example.com`;
    const password = 'Password123!';
    await page.goto(baseURL || 'https://practicesoftwaretesting.com');
    // navigate to register page explicitly if the site requires it
    await page.goto((baseURL || 'https://practicesoftwaretesting.com') + '/register');
    await login.register(email, password);

    // verify profile or account area shows the email
    const accountLocator = page.locator('text=My Account').first();
    await expect(accountLocator).toBeVisible({ timeout: 10000 });

    // logout and login again to confirm credentials work
    // attempt to locate a logout button; if present click it
    const logoutButton = page.locator('button:has-text("Logout"), text=Logout').first();
    if (await logoutButton.count() > 0) await logoutButton.click();

    // navigate to login and perform login
    await page.goto((baseURL || 'https://practicesoftwaretesting.com') + '/login');
    await login.login(email, password);
    // after login, assert user is authenticated by checking account area
    await expect(page.locator('text=My Account')).toBeVisible({ timeout: 10000 });
  });
});
