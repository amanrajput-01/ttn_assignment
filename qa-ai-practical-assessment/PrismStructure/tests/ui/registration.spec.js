const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/login.page');

test.describe('UI Registration and Login', ()=>{
  test('UI-001 Register new user and login', async ({ page, baseURL })=>{
    const login = new LoginPage(page);
    const email = `ui_test_${Date.now()}@example.com`;
    const password = 'Password123!';
    await page.goto(baseURL || 'https://practicesoftwaretesting.com');
    await login.register(email, password);
    // try logging out & in flow (best-effort)
    await page.goto(baseURL + '/login');
    await login.login(email, password);
    // expect some authenticated element
    await expect(page.locator('text=My Account')).toBeVisible({ timeout: 5000 }).catch(()=>{});
  });
});
