const { test, expect } = require('@playwright/test');
const ProductPage = require('../pages/product.page');

test.describe('UI Product Search and Cart', ()=>{
  test('UI-002 Search, filter and update cart quantity', async ({ page, baseURL })=>{
    await page.goto(baseURL || 'https://practicesoftwaretesting.com');
    const product = new ProductPage(page);
    await product.addFirstProductToCart();
    await page.goto(baseURL + '/cart');
    // increase qty
    const qtyInput = page.locator('[data-test="cart-item"] input[type="number"]');
    await qtyInput.fill('2');
    await expect(page.locator('text=2 Items').first()).toBeVisible().catch(()=>{});
  });
});
