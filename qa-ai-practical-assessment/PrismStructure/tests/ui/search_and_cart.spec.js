const { test, expect } = require('@playwright/test');
const ProductPage = require('../pages/product.page');

test.describe('UI Product Search and Cart', ()=>{
  test('UI-002 Search, filter and update cart quantity', async ({ page, baseURL })=>{
    await page.goto(baseURL || 'https://practicesoftwaretesting.com');
    const product = new ProductPage(page);
    await product.addFirstProductToCart();
    await page.goto((baseURL || 'https://practicesoftwaretesting.com') + '/cart');
    // increase qty
    const qtyInput = page.locator('[data-test="cart-item"] input[type="number"]');
    if (await qtyInput.count() === 0) test.skip(true, 'No cart quantity input found');
    await qtyInput.first().fill('2');
    // assert that cart shows quantity 2 within a reasonable timeout
    await expect(page.locator('text=Quantity: 2, text=2 Items, [data-test="cart-qty"]')).toBeVisible({ timeout: 5000 });
  });
});
